"""3D-01 browser regression on a real repository checkout, not a fixture.
Dependencies: Python playwright and Chromium. No production network access.
Optional TAIIKU_BROWSER=/path/to/chromium and TAIIKU_QA_OUT=/tmp/taiiku-3d-qa.
Software GPU verifies behavior, not representative device performance.
"""
import json
import mimetypes
import os
import traceback
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(os.environ.get("TAIIKU_QA_OUT", "/tmp/taiiku-3d-qa")).resolve()
OUT.mkdir(parents=True, exist_ok=True)
ORIGIN = "http://127.0.0.1:8765"
REPORT = {"checks": [], "failures": [], "pageErrors": [], "missing": [], "externalBlocked": [], "writes": [], "metrics": []}
TARGETS = [("ball-m-pass",4),("ball-h-basket",6),("ball-j-basket",8),("ball-s-goal",9)]

def check(value, label, detail=None):
    row = {"ok": bool(value), "label": label}
    if detail is not None:
        row["detail"] = detail
    REPORT["checks"].append(row)
    if not value:
        REPORT["failures"].append(row)

def scenario(browser, width, card, grade, failure=None):
    ctx = browser.new_context(viewport={"width":width,"height":900},service_workers="block",reduced_motion="reduce")
    requests=[]
    def route_asset(route):
        u=urlsplit(route.request.url)
        if u.scheme!="http" or u.netloc!="127.0.0.1:8765":
            REPORT["externalBlocked"].append(route.request.url)
            route.abort()
            return
        requests.append(u.path)
        if failure=="import" and u.path.endswith("/pass-space-renderer.mjs"):
            route.abort()
            return
        path=(ROOT/(unquote(u.path).lstrip("/") or "index.html")).resolve()
        if not path.is_relative_to(ROOT) or not path.is_file():
            REPORT["missing"].append(route.request.url)
            route.fulfill(status=404,body="Not found")
            return
        mime="application/javascript" if path.suffix in (".js",".mjs") else mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        route.fulfill(status=200,body=path.read_bytes(),content_type=mime)
    ctx.route("**/*",route_asset)
    ctx.expose_binding("__qaWrite",lambda source,detail:REPORT["writes"].append(detail))
    ctx.add_init_script("""(()=>{if(location.origin!=='http://127.0.0.1:8765')return;
    const raw=Storage.prototype.setItem;raw.call(localStorage,'taiiku-3d-sentinel','synthetic');
    for(const method of ['setItem','removeItem','clear']){const old=Storage.prototype[method];Storage.prototype[method]=function(...args){window.__qaWrite({method,args});return old.apply(this,args)}}
    })();""")
    if failure=="webgl":
        ctx.add_init_script("""(()=>{const old=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...args){if(kind==='webgl2')return null;return old.call(this,kind,...args)}})();""")
    page=ctx.new_page()
    page.set_default_timeout(8000)
    page.on("pageerror",lambda e:REPORT["pageErrors"].append(str(e)))
    label=f"{card}/{width}/{failure or '3d'}"
    try:
        page.goto(f"{ORIGIN}/ball.html?activity={card}&grade={grade}",wait_until="load")
        root=page.locator(".pass-space")
        check(root.count()==1,label+" exact module")
        check(not any("three-r180/" in p or p.endswith("pass-space-renderer.mjs") for p in requests),label+" lazy dependency")
        root.locator("summary").click()
        def click(name):
            root.get_by_role("button",name=name,exact=True).click()
        def result():
            return root.locator(".pass-space-result").inner_text()
        def size():
            g=page.evaluate("({width:innerWidth,scroll:document.documentElement.scrollWidth})")
            check(g["scroll"]<=g["width"]+1,label+" horizontal fit",g)
        root.locator(".pass-space-projection summary").click()
        comparison=root.locator(".pass-space-comparison")
        remember=root.get_by_role("button",name="今の配置を比較用に残す",exact=True)
        check(remember.is_disabled(),label+" no premature reference")
        check(root.locator(".pass-space-measure").is_hidden(),label+" no premature evidence")
        click("重なる");click("確かめる")
        check("重なります" in result(),label+" initial result")
        check(root.locator(".pass-space-nearest").is_visible(),label+" evidence point")
        click("今の配置を比較用に残す")
        click("守備 C")
        check(remember.is_disabled(),label+" changed configuration awaits prediction")
        click("離れる");click("確かめる")
        check("前：受 A・守 A" in comparison.inner_text() and "今：受 A・守 C" in comparison.inner_text(),label+" comparison")
        check(root.locator(".pass-space-projection-token.defender").evaluate("(e)=>e.style.left")=="25%",label+" projection")
        click("守備 A");click("重なる");click("確かめる")
        click("3Dで見る")
        if failure:
            page.wait_for_function("document.querySelector('.pass-space').innerText.includes('この端末では3Dを利用できません')")
            check(root.locator("canvas").count()==0,label+" fallback")
        else:
            page.wait_for_function("Number(document.querySelector('.pass-space').dataset.triangles)>0")
            metrics=root.evaluate("(e)=>({triangles:Number(e.dataset.triangles),calls:Number(e.dataset.drawCalls)})")
            REPORT["metrics"].append({"case":label,**metrics})
            check(metrics["triangles"]<=3000 and metrics["calls"]<=60,label+" geometry budget",metrics)
            for name in ("真上から","ななめから","ボール側から","右に回す","拡大 ＋","視点リセット"):
                click(name)
                check("重なります" in result(),label+" view invariant "+name)
            root.locator("canvas").focus()
            page.keyboard.press("ArrowRight")
            page.keyboard.press("Home")
            click("標準")
            size()
            page.screenshot(path=str(OUT/(card+"-"+str(width)+".png")),full_page=True)
            if width==1280:
                didlose=root.locator("canvas").evaluate("(c)=>{const gl=c.getContext('webgl2'),ext=gl?.getExtension('WEBGL_lose_context');if(!ext)return false;ext.loseContext();return true;}")
                if didlose:
                    page.wait_for_function("document.querySelector('.pass-space canvas')===null")
                    check("2D" in root.inner_text(),label+" context loss fallback")
                else:
                    check(False,label+" WEBGL_lose_context unavailable")
            click("2Dで見る")
            check(root.locator("canvas").count()==0,label+" canvas disposed")
        for receiver in ("A","B"):
            click("受ける場所 "+receiver)
            for defender in ("A","B","C"):
                click("守備 "+defender);click("まだわからない");click("確かめる")
                expected="重なります" if receiver==defender else "離れています"
                check(expected in result(),label+" result "+receiver+defender)
        check("grade="+str(grade) in root.get_by_role("link",name="振り返りシート").get_attribute("href"),label+" grade retained")
        check(page.evaluate("localStorage.getItem('taiiku-3d-sentinel')")=="synthetic",label+" sentinel")
        size()
        if width==320:
            page.evaluate("document.documentElement.style.fontSize=\"32px\"")
            size()
            check(root.get_by_role("button",name="確かめる",exact=True).bounding_box()["height"]>=48,label+" 200 percent control height")
        click("最初から試す")
        check("まだ比較用" in comparison.inner_text(),label+" comparison reset")
    except Exception:
        check(False,label+" exception",traceback.format_exc())
    finally:
        ctx.close()

if __name__=="__main__":
    try:
        with sync_playwright() as pw:
            args={"headless":True,"args":["--no-sandbox","--disable-dev-shm-usage","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]}
            if os.environ.get("TAIIKU_BROWSER"):
                args["executable_path"]=os.environ["TAIIKU_BROWSER"]
            browser=pw.chromium.launch(**args)
            REPORT["browser"]=browser.version
            for card,grade in TARGETS:
                for width in (320,375,768,1280):
                    scenario(browser,width,card,grade)
            for failure in ("webgl","import"):
                scenario(browser,375,"ball-j-basket",8,failure)
            browser.close()
    except Exception:
        check(False,"runner exception",traceback.format_exc())
    check(not REPORT["pageErrors"],"no uncaught page errors",REPORT["pageErrors"])
    check(not REPORT["missing"],"no missing local assets",REPORT["missing"])
    check(not REPORT["writes"],"no storage writes",REPORT["writes"])
    (OUT/"taiiku-3d01.json").write_text(json.dumps(REPORT,ensure_ascii=False,indent=2))
    print(json.dumps({"checks":len(REPORT["checks"]),"failures":REPORT["failures"],"metrics":REPORT["metrics"]},ensure_ascii=False))
    raise SystemExit(1 if REPORT["failures"] else 0)

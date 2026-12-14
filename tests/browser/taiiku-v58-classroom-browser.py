"""Full-checkout classroom regression; local assets and synthetic records only.
Requires playwright, pymupdf, opencv-python-headless, numpy, Japanese fonts.
TAIIKU_BROWSER may point to a Chromium executable. TAIIKU_QA_OUT selects output.
"""
import json
import hashlib
import mimetypes
import os
import traceback
from pathlib import Path
from urllib.parse import urlsplit, unquote, quote
import cv2
import fitz
import numpy as np
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(os.environ.get("TAIIKU_QA_OUT", "/tmp/taiiku-v58-qa")).resolve()
OUT.mkdir(parents=True, exist_ok=True)
ORIGIN = "http://127.0.0.1:8765"
PACKS = ("front-roll-45", "reverse-bar-45", "open-vault-45", "long-rope-45")
report = {"checks": [], "failures": [], "pageErrors": [], "local404": [], "storageWrites": [], "blockedExternal": [], "pdfs": []}

def check(value, label, detail=None):
    row = {"ok": bool(value), "label": label}
    if detail is not None:
        row["detail"] = detail
    report["checks"].append(row)
    if not value:
        report["failures"].append(row)

def route_asset(route):
    u = urlsplit(route.request.url)
    if u.scheme != "http" or u.netloc != "127.0.0.1:8765":
        report["blockedExternal"].append(route.request.url)
        route.abort()
        return
    path = (ROOT / (unquote(u.path).lstrip("/") or "index.html")).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():
        report["local404"].append(route.request.url)
        route.fulfill(status=404, body="Not found")
        return
    mime = "application/javascript" if path.suffix == ".js" else mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    route.fulfill(status=200, body=path.read_bytes(), content_type=mime)

def pdf(page, name, count, size=(595.28,841.89), marker=None, expected_urls=None):
    target = OUT / (name + ".pdf")
    page.pdf(path=str(target), prefer_css_page_size=True, print_background=False)
    page.evaluate("window.dispatchEvent(new Event('afterprint'))")
    with fitz.open(target) as doc:
        check(len(doc)==count,name+" page count",len(doc))
        decoded=set()
        for i,p in enumerate(doc):
            check(abs(p.rect.width-size[0])<2 and abs(p.rect.height-size[1])<2,name+" paper size "+str(i+1))
            check(bool(p.get_text().strip()),name+" nonblank "+str(i+1))
            if marker:
                check(marker in p.get_text(),name+" lesson ID "+str(i+1))
            for block in p.get_text("blocks"):
                if len(block)>6 and block[6]==0:
                    check(p.rect.contains(fitz.Rect(block[:4])),name+" text bounds")
            p.get_pixmap(matrix=fitz.Matrix(1.25,1.25),alpha=False).save(OUT/(name+"-p"+str(i+1)+".png"))
            if expected_urls:
                detector=cv2.QRCodeDetector()
                pix=p.get_pixmap(matrix=fitz.Matrix(3,3),alpha=False)
                im=np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width,pix.n)
                found,data,_,_=detector.detectAndDecodeMulti(im)
                if found:
                    decoded.update(v for v in data if v)
                if decoded!=set(expected_urls):
                    for image in p.get_images(full=True):
                        for rect in p.get_image_rects(image[0]):
                            crop=p.get_pixmap(matrix=fitz.Matrix(4,4),clip=rect,alpha=False)
                            arr=np.frombuffer(crop.samples,dtype=np.uint8).reshape(crop.height,crop.width,crop.n)
                            value,_,_=detector.detectAndDecode(arr)
                            if value:
                                decoded.add(value)
        if expected_urls:
            check(decoded==set(expected_urls),name+" printed QR decode",sorted(decoded))
        report["pdfs"].append({"name":name,"pages":len(doc),"decoded":sorted(decoded)})

def run(browser):
    ctx=browser.new_context(viewport={"width":1280,"height":900},service_workers="block",reduced_motion="reduce")
    ctx.route("**/*",route_asset)
    ctx.expose_binding("__qaWrite",lambda source,detail:report["storageWrites"].append(detail))
    ctx.add_init_script("""
    (()=>{if(location.origin!=='http://127.0.0.1:8765')return;
    const set=Storage.prototype.setItem;
    if(!localStorage.getItem('taiiku-v58-sentinel'))set.call(localStorage,'taiiku-v58-sentinel','synthetic');
    for(const method of ['setItem','removeItem','clear']){
      const original=Storage.prototype[method];
      Storage.prototype[method]=function(...args){window.__qaWrite({method,args});return original.apply(this,args)}
    }
    window.print=()=>{};
    })();
    """)
    page=ctx.new_page()
    page.set_default_timeout(8000)
    page.on("pageerror",lambda e:report["pageErrors"].append(str(e)))
    page.on("dialog",lambda d:d.dismiss())
    def visit(path):
        response=page.goto(ORIGIN+"/"+path,wait_until="load")
        check(response is not None and response.status==200,path+" loads")
        page.evaluate("document.fonts.ready")
    for pack in PACKS:
        try:
            page.set_viewport_size({"width":1280,"height":900})
            visit("lesson-pack.html?id="+pack)
            info=page.evaluate("""id=>{const d=TAIKU_LESSON_PACK_MODEL.get(id),c=d.steps.find(s=>s.id==='observe').cardId;return {lessonId:d.lessonId,grade:d.grade,urls:TAIKU_CLASS_SHARE.links(c,d.grade).map(r=>r.url),steps:d.steps}}""",pack)
            check(page.locator("#paper .lesson-paper").count()==5,pack+" five articles")
            page.locator("#previewPack").click()
            check(page.locator("#paper").is_visible(),pack+" preview")
            page.locator("#previewPack").click()
            for control,suffix,count in [("#printPack","all",5),("#printTeacher","teacher",3),("#printLearner","learner",2)]:
                page.locator(control).click()
                pdf(page,pack+"-"+suffix,count,marker=info["lessonId"])
            page.locator("#lessonShare summary").click()
            page.get_by_role("button",name="全3種類を1枚に印刷").click()
            pdf(page,pack+"-qr",1,expected_urls=info["urls"])
            for width in (320,768,1280):
                page.set_viewport_size({"width":width,"height":900})
                visit("teacher.html?preset="+pack+"&run=project")
                for i,step in enumerate(info["steps"]):
                    check(step["prompt"] in page.locator("#runCurrent").inner_text(),pack+" prompt "+str(i))
                    check(not page.locator("#runGoal").text_content() and not page.locator("#runNote").text_content(),pack+" private fields absent")
                    size=page.evaluate("({width:innerWidth,scroll:document.documentElement.scrollWidth})")
                    check(size["scroll"]<=size["width"]+1,pack+" "+str(width)+" fit "+str(i),size)
                    if i<4:
                        page.locator("#runNext").click()
                if width==1280:
                    page.screenshot(path=str(OUT/(pack+"-projection.png")),full_page=True)
            check(page.evaluate("localStorage.getItem('taiiku-v58-sentinel')")=="synthetic",pack+" sentinel unchanged")
        except Exception as e:
            check(False,pack+" exception",str(e))
    for poster in ("practice:front-roll","movement:move-h-longrope","ball:ball-l-roll"):
        try:
            page.set_viewport_size({"width":1280,"height":900})
            visit("poster.html?id="+quote(poster,safe=""))
            check(page.locator(".poster-sheet").count()==1,poster+" one poster")
            for label,fmt,size in [("A3横・掲示用","a3",(1190.55,841.89)),("A4縦・手元用","a4",(595.28,841.89))]:
                page.get_by_role("button",name=label,exact=True).click()
                page.locator("#print").click()
                pdf(page,poster.replace(":","-")+"-"+fmt,1,size=size)
        except Exception as e:
            check(False,poster+" exception",str(e))
    ctx.close()

if __name__=="__main__":
    try:
        with sync_playwright() as pw:
            kwargs={"headless":True,"args":["--no-sandbox","--disable-dev-shm-usage"]}
            if os.environ.get("TAIIKU_BROWSER"):
                kwargs["executable_path"]=os.environ["TAIIKU_BROWSER"]
            browser=pw.chromium.launch(**kwargs)
            report["browser"]=browser.version
            run(browser)
            browser.close()
    except Exception:
        report["exception"]=traceback.format_exc()
        check(False,"runner exception",report["exception"])
    report["sourceHashes"]={p:hashlib.sha256((ROOT/p).read_bytes()).hexdigest() for p in ("lesson-pack.js","lesson-pack-data.js","lesson-pack.css","class-share-model.js","class-share-view.js","class-share.css","class-run.js","poster.js")}
    check(not report["pageErrors"],"no uncaught page errors",report["pageErrors"])
    check(not report["local404"],"no missing local assets",report["local404"])
    check(not report["storageWrites"],"no storage mutations",report["storageWrites"])
    (OUT/"taiiku-v58-classroom-browser.json").write_text(json.dumps(report,ensure_ascii=False,indent=2))
    print(json.dumps({"checks":len(report["checks"]),"failures":report["failures"],"pdfs":report["pdfs"]},ensure_ascii=False))
    raise SystemExit(1 if report["failures"] else 0)

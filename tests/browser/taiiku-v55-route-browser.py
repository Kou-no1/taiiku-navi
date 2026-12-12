import hashlib
import json
import mimetypes
import os
import subprocess
from pathlib import Path
from urllib.parse import urlsplit, unquote, parse_qs

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
ORIGIN = 'http://127.0.0.1:8765'
BROWSER = os.environ.get('TAIIKU_BROWSER')
OUT = Path(os.environ.get('TAIIKU_QA_OUT', '/tmp')).expanduser().resolve()
OUT.mkdir(parents=True, exist_ok=True)
REPORT = OUT / 'taiiku-v55-route-browser.json'
WIDTHS = (320, 375, 768, 1280)
SEED = {
    'taiiku-v55-sentinel': 'unchanged',
    'manabitane:taiiku-navi:apparatus-observations:v1': json.dumps({'schemaVersion': 1, 'records': {'m-forward': {'checks': ['見た'], 'updatedAt': '2026-12-12T00:00:00.000Z'}}}, ensure_ascii=False),
    'manabitane:taiiku-navi:practice-records:v1': json.dumps({'schemaVersion': 1, 'records': {'front-roll': {'choiceId': 'c1', 'checks': ['observed'], 'next': 'rest', 'updatedAt': '2026-12-12T00:00:00.000Z'}}, 'lastId': 'front-roll'}, ensure_ascii=False),
}
report = {'environment': 'Chromium (TAIIKU_BROWSER or Playwright default); local checkout served with Playwright route.fulfill; external requests blocked', 'widths': list(WIDTHS), 'checks': [], 'failures': [], 'pageErrors': [], 'local404': [], 'storageWrites': [], 'externalBlocked': [], 'journeys': []}

def hashes():
    return {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(ROOT.rglob('*')) if p.is_file() and p.suffix in ('.js', '.html', '.css') and '.git' not in p.parts}

def check(ok, label, detail=None):
    item = {'ok': bool(ok), 'label': label}
    if detail is not None:
        item['detail'] = detail
    report['checks'].append(item)
    if not ok:
        report['failures'].append(item)

def routing(route):
    url = urlsplit(route.request.url)
    if url.scheme not in ('http', 'https') or url.netloc != '127.0.0.1:8765':
        report['externalBlocked'].append(route.request.url)
        route.abort()
        return
    target = (ROOT / (unquote(url.path).lstrip('/') or 'index.html')).resolve()
    if not target.is_relative_to(ROOT) or not target.is_file():
        report['local404'].append(route.request.url)
        route.fulfill(status=404, body='Not found')
        return
    mime = 'application/javascript' if target.suffix == '.js' else mimetypes.guess_type(target.name)[0] or 'application/octet-stream'
    route.fulfill(status=200, body=target.read_bytes(), content_type=mime)

def context(browser, width, seed=SEED):
    ctx = browser.new_context(viewport={'width': width, 'height': 900}, service_workers='block', reduced_motion='reduce')
    ctx._qa_seed = seed
    ctx.route('**/*', routing)
    ctx.expose_binding('__recordStorageWrite', lambda source, value: report['storageWrites'].append({'url': source['page'].url, **value}))
    ctx.add_init_script('''(() => {
      const seed = SEED;
      const set = Storage.prototype.setItem;
      if (!localStorage.getItem('taiiku-v55-sentinel')) for (const [k,v] of Object.entries(seed)) set.call(localStorage,k,v);
      window.__v55Writes = [];
      for (const method of ['setItem','removeItem','clear']) {
        const original = Storage.prototype[method];
        Storage.prototype[method] = function(...args) {
          const value={method,args,area:this===localStorage?'local':'session'};
          window.__v55Writes.push(value);
          window.__recordStorageWrite(value);
          return original.apply(this,args);
        };
      }
    })();'''.replace('SEED', json.dumps(seed, ensure_ascii=False)))
    return ctx

def page_for(ctx):
    page = ctx.new_page()
    page.set_default_timeout(6000)
    page.on('pageerror', lambda e: report['pageErrors'].append({'url': page.url, 'error': str(e)}))
    page.on('dialog', lambda d: d.dismiss())
    return page

def storage(page, label):
    data = page.evaluate('({values:Object.fromEntries(Object.entries(localStorage)),writes:window.__v55Writes,session:Object.fromEntries(Object.entries(sessionStorage))})')
    expected = page.context._qa_seed
    check(data['values'] == expected and not data['writes'] and not data['session'], label+' keeps existing records unchanged', None if data['values'] == expected and not data['writes'] and not data['session'] else data)

def loaded(page, label):
    page.wait_for_load_state('load')
    page.evaluate('document.fonts.ready')
    geometry = page.evaluate('({width:innerWidth,scroll:document.documentElement.scrollWidth})')
    check(geometry['scroll'] <= geometry['width']+1, label+' has no horizontal overflow', geometry)
    storage(page, label)

def visit(page, path, label):
    if page.url.startswith(ORIGIN):
        storage(page, label+' before navigation')
    response = page.goto(ORIGIN+'/'+path, wait_until='load')
    check(response is not None and response.status == 200, label+' loads')
    loaded(page, label)

def click_link(page, locator, label):
    storage(page, label+' before click')
    href=locator.get_attribute('href')
    locator.click()
    loaded(page, label)
    report['journeys'].append({'label': label, 'href': href, 'landed': page.url})

def query(href):
    return parse_qs(urlsplit(href).query)

def grade_link(locator, expected, label):
    href = locator.get_attribute('href')
    actual = query(href).get('grade', [])
    check(actual == ([str(expected)] if expected else []), label+' carries only the applicable grade', {'href':href,'expected':expected})
    return href

def detail(page, label, expected_focus='#detail'):
    target = page.locator('#detail')
    check(target.is_visible(), label+' detail is open')
    check(page.locator(expected_focus).evaluate('(e)=>document.activeElement===e'), label+' focuses the opened content')
    rect=page.locator(expected_focus).evaluate('(e)=>({top:e.getBoundingClientRect().top,bottom:e.getBoundingClientRect().bottom,height:innerHeight})')
    check(rect['top'] >= -1 and rect['top'] < rect['height']-32, label+' scrolls opened content into view', rect)

def check_catalog_context(page, grade, domain, label):
    back=page.locator('#catalogBack')
    href=grade_link(back, grade, label+' catalogue return')
    check(query(href).get('domain') == [domain], label+' returns to the same subject', href)

def main_journey(ctx, width):
    page=page_for(ctx)
    label=f'grade 4 forward-roll journey {width}px'
    visit(page, 'index.html', label+' start')
    page.locator('#guideGrades button[data-grade="4"]').click()
    if width==375:
        grade_link(page.locator('#reflectionEntry'),4,label+' header reflection entry after grade choice')
        storage(page,label+' grade choice without remembering')
    topic=page.locator('#guideTopics a[href*="domain=apparatus"]').first
    grade_link(topic,4,label+' grade guide')
    click_link(page,topic,label+' subject catalogue')
    check(page.locator('#grades button[data-grade="4"]').get_attribute('aria-pressed') == 'true',label+' catalogue keeps grade 4')
    page.locator('#search').fill('前転')
    card=page.locator('#results .catalog-primary[href*="skill=m-forward"]').first
    grade_link(card,4,label+' catalogue material')
    click_link(page,card,label+' forward-roll card')
    detail(page,label+' forward-roll card')
    if width==375:page.screenshot(path=str(OUT / 'taiiku-v55-forward-roll-375.png'))
    check(page.locator('#detailTitle').inner_text() == '前転', label+' shows requested material')
    check_catalog_context(page,4,'apparatus',label+' material')
    practice=page.locator('#detail a[href*="practice.html?id=front-roll"]').first
    grade_link(practice,4,label+' practice entry')
    click_link(page,practice,label+' practice')
    detail(page,label+' practice')
    check_catalog_context(page,4,'apparatus',label+' practice')
    page.locator('#detail .choice-grid button[data-id="c1"]').click()
    related=page.get_by_role('link',name='先生と確認する関連課題を開く')
    related_href=grade_link(related,0,label+' prerequisite activity')
    check(query(related_href).get('skill') == ['m-yuri'],label+' prerequisite remains cradle exercise')
    sheet_link=page.locator('#detail a[href*="reflection.html?card=apparatus%3Am-forward"]').first
    grade_link(sheet_link,4,label+' reflection entry')
    click_link(page,sheet_link,label+' reflection sheet')
    check(page.locator('#sheet').is_visible(),label+' sheet opens')
    check('小4（対象：' in page.locator('#sheetContext').inner_text(),label+' sheet keeps grade 4')
    check(page.locator('#sheet').evaluate('(e)=>document.activeElement===e'),label+' sheet is focused on arrival')
    if width==375:page.screenshot(path=str(OUT / 'taiiku-v55-reflection-375.png'))
    material=page.locator('#sheetMaterial')
    grade_link(material,4,label+' material return')
    click_link(page,material,label+' return to forward-roll')
    detail(page,label+' returned material')
    click_link(page,page.locator('#catalogBack'),label+' return to catalogue')
    check(query(page.url).get('grade') == ['4'] and query(page.url).get('domain') == ['apparatus'],label+' complete loop retains grade and domain')
    check(page.locator('#grades button[data-grade="4"]').get_attribute('aria-pressed') == 'true',label+' returned filter is grade 4')
    page.close()

CASES=[
    {'type':'movement','id':'move-h-run','grade':6,'domain':'track','title':'短距離走'},
    {'type':'ball','id':'ball-m-hand','grade':4,'domain':'ball','title':'ハンドボールを基にしたゲーム'},
    {'type':'more','id':'more-w07','grade':5,'domain':'water','title':'クロール'},
]

def subject_journey(ctx,width,case):
    page=page_for(ctx)
    label=f'{case["type"]} grade {case["grade"]} journey {width}px'
    visit(page,f'index.html?grade={case["grade"]}&domain={case["domain"]}&kind=card#learn',label+' catalogue')
    page.locator('#search').fill(case['title'])
    material=page.locator(f'#results .catalog-primary[href*="activity={case["id"]}"]').first
    grade_link(material,case['grade'],label+' material entry')
    click_link(page,material,label+' material')
    detail(page,label+' material')
    check(page.locator('#detailTitle').inner_text() == case['title'],label+' requested title')
    check_catalog_context(page,case['grade'],case['domain'],label+' material')
    sheet=page.locator('#learner-reflection a[href*="reflection.html"]').first
    grade_link(sheet,case['grade'],label+' reflection entry')
    click_link(page,sheet,label+' reflection')
    expected_label='小'+str(case['grade']) if case['grade']<=6 else '中'+str(case['grade']-6)
    check(expected_label+'（対象：' in page.locator('#sheetContext').inner_text(),label+' reflection keeps grade')
    grade_link(page.locator('#sheetMaterial'),case['grade'],label+' material return')
    click_link(page,page.locator('#sheetMaterial'),label+' return material')
    detail(page,label+' returned material')
    click_link(page,page.locator('#catalogBack'),label+' return catalogue')
    check(query(page.url).get('grade') == [str(case['grade'])] and query(page.url).get('domain') == [case['domain']],label+' complete loop retains grade and domain')
    page.close()

def direct_and_empty(ctx,width):
    page=page_for(ctx)
    for name in ('apparatus','movement','ball','more'):
        label=f'{name} unselected {width}px'
        visit(page,name+'.html',label)
        check(not page.locator('#detail').is_visible(),label+' retains list entry')
        check(page.locator('#cards button').count()>0,label+' has material choices')
        check(page.evaluate('window.scrollY')<10,label+' remains at page start')
    visit(page,'apparatus.html?skill=m-forward&focus=mat&example=shoulder&grade=4',f'explicit observation {width}px')
    detail(page,f'explicit observation {width}px','.af-panel')
    model=page.evaluate('TAIKU_APPARATUS_FOCUS.view(TAIKU_APPARATUS_FOCUS.linked("m-forward","mat","shoulder"))')
    check(page.locator('.af-panel h4').first.inner_text()==model['title'],f'explicit observation {width}px keeps requested topic')
    check(page.get_by_role('group',name='比べる例',exact=True).get_by_role('button',name=model['example']['label'],exact=True).get_attribute('aria-pressed')=='true',f'explicit observation {width}px keeps requested example')
    check_catalog_context(page,4,'apparatus',f'explicit observation {width}px')
    visit(page,'movement.html?activity=move-h-longrope&grade=6',f'long-rope direct {width}px')
    detail(page,f'long-rope direct {width}px')
    check_catalog_context(page,6,'body',f'long-rope direct {width}px')
    practice=page.locator('#detail a[href*="practice.html?id=long-rope"]').first
    grade_link(practice,6,f'long-rope direct {width}px practice')
    click_link(page,practice,f'long-rope practice {width}px')
    check_catalog_context(page,6,'body',f'long-rope practice {width}px')
    grade_link(page.locator('#detail a[href*="reflection.html?card=movement%3Amove-h-longrope"]').first,6,f'long-rope practice {width}px sheet')
    page.close()

def invalid_cases(ctx):
    page=page_for(ctx)
    cases=[('apparatus.html?skill=m-forward&grade=9','apparatus',[3,4]),('apparatus.html?skill=m-forward&grade=NaN','apparatus',[3,4]),('movement.html?activity=move-h-run&grade=4','movement',[5,6]),('ball.html?activity=ball-m-hand&grade=-1','ball',[3,4]),('more.html?activity=more-w07&grade=1','more',[5,6]),('practice.html?id=front-roll&grade=9','practice',[3,4])]
    for path,name,allowed in cases:
        label='invalid grade '+path
        visit(page,path,label)
        detail(page,label)
        links=page.locator('#detail a, #catalogBack').evaluate_all('es=>es.map(e=>e.href)')
        for href in links:
            if not href.startswith(ORIGIN):continue
            values=query(href).get('grade',[])
            check(not values or len(values)==1 and values[0].isdigit() and int(values[0]) in allowed,label+' does not propagate invalid grade',href)
    for path in ['apparatus.html?skill=missing&grade=4','movement.html?activity=missing&grade=6','ball.html?activity=missing&grade=4','more.html?activity=missing&grade=5']:
        visit(page,path,'unknown material '+path)
        check(not page.locator('#detail').is_visible(),'unknown material '+path+' falls back to list')
    visit(page,'reflection.html?card=apparatus%3Am-forward&grade=9#sheet','incompatible reflection grade')
    check('中3（対象：' not in page.locator('#sheetContext').inner_text(),'incompatible reflection grade is not shown as current grade')
    grade_link(page.locator('#sheetMaterial'),0,'incompatible reflection material return')
    visit(page,'apparatus.html?skill=m-forward&grade=4','changing stage')
    page.locator('#stageBtns button[data-id="e56"]').click()
    grade_link(page.locator('#catalogBack'),0,'changing stage clears incompatible grade')
    storage(page,'changing stage')
    page.close()

def video_journey(ctx):
    page=page_for(ctx)
    label='video grade 6 differs from catalogue grade 4'
    visit(page,'index.html?grade=4#video',label)
    page.locator('#videoGrades button[data-grade="6"]').click()
    check(page.locator('#grades button[data-grade="4"]').get_attribute('aria-pressed')=='true',label+' keeps catalogue context independent')
    check(page.locator('#videoGrades button[data-grade="6"]').get_attribute('aria-pressed')=='true',label+' selects video grade 6')
    related=page.locator('#videoResults').get_by_role('link',name='関連教材',exact=True).first
    grade_link(related,6,label+' related material')
    click_link(page,related,label+' opens related material')
    detail(page,label+' related material')
    grade_link(page.locator('#catalogBack'),6,label+' related material return')
    page.close()


def saved_grade_header(browser):
    seed = {**SEED, 'manabitane:taiiku-navi:grade-guide:v1': json.dumps({'schemaVersion': 1, 'grade': 4, 'unitId': None})}
    ctx = context(browser, 375, seed)
    page = page_for(ctx)
    for path, grade, domain in [('index.html', 4, None), ('index.html?grade=6&domain=track#learn', 6, 'track'), ('index.html?domain=track#learn', 4, 'track')]:
        label = 'saved grade 4 header restore '+path
        visit(page, path, label)
        check(page.locator(f'#guideGrades button[data-grade="{grade}"]').get_attribute('aria-pressed') == 'true', label+' restores or explicitly selects the requested grade')
        header = page.locator('#reflectionEntry')
        href = grade_link(header, grade, label+' reflection entry')
        expected = {'grade': [str(grade)]}
        if domain:
            expected['domain'] = [domain]
        check(query(href) == expected, label+' retains the explicit URL subject', href)
        click_link(page, header, label+' opens the reflection picker')
        check(page.locator(f'#grades button[data-grade="{grade}"]').get_attribute('aria-pressed') == 'true', label+' reflection picker keeps grade')
        check(page.locator(f'#domains button[data-domain="{domain or "all"}"]').get_attribute('aria-pressed') == 'true', label+' reflection picker keeps subject')
        storage(page, label+' never rewrites the remembered grade')
    page.close()
    ctx.close()


if __name__=='__main__':
    report['sourceHashesBefore']=hashes()
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(executable_path=BROWSER,headless=True,timeout=10000)
            for width in WIDTHS:
                ctx=context(browser,width)
                main_journey(ctx,width)
                for case in CASES:subject_journey(ctx,width,case)
                direct_and_empty(ctx,width)
                ctx.close()
                print(f'Navigation journeys completed: {width}px',flush=True)
            ctx=context(browser,375)
            video_journey(ctx)
            invalid_cases(ctx)
            ctx.close()
            saved_grade_header(browser)
            browser.close()
    except Exception as e:
        report['exception']=repr(e)
        print('Exception: '+repr(e),flush=True)
    finally:
        report['sourceHashesAfter']=hashes()
        report['sourceStable']=report['sourceHashesBefore']==report['sourceHashesAfter']
        report['externalBlocked']=sorted(set(report['externalBlocked']))
        report['summary']={'checks':len(report['checks']),'passed':sum(c['ok'] for c in report['checks']),'failed':len(report['failures']),'pageErrors':len(report['pageErrors']),'local404':len(report['local404']),'storageWrites':len(report['storageWrites']),'journeyTransitions':len(report['journeys']),'sourceStable':report['sourceStable']}
        REPORT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
        print(json.dumps({'summary':report['summary'],'failures':report['failures'][:20],'pageErrors':report['pageErrors'],'local404':report['local404'],'exception':report.get('exception')},ensure_ascii=False,indent=2),flush=True)
    raise SystemExit(1 if report.get('exception') or report['failures'] or report['pageErrors'] or report['local404'] or report['storageWrites'] or not report['sourceStable'] else 0)

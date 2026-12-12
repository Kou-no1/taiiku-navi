import hashlib
import json
import mimetypes
import os
import traceback
from pathlib import Path
from urllib.parse import urlsplit, unquote, parse_qs

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
ORIGIN = 'http://127.0.0.1:8765'
BROWSER = os.environ.get('TAIIKU_BROWSER')
OUT = Path(os.environ.get('TAIIKU_QA_OUT', '/tmp')).expanduser().resolve()
OUT.mkdir(parents=True, exist_ok=True)
REPORT = OUT / 'taiiku-v55-draft-browser.json'
WIDTHS = (375, 768)
KEY = 'manabitane:taiiku-navi:practice-records:v1'
APPARATUS_KEY = 'manabitane:taiiku-navi:apparatus-observations:v1'
SENTINEL = 'taiiku-v55-draft-sentinel'
STAMP = '2026-12-12T00:00:00.000Z'
EMPTY = {'schemaVersion': 1, 'records': {}, 'lastId': None}
SAVED = {
    'schemaVersion': 1,
    'records': {
        'front-roll': {'choiceId': 'c1', 'checks': ['observed'], 'next': 'rest', 'updatedAt': STAMP},
        'back-roll': {'choiceId': 'c2', 'checks': ['chosen'], 'next': 'watch', 'updatedAt': STAMP},
    },
    'lastId': 'front-roll',
}
IMPORTED = {
    'schemaVersion': 1,
    'records': {
        'front-roll': {'choiceId': 'c2', 'checks': ['reflected'], 'next': 'watch', 'updatedAt': STAMP},
        'back-roll': {'choiceId': 'c3', 'checks': ['observed'], 'next': 'rest', 'updatedAt': STAMP},
    },
    'lastId': 'back-roll',
}
BASE = {
    SENTINEL: 'synthetic-only-unchanged',
    KEY: json.dumps(SAVED, ensure_ascii=False),
    APPARATUS_KEY: json.dumps({'schemaVersion': 1, 'records': {
        'm-forward': {'checks': ['見た'], 'updatedAt': STAMP},
        'm-back': {'checks': ['気づいた'], 'updatedAt': STAMP},
    }}, ensure_ascii=False),
}
CORRUPT = {**BASE, KEY: '{synthetic broken source; leave byte-for-byte unchanged'}
report = {
    'environment': 'Isolated Chromium (TAIIKU_BROWSER or Playwright default); local assets via Playwright route.fulfill; external requests aborted; synthetic data only',
    'widths': list(WIDTHS), 'checks': [], 'failures': [], 'pageErrors': [],
    'local404': [], 'externalBlocked': [], 'storageWrites': [], 'dialogs': [],
    'scenarioResults': [], 'forcedStorageFailures': [],
}


def hashes():
    return {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in sorted(ROOT.rglob('*')) if p.is_file()
            and p.suffix in ('.js', '.html', '.css') and '.git' not in p.parts}


def check(ok, label, detail=None):
    row = {'ok': bool(ok), 'label': label}
    if detail is not None:
        row['detail'] = detail
    report['checks'].append(row)
    if not ok:
        report['failures'].append(row)


def route_asset(route):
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


def start_context(browser, width, scenario, seed):
    ctx = browser.new_context(viewport={'width': width, 'height': 900}, service_workers='block', reduced_motion='reduce')
    state = {'name': f'{scenario} {width}px', 'writes': [], 'dialogs': [], 'plans': [], 'expected': dict(seed), 'expectedWrites': 0, 'phase': 'initial load'}
    ctx.route('**/*', route_asset)

    def record_write(source, value):
        row = {'scenario': state['name'], 'phase': state['phase'], 'url': source['page'].url, **value}
        state['writes'].append(row)
        report['storageWrites'].append(row)

    ctx.expose_binding('__recordDraftStorageWrite', record_write)
    script = '''(() => {
      if(location.origin !== ORIGIN) return;
      const seed = SEED, rawSet = Storage.prototype.setItem;
      if (!localStorage.getItem(SENTINEL)) for (const [key,value] of Object.entries(seed)) rawSet.call(localStorage,key,value);
      window.__draftDocumentToken=String(Date.now())+':'+Math.random();
      window.__draftWrites=[];
      for(const method of ['setItem','removeItem','clear']){
        const original=Storage.prototype[method];
        Storage.prototype[method]=function(...args){
          const value={method,args,area:this===localStorage?'local':'session'};
          window.__draftWrites.push(value);
          window.__recordDraftStorageWrite(value);
          return original.apply(this,args);
        };
      }
    })();'''.replace('ORIGIN', json.dumps(ORIGIN)).replace('SEED', json.dumps(seed, ensure_ascii=False)).replace('SENTINEL', json.dumps(SENTINEL))
    ctx.add_init_script(script)

    def attach(page):
        page.set_default_timeout(6000)
        page.on('pageerror', lambda e: report['pageErrors'].append({'scenario': state['name'], 'url': page.url, 'error': str(e)}))

        def dialog_handler(dialog):
            action = state['plans'].pop(0) if state['plans'] else 'unexpected-dismiss'
            row = {'scenario': state['name'], 'phase': state['phase'], 'message': dialog.message, 'type': dialog.type, 'action': action}
            state['dialogs'].append(row)
            report['dialogs'].append(row)
            if action == 'accept':
                dialog.accept()
            else:
                dialog.dismiss()
            check(action != 'unexpected-dismiss', state['name']+' has no unexpected dialog', row)

        page.on('dialog', dialog_handler)

    ctx.on('page', attach)
    page = ctx.new_page()
    return ctx, page, state


def values(page):
    return page.evaluate('({local:Object.fromEntries(Object.entries(localStorage)),session:Object.fromEntries(Object.entries(sessionStorage))})')


def checkpoint(page, state, label):
    state['phase'] = label
    v = values(page)
    check(v['local'] == state['expected'], state['name']+' '+label+' keeps exactly the expected local records', None if v['local'] == state['expected'] else v['local'])
    check(not v['session'], state['name']+' '+label+' does not use sessionStorage')
    check(len(state['writes']) == state['expectedWrites'], state['name']+' '+label+' has only the intended write count', {'actual': len(state['writes']), 'expected': state['expectedWrites']})
    check(all(w['area'] == 'local' and w['method'] == 'setItem' and w['args'][0] == KEY for w in state['writes']), state['name']+' '+label+' writes only the existing practice key')
    size = page.evaluate('({width:innerWidth,scroll:document.documentElement.scrollWidth})')
    check(size['scroll'] <= size['width']+1, state['name']+' '+label+' has no horizontal overflow', size)


def visit(page, state, path):
    response = page.goto(ORIGIN+'/'+path, wait_until='load')
    check(response is not None and response.status == 200, state['name']+' page loads')
    page.evaluate('document.fonts.ready')
    checkpoint(page, state, 'initial display')


def confirm_action(page, state, decision, callback, expected_text):
    state['plans'].append(decision)
    before = len(state['dialogs'])
    with page.expect_event('dialog') as seen:
        callback()
    _ = seen.value
    page.evaluate('null')
    check(len(state['dialogs']) == before+1, state['name']+' '+state['phase']+' shows one confirmation')
    check(expected_text in state['dialogs'][-1]['message'], state['name']+' '+state['phase']+' uses the intended confirmation', state['dialogs'][-1])


def practice_state(page):
    return page.locator('#detail').evaluate('''e=>({
      title:e.querySelector('#detailTitle').textContent,
      choice:e.querySelector('.choice-grid button[aria-pressed="true"]')?.dataset.id||null,
      checks:[...e.querySelectorAll('.practice-checks input:checked')].map(x=>x.value),
      next:[...e.querySelectorAll('.choice-grid')][1].querySelector('button[aria-pressed="true"]')?.dataset.id||null,
      saveDisabled:[...e.querySelectorAll('button')].find(b=>b.textContent==='この課題を端末に保存').disabled
    })''')


def expect_practice(page, state, title, choice, checks, next_id, label):
    expected = {'title': title, 'choice': choice, 'checks': checks, 'next': next_id, 'saveDisabled': not choice or not next_id}
    actual = practice_state(page)
    check(actual == expected, state['name']+' '+label, {'expected': expected, 'actual': actual})


def open_practice(page, state, title):
    page.locator('#groupBtns button[data-id="all"]').click()
    page.locator('#search').fill(title)
    card = page.locator('#cards article').filter(has=page.get_by_role('heading', name=title, exact=True))
    card.get_by_role('button', name='練習ガイドをひらく', exact=True).click()
    check(page.locator('#detailTitle').inner_text() == title, state['name']+' opens '+title)
    check(page.locator('#detail').evaluate('e=>document.activeElement===e'), state['name']+' focuses '+title)


def list_practice(page, state):
    page.locator('#detail').get_by_role('button', name='一覧へ', exact=True).click()
    check(not page.locator('#detail').is_visible(), state['name']+' returns to practice list')


def select_practice(page, choice, checks, next_id):
    if choice:
        page.locator(f'#detail .choice-grid button[data-id="{choice}"]').click()
    for key in ('observed', 'chosen', 'reflected'):
        page.locator(f'#detail .practice-checks input[value="{key}"]').set_checked(key in checks)
    if next_id:
        page.locator(f'#detail .choice-grid button[data-id="{next_id}"]').click()


def upload(page, obj):
    data = obj if isinstance(obj, str) else json.dumps(obj, ensure_ascii=False)
    page.locator('#importPractice').set_input_files({'name': 'synthetic-practice.json', 'mimeType': 'application/json', 'buffer': data.encode()})


def upload_finished(page):
    page.wait_for_function('document.getElementById("importPractice").value === ""')


def accept_write(page, state, label):
    state['expectedWrites'] += 1
    current = values(page)['local']
    state['expected'][KEY] = current.get(KEY)
    checkpoint(page, state, label)
    return json.loads(current[KEY])


def practice_valid(browser, width):
    ctx, page, state = start_context(browser, width, 'practice drafts and intentional writes', BASE)
    visit(page, state, 'practice.html?id=front-roll&grade=4')
    expect_practice(page, state, '前転', 'c1', ['observed'], 'rest', 'initial saved values')
    select_practice(page, 'c3', ['chosen', 'reflected'], 'compare')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c3', ['chosen', 'reflected'], 'compare', 'same-card reopen preserves unsaved values')
    list_practice(page, state)
    open_practice(page, state, '後転')
    expect_practice(page, state, '後転', 'c2', ['chosen'], 'watch', 'second card reads its own saved values')
    select_practice(page, 'c1', [], 'teacher')
    list_practice(page, state)
    open_practice(page, state, '側方倒立回転')
    expect_practice(page, state, '側方倒立回転', None, [], None, 'new card starts empty')
    select_practice(page, None, ['observed'], None)
    list_practice(page, state)
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c3', ['chosen', 'reflected'], 'compare', 'first card draft survives list and other cards')
    open_practice(page, state, '後転')
    expect_practice(page, state, '後転', 'c1', [], 'teacher', 'second card draft remains independent')
    open_practice(page, state, '側方倒立回転')
    expect_practice(page, state, '側方倒立回転', None, ['observed'], None, 'checkbox-only incomplete draft survives')
    open_practice(page, state, '前転')
    page.locator('#project').click()
    page.locator('#project').click()
    page.locator('#contrast').click()
    page.locator('#contrast').click()
    checkpoint(page, state, 'all draft and display changes remain in memory')
    if width == 375:
        page.screenshot(path=str(OUT / 'taiiku-v55-practice-draft-375.png'))
    state['phase'] = 'explicit save'
    page.locator('#detail').get_by_role('button', name='この課題を端末に保存', exact=True).click()
    saved = accept_write(page, state, 'explicit save writes once')
    actual = saved['records']['front-roll']
    check({k: actual[k] for k in ('choiceId', 'checks', 'next')} == {'choiceId': 'c3', 'checks': ['chosen', 'reflected'], 'next': 'compare'}, state['name']+' explicit save contains the selected draft')
    check(saved['records']['back-roll'] == SAVED['records']['back-roll'] and saved['lastId'] == 'front-roll', state['name']+' explicit save preserves the other saved card')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c3', ['chosen', 'reflected'], 'compare', 'saved draft reopens correctly')
    check('前回保存' in page.locator('#detail .outcome [role="status"]').inner_text(), state['name']+' successful save clears the stale draft marker')
    select_practice(page, 'c2', ['observed'], 'rest')
    open_practice(page, state, '後転')
    expect_practice(page, state, '後転', 'c1', [], 'teacher', 'saving one card does not drop another draft')
    state['phase'] = 'cancel import'
    confirm_action(page, state, 'dismiss', lambda: upload(page, IMPORTED), '置き換え')
    upload_finished(page)
    expect_practice(page, state, '後転', 'c1', [], 'teacher', 'cancel import keeps active draft')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c2', ['observed'], 'rest', 'cancel import keeps other drafts')
    checkpoint(page, state, 'cancel import does not write')
    state['phase'] = 'invalid import'
    upload(page, '{invalid synthetic JSON')
    upload_finished(page)
    check('読み込めません' in page.locator('#recordStatus').inner_text(), state['name']+' invalid import reports failure')
    expect_practice(page, state, '前転', 'c2', ['observed'], 'rest', 'invalid import keeps active draft')
    checkpoint(page, state, 'invalid import does not write')
    state['phase'] = 'accept import'
    confirm_action(page, state, 'accept', lambda: upload(page, IMPORTED), '置き換え')
    upload_finished(page)
    imported = accept_write(page, state, 'accepted import writes once')
    check(imported == IMPORTED, state['name']+' accepted import persists only the selected synthetic payload')
    expect_practice(page, state, '前転', 'c2', ['reflected'], 'watch', 'accepted import replaces active draft')
    open_practice(page, state, '後転')
    expect_practice(page, state, '後転', 'c3', ['observed'], 'rest', 'accepted import clears other stale drafts')
    open_practice(page, state, '側方倒立回転')
    expect_practice(page, state, '側方倒立回転', None, [], None, 'accepted import clears drafts absent from import')
    open_practice(page, state, '前転')
    select_practice(page, 'c3', ['chosen'], 'teacher')
    open_practice(page, state, '後転')
    select_practice(page, 'c1', ['reflected'], 'compare')
    state['phase'] = 'cancel clear'
    confirm_action(page, state, 'dismiss', lambda: page.locator('#clearPractice').click(), '消しますか')
    expect_practice(page, state, '後転', 'c1', ['reflected'], 'compare', 'cancel clear keeps active draft')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c3', ['chosen'], 'teacher', 'cancel clear keeps other drafts')
    checkpoint(page, state, 'cancel clear does not write')
    open_practice(page, state, '後転')
    state['phase'] = 'accept clear'
    confirm_action(page, state, 'accept', lambda: page.locator('#clearPractice').click(), '消しますか')
    cleared = accept_write(page, state, 'accepted clear writes once')
    check(cleared == EMPTY, state['name']+' accepted clear saves the existing empty schema')
    expect_practice(page, state, '後転', None, [], None, 'accepted clear removes active draft')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', None, [], None, 'accepted clear removes other drafts')
    check(page.locator('#savedCount').inner_text().startswith('0 件'), state['name']+' cleared saved count is zero')
    select_practice(page, 'c1', ['observed'], 'rest')
    page.reload(wait_until='load')
    expect_practice(page, state, '前転', None, [], None, 'unsaved draft ends with page lifetime')
    checkpoint(page, state, 'final reload retains only intentional saves')
    report['scenarioResults'].append({'name': state['name'], 'writes': len(state['writes']), 'expectedWrites': 3, 'dialogs': len(state['dialogs'])})
    ctx.close()


def practice_corrupt(browser, width):
    ctx, page, state = start_context(browser, width, 'practice corrupt source protection', CORRUPT)
    visit(page, state, 'practice.html?id=front-roll&grade=4')
    check('元の記録を読み込めません' in page.locator('#recordStatus').inner_text(), state['name']+' explains protected unreadable source')
    select_practice(page, 'c3', ['chosen', 'reflected'], 'compare')
    open_practice(page, state, '後転')
    select_practice(page, 'c1', [], 'teacher')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c3', ['chosen', 'reflected'], 'compare', 'draft returns despite corrupt source')
    state['phase'] = 'save with protected corrupt source'
    page.locator('#detail').get_by_role('button', name='この課題を端末に保存', exact=True).click()
    check('端末には保存できません' in page.locator('#detail .outcome [role="status"]').inner_text(), state['name']+' does not report failed persistent save as success')
    checkpoint(page, state, 'attempted save does not overwrite corrupt raw data')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c3', ['chosen', 'reflected'], 'compare', 'failed save keeps selected draft available')
    state['phase'] = 'cancel import with corrupt source'
    confirm_action(page, state, 'dismiss', lambda: upload(page, IMPORTED), '置き換え')
    upload_finished(page)
    expect_practice(page, state, '前転', 'c3', ['chosen', 'reflected'], 'compare', 'cancel import keeps protected-source draft')
    state['phase'] = 'accept in-memory import with corrupt source'
    confirm_action(page, state, 'accept', lambda: upload(page, IMPORTED), '置き換え')
    upload_finished(page)
    expect_practice(page, state, '前転', 'c2', ['reflected'], 'watch', 'accepted in-memory import replaces active draft')
    check('元の端末データは変更しません' in page.locator('#recordStatus').inner_text(), state['name']+' import explains memory-only result')
    open_practice(page, state, '後転')
    expect_practice(page, state, '後転', 'c3', ['observed'], 'rest', 'in-memory import clears old second-card draft')
    open_practice(page, state, '前転')
    select_practice(page, 'c3', ['chosen'], 'teacher')
    before_dialogs = len(state['dialogs'])
    state['phase'] = 'clear protected corrupt source'
    page.locator('#clearPractice').click()
    check(len(state['dialogs']) == before_dialogs, state['name']+' protected clear does not ask to delete unreadable data')
    check('削除しません' in page.locator('#recordStatus').inner_text(), state['name']+' clear explicitly preserves unreadable source')
    expect_practice(page, state, '前転', 'c3', ['chosen'], 'teacher', 'protected clear preserves current draft')
    checkpoint(page, state, 'corrupt source remains byte-for-byte unchanged')
    report['scenarioResults'].append({'name': state['name'], 'writes': len(state['writes']), 'expectedWrites': 0, 'dialogs': len(state['dialogs'])})
    ctx.close()


def practice_failed_clear(browser, width):
    ctx, page, state = start_context(browser, width, 'practice failed clear preserves loaded records and drafts', BASE)
    visit(page, state, 'practice.html?id=front-roll&grade=4')
    select_practice(page, 'c3', ['chosen', 'reflected'], 'compare')
    open_practice(page, state, '後転')
    select_practice(page, 'c1', ['observed'], 'teacher')
    open_practice(page, state, '前転')
    before = practice_state(page)
    before_count = page.locator('#savedCount').inner_text()
    before_outcome = page.locator('#detail .outcome [role="status"]').inner_text()
    check(before_count.startswith('2 件'), state['name']+' starts from two normally loaded records')
    page.evaluate('''key=>{
      const original=Storage.prototype.setItem;
      window.__forcedStorageFailures=[];
      Storage.prototype.setItem=function(...args){
        if(this===localStorage&&args[0]===key){
          window.__forcedStorageFailures.push({method:'setItem',key,error:'QuotaExceededError'});
          throw new DOMException('Synthetic browser QA write failure','QuotaExceededError');
        }
        return original.apply(this,args);
      };
    }''', KEY)
    state['phase'] = 'accept clear with forced setItem failure'
    confirm_action(page, state, 'accept', lambda: page.locator('#clearPractice').click(), '消しますか')
    failures = page.evaluate('window.__forcedStorageFailures')
    report['forcedStorageFailures'].extend({'scenario': state['name'], **f} for f in failures)
    check(len(failures) == 1, state['name']+' attempts one clear write and receives the forced browser failure')
    check(practice_state(page) == before, state['name']+' failed clear preserves the current screen selections')
    check(page.locator('#savedCount').inner_text() == before_count, state['name']+' failed clear preserves the saved record count')
    check(page.locator('#detail .outcome [role="status"]').inner_text() == before_outcome, state['name']+' failed clear preserves the current draft status')
    check('消去できません' in page.locator('#recordStatus').inner_text(), state['name']+' reports the clear failure')
    checkpoint(page, state, 'failed clear leaves all stored bytes unchanged')
    open_practice(page, state, '後転')
    expect_practice(page, state, '後転', 'c1', ['observed'], 'teacher', 'failed clear keeps another card draft')
    open_practice(page, state, '前転')
    expect_practice(page, state, '前転', 'c3', ['chosen', 'reflected'], 'compare', 'failed clear keeps the original draft after a round trip')
    check(page.locator('#savedCount').inner_text() == before_count, state['name']+' loaded record count also survives reopening cards')
    checkpoint(page, state, 'all drafts and saved records survive the rejected write')
    report['scenarioResults'].append({'name': state['name'], 'writes': len(state['writes']), 'expectedWrites': 0, 'forcedStorageFailures': len(failures), 'dialogs': len(state['dialogs'])})
    ctx.close()


def reflection_state(page):
    return page.evaluate('''({
      token:window.__draftDocumentToken,url:location.href,
      title:document.getElementById('sheetTitle').textContent,
      context:document.getElementById('sheetContext').textContent,
      material:document.getElementById('sheetMaterial').getAttribute('href'),
      checks:[...document.querySelectorAll('#sheetChecks button[aria-pressed="true"]')].map(x=>x.dataset.id),
      next:document.querySelector('#sheetNexts button[aria-pressed="true"]')?.dataset.id||null
    })''')


def reflection_link(page, title):
    return page.locator('#records .reflection-record').filter(has=page.get_by_role('heading', name=title, exact=True)).get_by_role('link', name='振り返りシート', exact=True).first


def reflection_drafts(browser, width, corrupt=False):
    scenario = 'reflection corrupt source and sheet guard' if corrupt else 'reflection native links and sheet guard'
    ctx, page, state = start_context(browser, width, scenario, CORRUPT if corrupt else BASE)
    visit(page, state, 'reflection.html?card=apparatus%3Am-forward&grade=4#sheet')
    page.locator('#sheetChecks button[data-id="watched"]').click()
    page.locator('#sheetChecks button[data-id="thought"]').click()
    page.locator('#sheetNexts button[data-id="consult"]').click()
    initial = reflection_state(page)
    state['phase'] = 'cancel show footsteps'
    confirm_action(page, state, 'dismiss', lambda: page.locator('#load').click(), '表示してよいですか')
    check(not page.locator('#recordPanel').is_visible(), state['name']+' cancelled load does not reveal records')
    check(reflection_state(page) == initial, state['name']+' cancelled load retains sheet choices')
    state['phase'] = 'show synthetic footsteps'
    confirm_action(page, state, 'accept', lambda: page.locator('#load').click(), '表示してよいですか')
    check(page.locator('#recordPanel').is_visible(), state['name']+' accepted load displays synthetic records')
    if corrupt:
        check('読み込めません（元データ保護）' in page.locator('#sourceStats').inner_text(), state['name']+' shows unreadable record protection')
    page.locator('#recordTypes button[data-source="apparatus"]').click()
    check(page.locator('#records .reflection-record').count() == 2, state['name']+' apparatus filter shows both synthetic cards')
    same = reflection_link(page, '前転')
    href = same.get_attribute('href')
    check(parse_qs(urlsplit(href).query) == {'card': ['apparatus:m-forward'], 'grade': ['4']} and urlsplit(href).fragment == 'sheet', state['name']+' same-card link retains a native grade-aware href', href)
    before_dialogs = len(state['dialogs'])
    same.click()
    check(len(state['dialogs']) == before_dialogs, state['name']+' same-card link does not ask to discard')
    check(reflection_state(page) == initial, state['name']+' same-card link preserves choices and current document')
    state['phase'] = 'cancel different worksheet'
    confirm_action(page, state, 'dismiss', lambda: reflection_link(page, '後転').click(), '今の画面内の選択')
    check(reflection_state(page) == initial, state['name']+' cancelled different-card link keeps title selections context URL and document')
    checkpoint(page, state, 'reading and cancelling sheet changes never writes')
    state['phase'] = 'accept different worksheet'
    confirm_action(page, state, 'accept', lambda: reflection_link(page, '後転').click(), '今の画面内の選択')
    changed = reflection_state(page)
    check(changed['token'] == initial['token'] and changed['title'] == '後転' and changed['checks'] == [] and changed['next'] is None, state['name']+' accepted change opens a fresh sheet in the same document', changed)
    check('小4（対象：' in changed['context'], state['name']+' accepted sheet change keeps grade 4')
    check(page.locator('#sheet').evaluate('e=>document.activeElement===e'), state['name']+' accepted change focuses the sheet')
    reflection_link(page, '前転').click()
    page.locator('#sheetChecks button[data-id="talked"]').click()
    page.locator('#sheetNexts button[data-id="share"]').click()
    original = reflection_state(page)
    if not corrupt:
        for name, args in [('Control click', {'modifiers': ['Control']}), ('middle click', {'button': 'middle'})]:
            before_dialogs = len(state['dialogs'])
            state['phase'] = name+' to another worksheet'
            with ctx.expect_page() as new_page:
                reflection_link(page, '後転').click(**args)
            popup = new_page.value
            popup.wait_for_load_state('load')
            check(popup.locator('#sheetTitle').inner_text() == '後転', state['name']+' '+name+' retains native new-tab destination')
            check('小4（対象：' in popup.locator('#sheetContext').inner_text(), state['name']+' '+name+' keeps grade in new tab')
            check(len(state['dialogs']) == before_dialogs and reflection_state(page) == original, state['name']+' '+name+' leaves original draft unchanged without confirmation')
            checkpoint(popup, state, name+' new tab does not write')
            popup.close()
        state['phase'] = 'keyboard cancel different worksheet'
        reflection_link(page, '後転').focus()
        confirm_action(page, state, 'dismiss', lambda: reflection_link(page, '後転').press('Enter'), '今の画面内の選択')
        check(reflection_state(page) == original, state['name']+' keyboard activation uses the same cancellation guard')
    page.locator('#hide').click()
    check(not page.locator('#recordPanel').is_visible() and page.locator('#records').count() == 1 and page.locator('#records').inner_text() == '', state['name']+' hides loaded records from DOM')
    check(reflection_state(page) == original, state['name']+' hiding footsteps preserves current sheet draft')
    page.locator('#reset').click()
    reset = reflection_state(page)
    check(reset['checks'] == [] and reset['next'] is None, state['name']+' explicit sheet reset clears only screen selections')
    checkpoint(page, state, 'all reflection operations leave every source unchanged')
    report['scenarioResults'].append({'name': state['name'], 'writes': len(state['writes']), 'expectedWrites': 0, 'dialogs': len(state['dialogs'])})
    ctx.close()


if __name__ == '__main__':
    report['sourceHashesBefore'] = hashes()
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=BROWSER, headless=True, timeout=10000)
            for width in WIDTHS:
                practice_valid(browser, width)
                practice_corrupt(browser, width)
                practice_failed_clear(browser, width)
                reflection_drafts(browser, width)
                reflection_drafts(browser, width, corrupt=True)
                print(f'Draft protection scenarios completed: {width}px', flush=True)
            browser.close()
    except Exception as exc:
        report['exception'] = repr(exc)
        report['traceback'] = traceback.format_exc()
        print('Exception: '+repr(exc), flush=True)
    finally:
        report['sourceHashesAfter'] = hashes()
        report['sourceStable'] = report['sourceHashesBefore'] == report['sourceHashesAfter']
        report['externalBlocked'] = sorted(set(report['externalBlocked']))
        report['summary'] = {
            'checks': len(report['checks']), 'passed': sum(c['ok'] for c in report['checks']),
            'failed': len(report['failures']), 'pageErrors': len(report['pageErrors']),
            'local404': len(report['local404']), 'storageWrites': len(report['storageWrites']),
            'expectedStorageWrites': 6, 'scenarios': len(report['scenarioResults']),
            'forcedStorageFailures': len(report['forcedStorageFailures']),
            'sourceStable': report['sourceStable'],
        }
        REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2)+'\n')
        print(json.dumps({'summary': report['summary'], 'failures': report['failures'][:20], 'pageErrors': report['pageErrors'], 'local404': report['local404'], 'scenarioResults': report['scenarioResults'], 'exception': report.get('exception')}, ensure_ascii=False, indent=2), flush=True)
    raise SystemExit(1 if report.get('exception') or report['failures'] or report['pageErrors'] or report['local404'] or not report['sourceStable'] or len(report['storageWrites']) != 6 or len(report['forcedStorageFailures']) != 2 or len(report['scenarioResults']) != 10 else 0)

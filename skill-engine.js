/* ========================================================
   技ページ描画エンジン skill-engine.js
   各技は SKILL_DATA オブジェクトを定義するだけでページが完成します
   ======================================================== */

(function() {
  'use strict';

  function init(SKILL) {
    const skillId = SKILL.id;
    const root = document.getElementById("skillRoot");
    if (!root) return;

    // H() = 事前定義コンテンツ（ルビHTMLを含む）をそのまま出力
    // ユーザー入力には必ず TaiikuNavi.escapeHTML() を使うこと
    const H = s => (s == null ? "" : String(s));

    const DEFAULT = {
      stepStatus:     {},
      checkResults:   {},
      rubricLevel:    0,
      videoUrl:       "",
      memo:           "",
      partnerComment: ""
    };
    let state = TaiikuNavi.load(skillId, DEFAULT);
    let observationState = null, folds = new Map();

    // 旧技能の詳しい動作・助言は教師と内容を確かめる資料として提示する。
    const notice = document.createElement("section");
    notice.className = "section";
    const heading = document.createElement("h2"); heading.textContent = "先生といっしょに確認しよう";
    const explanation = document.createElement("p"); explanation.textContent = "以前の技能教材です。動作・補助の内容は監修前です。先生が器具と安全を確認し、自分に合う課題を選びます。ひとりでは試さず、見学・休息も選べます。";
    const open = document.createElement("button"); open.type = "button"; open.className = "btn btn-strong btn-block"; open.textContent = "先生と確認して教材・記録を開く";
    notice.append(heading, explanation, open); root.replaceChildren(notice);
    open.addEventListener("click", () => render({focusObservation:true}), {once:true});

    // Presentation state only: not part of the learner's saved record.
    let printStates=null;
    window.addEventListener("beforeprint",()=>{if(printStates)return;printStates=new Map([...folds].map(([id,fold])=>[id,fold.open]));for(const fold of folds.values())fold.open=true});
    window.addEventListener("afterprint",()=>{if(!printStates)return;for(const [id,open] of printStates)if(folds.has(id))folds.get(id).open=open;printStates=null});

    function reveal(id,targetId){
      const fold=folds.get(id);
      if(!fold)return false;
      fold.open=true;
      const target=targetId?document.getElementById(targetId):fold.firstElementChild;
      if(target&&fold.contains(target)){target.focus({preventScroll:true});target.scrollIntoView({block:"start"})}
      return true;
    }

    function render({focusObservation=false}={}){
      const previous=new Map([...folds].map(([id,fold])=>[id,fold.open]));
      const active=document.activeElement;
      const recordFocus=active&&root.contains(active)?{
        id:active.id||null,
        step:active.classList.contains("step-btn")?[active.dataset.i,active.dataset.s]:null,
        check:active.classList.contains("check-btn")?[active.dataset.id,active.dataset.r]:null
      }:null;
      root.innerHTML="";
      folds=new Map();
      const observation=document.createElement("div");
      const nav=globalThis.TAIKU_STEP_FOCUS_VIEW?.mount(observation, SKILL, {
        initialState:observationState,
        onChange:next=>{observationState=next},
        onStepDetail:index=>reveal("steps","legacy-step-"+index)
      });
      if(nav){
        const note=el("p","skill-compact-safety");
        note.textContent="先生と安全・用具・補助を確認してから活動しよう。痛みや不安があれば中止し、見学・休息も選べます。";
        root.appendChild(note);root.appendChild(observation);
        const shortcuts=el("nav","skill-section-shortcuts");
        shortcuts.setAttribute("aria-label","詳しい教材と記録");
        for(const [id,label] of [["steps","段階の記録"],["check","ペアチェック"],["video","登録動画"],["record","ふりかえり"]]){
          const button=el("button","");button.type="button";button.textContent=label;button.addEventListener("click",()=>reveal(id));shortcuts.appendChild(button);
        }
        root.appendChild(shortcuts);
      }
      const sections=[
        ["goal","完成のイメージ",buildGoal],
        ["steps","詳しいステップ・記録",buildSteps],
        ["check","ペアでチェック",buildCheck],
        ...(SKILL.rubric?[["rubric","レベルの記録",buildRubric]]:[]),
        ["advice","詳しいアドバイス",buildAIAdvisor],
        ["video","先生が登録した動画",buildVideoRecord],
        ...(SKILL.troubles&&SKILL.troubles.length?[["troubles","こまったときは",buildTroubles]]:[]),
        ["record","今日のふりかえり",buildRecord]
      ];
      for(const [id,label,build] of sections){
        const fold=el("details","skill-fold");fold.dataset.section=id;
        const summary=el("summary","skill-fold-title");summary.textContent=label;
        fold.appendChild(summary);fold.appendChild(build());
        fold.open=previous.has(id)?previous.get(id):!nav;
        folds.set(id,fold);root.appendChild(fold);
      }
      if(recordFocus){
        const candidate=recordFocus.step?[...root.querySelectorAll(".step-btn")].find(b=>b.dataset.i===recordFocus.step[0]&&b.dataset.s===recordFocus.step[1]):
          recordFocus.check?[...root.querySelectorAll(".check-btn")].find(b=>b.dataset.id===recordFocus.check[0]&&b.dataset.r===recordFocus.check[1]):
          recordFocus.id?document.getElementById(recordFocus.id):null;
        if(candidate&&root.contains(candidate))candidate.focus({preventScroll:true});
      }
      if(focusObservation){
        const target=nav?nav.firstElementChild:folds.get("goal")?.firstElementChild;
        if(target){if(nav)target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:"start"})}
      }
    }

    /* ---- ①完成のイメージ ---- */
    function buildGoal() {
      const sec = el("div", "section");
      sec.innerHTML = `
        <div class="section-title"><span class="emoji">🎯</span> 完成のイメージ</div>
        <div style="font-size:14px;line-height:1.7;margin-bottom:12px;">${H(SKILL.goal)}</div>
      `;
      if (SKILL.bodyPoints && SKILL.bodyPoints.length) {
        const bp = el("div", "");
        bp.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin-bottom:12px;";
        bp.innerHTML = SKILL.bodyPoints.map(p => `
          <div style="background:var(--muted-bg);border:2px solid var(--muted);border-radius:10px;padding:10px;text-align:center;">
            <div style="font-size:26px;">${p.icon}</div>
            <div style="font-weight:900;font-size:13px;margin-top:2px;">${H(p.part)}</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-top:2px;line-height:1.4;">${H(p.point)}</div>
          </div>
        `).join("");
        sec.appendChild(bp);
      }
      if (SKILL.videoKeywords && SKILL.videoKeywords.length) {
        const kw = el("div", "");
        kw.style.cssText = "margin-top:8px;";
        kw.innerHTML = `
          <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:6px;">🔍 動画をさがすときのことば（おうちの人や先生と一緒に見ましょう）</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${SKILL.videoKeywords.map(k => `<span class="tag">${H(k)}</span>`).join("")}
          </div>
        `;
        sec.appendChild(kw);
      }
      return sec;
    }

    /* ---- ②スモールステップ ---- */
    function buildSteps() {
      const sec = el("div", "section");
      const title = el("div", "section-title");
      title.innerHTML = `<span class="emoji">🪜</span> できるようになるステップ`;
      sec.appendChild(title);
      const sub = el("div", "section-subtitle");
      sub.textContent = "1つずつできるようにしていきましょう。タップで記録できます。";
      sec.appendChild(sub);

      const total = SKILL.steps.length;
      const done  = Object.values(state.stepStatus).filter(s => s === "done").length;
      const prog  = el("div", "");
      prog.style.cssText = "margin-bottom:14px;";
      prog.innerHTML = `
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px;">
          <span>進み具合</span><span>${done} / ${total} ステップ</span>
        </div>
        <div style="height:14px;background:var(--muted-bg);border:2.5px solid var(--line);border-radius:8px;overflow:hidden;">
          <div style="width:${Math.round(done/total*100)}%;height:100%;background:var(--lv-done);transition:width 0.3s;"></div>
        </div>
      `;
      sec.appendChild(prog);

      SKILL.steps.forEach((step, i) => {
        const status = state.stepStatus[i] || "not";
        const statusColor = status === "done" ? "var(--lv-done)" : status === "try" ? "var(--lv-try)" : "var(--muted)";
        const card = el("div", "");
        card.id = "legacy-step-" + i;
        card.tabIndex = -1;
        card.style.cssText = `background:white;border:3px solid ${statusColor};border-radius:14px;padding:14px;margin-bottom:12px;position:relative;box-shadow:var(--shadow-sm);`;
        card.innerHTML = `
          <div style="display:flex;gap:10px;align-items:flex-start;">
            <div style="width:34px;height:34px;flex-shrink:0;background:${statusColor};color:white;border:2.5px solid var(--line);border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:900;font-size:15px;text-shadow:1px 1px 0 rgba(0,0,0,.2);">${i+1}</div>
            <div style="flex:1;">
              <div style="font-family:var(--font-display);font-weight:900;font-size:16px;margin-bottom:4px;">${H(step.title)}</div>
              <div style="font-size:13px;line-height:1.6;">${H(step.desc)}</div>
              ${step.bodyTips ? `
                <div style="margin-top:8px;background:var(--muted-bg);border-radius:8px;padding:8px 10px;">
                  <div style="font-size:11px;font-weight:700;color:var(--ink-soft);margin-bottom:4px;">💡 体の使い方</div>
                  <ul style="margin:0;padding-left:18px;font-size:12px;line-height:1.6;">
                    ${step.bodyTips.map(t => `<li>${H(t)}</li>`).join("")}
                  </ul>
                </div>` : ""}
              ${step.checkPoint ? `
                <div style="margin-top:8px;background:#e8f4ff;border-left:3px solid var(--theme-color);border-radius:6px;padding:6px 10px;font-size:12px;">
                  <strong>👀 ペアでチェック：</strong>${H(step.checkPoint)}
                </div>` : ""}
            </div>
          </div>
          <div style="display:flex;gap:6px;margin-top:10px;">
            <button class="step-btn" data-i="${i}" data-s="not" aria-pressed="${status==='not'}" style="${stepBtnStyle(status==='not', 'var(--muted)')}">まだ</button>
            <button class="step-btn" data-i="${i}" data-s="try" aria-pressed="${status==='try'}" style="${stepBtnStyle(status==='try', 'var(--lv-try)')}">れんしゅう中</button>
            <button class="step-btn" data-i="${i}" data-s="done" aria-pressed="${status==='done'}" style="${stepBtnStyle(status==='done','var(--lv-done)')}">できました！</button>
          </div>
        `;
        sec.appendChild(card);
      });

      sec.querySelectorAll(".step-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          state.stepStatus[btn.dataset.i] = btn.dataset.s;
          TaiikuNavi.save(skillId, state);
          render();
          if (btn.dataset.s === "done") TaiikuNavi.toast("🎉 できました！すばらしいです！");
        });
      });
      return sec;
    }

    function stepBtnStyle(active, color) {
      const isColored = active && color !== "var(--muted)";
      return [
        "flex:1;padding:8px 4px;min-height:48px;min-width:0;overflow-wrap:anywhere;",
        "border:2.5px solid var(--line);border-radius:10px;",
        "font-family:var(--font-body);font-weight:700;font-size:14px;cursor:pointer;",
        `box-shadow:${active ? "var(--shadow-sm)" : "none"};`,
        `background:${active ? color : "var(--bg)"};`,
        `color:${isColored ? "white" : "var(--ink)"};`,
        isColored ? "text-shadow:1px 1px 0 rgba(0,0,0,.2);" : ""
      ].join("");
    }

    /* ---- ③ペアでチェック ---- */
    function buildCheck() {
      const partner = TaiikuNavi.getPartner();
      const sec = el("div", "section");
      sec.innerHTML = `
        <div class="section-title"><span class="emoji">👀</span> ペアでチェック</div>
        <div class="section-subtitle">${partner ? `見る人：<strong>${TaiikuNavi.escapeHTML(partner)}</strong>さんがチェックしましょう。` : "上の「見る人」に名前を入れてください。"}</div>
      `;

      const list = el("div", "");
      list.innerHTML = SKILL.checkPoints.map(cp => {
        const result = state.checkResults[cp.id] || "";
        return `
          <div style="background:white;border:2.5px solid ${result==="ok"?"var(--lv-done)":result==="soso"?"var(--lv-try)":"var(--muted)"};border-radius:12px;padding:12px;margin-bottom:8px;">
            <div style="font-size:14px;font-weight:700;margin-bottom:8px;">${H(cp.text)}</div>
            <div style="display:flex;gap:6px;">
              <button class="check-btn" data-id="${cp.id}" data-r="ok" aria-pressed="${result==='ok'}" style="${stepBtnStyle(result==="ok",  "var(--lv-done)")}">⭕ できています</button>
              <button class="check-btn" data-id="${cp.id}" data-r="soso" aria-pressed="${result==='soso'}" style="${stepBtnStyle(result==="soso","var(--lv-try)")}">🔺 もう少しです</button>
            </div>
          </div>
        `;
      }).join("");
      sec.appendChild(list);

      sec.querySelectorAll(".check-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          state.checkResults[id] = state.checkResults[id] === btn.dataset.r ? "" : btn.dataset.r;
          TaiikuNavi.save(skillId, state);
          render();
        });
      });

      const commentWrap = el("div", "");
      commentWrap.style.cssText = "margin-top:12px;";
      commentWrap.innerHTML = `
        <label class="field-label">💬 見る人からのアドバイス</label>
        <textarea id="partnerComment" placeholder="例：足のふり上げがもう少し高いとよいです。">${TaiikuNavi.escapeHTML(state.partnerComment)}</textarea>
      `;
      sec.appendChild(commentWrap);

      setTimeout(() => {
        const t = document.getElementById("partnerComment");
        if (t) t.addEventListener("input", () => { state.partnerComment = t.value; TaiikuNavi.save(skillId, state); });
      }, 0);
      return sec;
    }

    /* ---- ④ルーブリック ---- */
    function buildRubric() {
      const sec = el("div", "section");
      sec.innerHTML = `<div class="section-title"><span class="emoji">🏅</span> 今のレベルを確認しましょう</div>`;
      const list = el("div", "");
      const colors = ["var(--ng)", "var(--lv-try)", "var(--lv-done)"];
      list.innerHTML = SKILL.rubric.map((r, idx) => {
        const lv = idx + 1;
        const active = state.rubricLevel === lv;
        const color  = colors[idx];
        return `
          <div class="rubric-item" data-lv="${lv}" style="
            background:${active ? color : "white"};
            color:${active ? "white" : "var(--ink)"};
            ${active ? "text-shadow:1px 1px 0 rgba(0,0,0,.2);" : ""}
            border:2.5px solid var(--line);border-radius:12px;
            padding:12px 14px;margin-bottom:8px;cursor:pointer;
            box-shadow:${active ? "var(--shadow-md)" : "var(--shadow-sm)"};">
            <div style="font-weight:900;font-size:14px;display:flex;align-items:center;gap:8px;">
              <span style="background:${active?"rgba(255,255,255,0.3)":color};color:white;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;">${lv}</span>
              ${H(r.level)}
            </div>
            <div style="font-size:12px;margin-top:4px;${active?"":"color:var(--ink-soft);"}">
              ${H(r.desc)}
            </div>
          </div>
        `;
      }).join("");
      sec.appendChild(list);
      sec.querySelectorAll(".rubric-item").forEach(item => {
        item.addEventListener("click", () => {
          const lv = parseInt(item.dataset.lv);
          state.rubricLevel = state.rubricLevel === lv ? 0 : lv;
          TaiikuNavi.save(skillId, state);
          render();
        });
      });
      return sec;
    }

    /* ---- ⑤AIアドバイザー（事前生成方式） ---- */
    function buildAIAdvisor() {
      if (!SKILL.advices || !SKILL.advices.length) return el("div", "");
      const sec = el("div", "section");
      sec.style.cssText = "border-color:var(--theme-color);background:linear-gradient(135deg,#fff 0%,#f0faff 100%);";
      sec.innerHTML = `
        <div class="section-title" style="color:var(--theme-color);">
          <span class="emoji">🤖</span> アドバイスを見てみましょう
        </div>
        <div class="section-subtitle">うまくいかないことを選んでください。アドバイスが表示されます。</div>
        <div style="display:flex;flex-direction:column;gap:8px;" id="adviceList">
          ${SKILL.advices.map((a, i) => `
            <details style="background:white;border:2.5px solid var(--muted);border-radius:12px;overflow:hidden;" id="adv-${i}">
              <summary style="cursor:pointer;padding:12px 14px;font-weight:700;font-size:14px;display:flex;align-items:center;gap:8px;">
                <span style="font-size:18px;">😟</span>
                ${H(a.problem)}
              </summary>
              <div style="padding:14px;border-top:2px solid var(--muted);">
                <div style="font-weight:900;color:var(--theme-color);margin-bottom:8px;font-size:13px;">💪 こうしてみましょう</div>
                <div style="font-size:14px;line-height:1.8;">${H(a.advice)}</div>
                ${a.drill ? `
                  <div style="margin-top:10px;background:var(--muted-bg);border-radius:8px;padding:10px 12px;">
                    <div style="font-weight:900;font-size:12px;color:var(--ink-soft);margin-bottom:4px;">🏃 練習方法</div>
                    <div style="font-size:13px;line-height:1.7;">${H(a.drill)}</div>
                  </div>` : ""}
                ${a.checkWord ? `
                  <div style="margin-top:10px;background:#fff8e0;border-left:3px solid var(--accent);border-radius:6px;padding:8px 12px;font-size:13px;">
                    <strong>✨ 合言葉：</strong>「${H(a.checkWord)}」
                  </div>` : ""}
              </div>
            </details>
          `).join("")}
        </div>
      `;
      return sec;
    }

    /* ---- ⑥お手本動画 ---- */
    function buildVideoRecord() {
      const sec = el("div", "section");
      sec.innerHTML = `
        <div class="section-title"><span class="emoji">📺</span> お手本動画</div>
        <div class="section-subtitle">先生が登録した動画を見ましょう。</div>
      `;
      const wrap = el("div", "");
      const safeUrl = safeVideoUrl(state.videoUrl);
      if (safeUrl) {
        const embed = toEmbed(safeUrl);
        if (embed) {
          const play = document.createElement("button");
          play.type = "button"; play.className = "btn btn-strong btn-block";
          play.textContent = "外部のお手本動画を読み込む";
          play.addEventListener("click", () => {
            const frame = document.createElement("iframe");
            frame.src = embed; frame.title = "お手本動画"; frame.referrerPolicy = "no-referrer";
            frame.style.cssText = "width:100%;aspect-ratio:16/9;border:0";
            frame.allowFullscreen = true; wrap.replaceChildren(frame);
          });
          wrap.appendChild(play);
        } else {
          const link = document.createElement("a");
          link.href = safeUrl; link.target = "_blank"; link.rel = "noopener noreferrer"; link.referrerPolicy = "no-referrer";
          link.className = "btn btn-strong btn-block"; link.textContent = "動画を見る（別のタブ）";
          wrap.appendChild(link);
        }
      } else {
        wrap.textContent = state.videoUrl ? "保存された動画URLは無効です。先生と確認してください。" : "まだ動画は登録されていません。先生が登録できます。";
      }
      const official = document.createElement("a");
      official.href = "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/1398875_00003.htm";
      official.target = "_blank"; official.rel = "noopener noreferrer"; official.referrerPolicy = "no-referrer";
      official.textContent = "スポーツ庁の公式動画資料（別のタブ）";
      official.style.display = "block"; official.style.marginTop = "12px"; wrap.appendChild(official);
      sec.appendChild(wrap);

      const teacher = el("details", "");
      teacher.style.cssText = "margin-top:12px;";
      teacher.innerHTML = `
        <summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--ink-soft);padding:6px;">⚙️ 先生用：動画を登録する</summary>
        <div style="margin-top:8px;">
          <div class="field-help">YouTubeのURLを貼り付けると動画が表示されます。</div>
          <input type="text" id="videoUrlInput" value="${TaiikuNavi.escapeHTML(state.videoUrl)}" placeholder="https://www.youtube.com/watch?v=...">
          <div class="btn-row">
            <button class="btn btn-small btn-danger" id="clearVideoBtn">削除</button>
            <button class="btn btn-small btn-strong" id="saveVideoBtn">登録</button>
          </div>
        </div>
      `;
      sec.appendChild(teacher);

      setTimeout(() => {
        const saveBtn  = document.getElementById("saveVideoBtn");
        const clearBtn = document.getElementById("clearVideoBtn");
        if (saveBtn) saveBtn.addEventListener("click", () => {
          const raw = document.getElementById("videoUrlInput").value.trim();
          const url = safeVideoUrl(raw);
          if (raw && !url) { TaiikuNavi.toast("https の動画URLを確認してください"); return; }
          state.videoUrl = url || "";
          TaiikuNavi.save(skillId, state);
          render();
          TaiikuNavi.toast("📺 動画を登録しました！");
        });
        if (clearBtn) clearBtn.addEventListener("click", () => {
          state.videoUrl = "";
          TaiikuNavi.save(skillId, state);
          render();
        });
      }, 0);

      return sec;
    }

    /* ---- ⑦こまったときは ---- */
    function buildTroubles() {
      const sec = el("div", "section");
      sec.innerHTML = `<div class="section-title"><span class="emoji">🩹</span> こまったときは</div>`;
      const list = el("div", "");
      list.innerHTML = SKILL.troubles.map(t => `
        <details style="background:white;border:2.5px solid var(--muted);border-radius:12px;margin-bottom:8px;overflow:hidden;">
          <summary style="cursor:pointer;padding:12px 14px;font-weight:700;font-size:14px;background:var(--muted-bg);">
            😟 ${H(t.problem)}
          </summary>
          <div style="padding:12px 14px;font-size:13px;line-height:1.7;">
            <div style="font-weight:700;color:var(--theme-color);margin-bottom:4px;">💪 こうしてみましょう</div>
            ${H(t.solution)}
          </div>
        </details>
      `).join("");
      sec.appendChild(list);
      return sec;
    }

    /* ---- ⑧今日のふりかえり ---- */
    function buildRecord() {
      const sec = el("div", "section");
      sec.innerHTML = `<div class="section-title"><span class="emoji">📝</span> 今日のふりかえり</div>`;
      const wrap = el("div", "");
      wrap.innerHTML = `
        <label class="field-label">今日できたこと・気づいたこと</label>
        <textarea id="recordMemo" placeholder="例：だんごむしで10秒キープできました。足のふり上げはまだ練習が必要です。">${TaiikuNavi.escapeHTML(state.memo)}</textarea>
        <div class="btn-row">
          <button class="btn btn-danger btn-small" id="clearAllBtn">この技をリセット</button>
          <button class="btn btn-copy" id="copyBtn">📋 記録をコピー</button>
          <button class="btn btn-strong" id="saveBtn">💾 保存</button>
        </div>
        <div class="save-indicator" id="saveIndicator"></div>
      `;
      sec.appendChild(wrap);

      setTimeout(() => {
        const memo = document.getElementById("recordMemo");
        if (memo) memo.addEventListener("input", () => { state.memo = memo.value; });

        document.getElementById("saveBtn").addEventListener("click", () => {
          TaiikuNavi.save(skillId, state);
          const ind = document.getElementById("saveIndicator");
          ind.textContent = `✓ ${TaiikuNavi.getMe() || "じぶん"}さんの記録を保存しました`;
          setTimeout(() => ind.textContent = "", 2500);
        });

        document.getElementById("copyBtn").addEventListener("click", () => {
          const total = SKILL.steps.length;
          const done  = Object.values(state.stepStatus).filter(s => s === "done").length;
          const lines = [`【${SKILL.title}】${TaiikuNavi.getMe() || ""}さん`];
          lines.push(`ステップ：${done}/${total} 達成`);
          if (state.rubricLevel && SKILL.rubric)
            lines.push(`レベル：${SKILL.rubric[state.rubricLevel-1]?.level || ""}`);
          if (state.partnerComment)
            lines.push(`ペアより：${state.partnerComment}`);
          if (state.memo) lines.push(`ふりかえり：${state.memo}`);
          TaiikuNavi.copy(lines.join("\n"));
        });

        document.getElementById("clearAllBtn").addEventListener("click", () => {
          if (!confirm("この技の記録をすべてリセットしますか？")) return;
          state = JSON.parse(JSON.stringify(DEFAULT));
          observationState = null;
          TaiikuNavi.clear(skillId);
          render();
        });
      }, 0);
      return sec;
    }

    /* ---- ユーティリティ ---- */
    function el(tag, cls) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      return e;
    }

    function safeVideoUrl(raw) {
      try { const u = new URL(raw); return u.protocol === "https:" && !u.username && !u.password ? u.href : null; } catch(e) { return null; }
    }
    function toEmbed(raw) {
      try {
        const u = new URL(raw); let id = "";
        if (u.hostname === "youtu.be") id = u.pathname.slice(1);
        else if (["www.youtube.com","youtube.com","m.youtube.com","www.youtube-nocookie.com"].includes(u.hostname)) {
          if (u.pathname === "/watch") id = u.searchParams.get("v") || "";
          else if (/^\/(embed|shorts)\//.test(u.pathname)) id = u.pathname.split("/")[2];
        }
        return /^[A-Za-z0-9_-]{11}$/.test(id) ? "https://www.youtube-nocookie.com/embed/" + id : null;
      } catch(e) { return null; }
    }
  }

  window.TaiikuSkill = { init };

})();

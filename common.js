/* ========================================================
   体育ナビ ツール群 共通スクリプト
   common.js
   ======================================================== */

(function() {
  'use strict';

  const ME_KEY      = "taiiku-navi-me";
  const PARTNER_KEY = "taiiku-navi-partner";

  window.TaiikuNavi = {
    getMe()      { return localStorage.getItem(ME_KEY) || ""; },
    getPartner() { return localStorage.getItem(PARTNER_KEY) || ""; },
    setMe(name)      { localStorage.setItem(ME_KEY, (name || "").trim()); },
    setPartner(name) { localStorage.setItem(PARTNER_KEY, (name || "").trim()); },

    // データキー：自分の名前で分離（技ごと）
    storageKey(skillId) {
      const me = this.getMe() || "じぶん";
      return `taiiku-${skillId}-${me}`;
    },
    save(skillId, data) {
      try { localStorage.setItem(this.storageKey(skillId), JSON.stringify(data)); return true; }
      catch(e) { console.error("save error", e); return false; }
    },
    load(skillId, defaultData) {
      try {
        const raw = localStorage.getItem(this.storageKey(skillId));
        if (!raw) return JSON.parse(JSON.stringify(defaultData));
        return Object.assign(JSON.parse(JSON.stringify(defaultData)), JSON.parse(raw));
      } catch(e) { return JSON.parse(JSON.stringify(defaultData)); }
    },
    clear(skillId) { localStorage.removeItem(this.storageKey(skillId)); },

    escapeHTML(s) {
      if (s == null) return "";
      return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
    },
    copy(text) {
      return navigator.clipboard.writeText(text).then(
        () => { this.toast("📋 コピーしました!"); return true; },
        () => { this.toast("コピーできませんでした"); return false; }
      );
    },
    toast(msg) {
      let el = document.getElementById("taiikuToast");
      if (!el) {
        el = document.createElement("div");
        el.id = "taiikuToast"; el.className = "toast";
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(window._taiikuToastTimer);
      window._taiikuToastTimer = setTimeout(() => el.classList.remove("show"), 2200);
    }
  };

  // ヘッダー自動構築（個別技ページ用）
  document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const skillTitle = body.dataset.skillTitle;
    const eventName  = body.dataset.eventName;
    if (!skillTitle) return;

    const header = document.createElement("header");
    header.className = "app-header";
    header.innerHTML = `
      <a href="${body.dataset.backUrl || '../index.html'}" class="back-link" title="もどる">← もどる</a>
      <div class="app-header-info">
        <span class="app-tag">${TaiikuNavi.escapeHTML(eventName || "")}</span>
        <div class="app-title">${TaiikuNavi.escapeHTML(skillTitle)}</div>
      </div>
      <div class="pair-inputs">
        <div class="pair-field">
          <span class="pair-label">じぶん</span>
          <input type="text" class="pair-input" id="meInput" value="${TaiikuNavi.escapeHTML(TaiikuNavi.getMe())}" placeholder="ニックネーム">
        </div>
        <div class="pair-field">
          <span class="pair-label">見る人</span>
          <input type="text" class="pair-input" id="partnerInput" value="${TaiikuNavi.escapeHTML(TaiikuNavi.getPartner())}" placeholder="ニックネーム">
        </div>
      </div>
    `;
    body.insertBefore(header, body.firstChild);
    // Keep jump targets below the sticky header, including wrapped mobile fields.
    const updateHeaderOffset = () => {
      document.documentElement.style.setProperty("--taiiku-header-offset", Math.ceil(header.getBoundingClientRect().height + 12) + "px");
    };
    updateHeaderOffset();
    if (typeof ResizeObserver === "function") new ResizeObserver(updateHeaderOffset).observe(header);
    else window.addEventListener("resize", updateHeaderOffset);
    const safety = document.createElement("aside");
    safety.setAttribute("role","note");
    safety.style.cssText = "margin:12px auto;padding:12px;max-width:900px;border:2px solid #985018;background:#fff4e6;color:#58300b;border-radius:8px;font-weight:700;";
    safety.textContent = "安全のため、先生が器具・マット・補助・自分に合う技を確認してから行いましょう。一人で逆さ・回転・跳躍を試さず、体や器具をひも等で固定しないでください。痛みや不安があれば中止してください。旧教材は監修前の資料です。共有端末では本名や健康情報を入力せず、記録のコピー・共有は学校のルールに従ってください。";
    header.after(safety);

    document.getElementById("meInput").addEventListener("change", e => {
      TaiikuNavi.setMe(e.target.value);
      TaiikuNavi.toast(`🏷️ ${e.target.value || "じぶん"} に切り替えました`);
      setTimeout(() => location.reload(), 600);
    });
    document.getElementById("partnerInput").addEventListener("change", e => {
      TaiikuNavi.setPartner(e.target.value);
      TaiikuNavi.toast(`👀 見る人を ${e.target.value} にしました`);
    });
  });

})();


(() => {
  "use strict";
  // Navigation context only. Never read or write a learner's saved records.
  const stageGrades = {e12:[1,2],e34:[3,4],e56:[5,6],j12:[7,8],j3:[9]};
  const domains = ["body","apparatus","track","water","ball","dance","martial","health","theory"];
  function grade(value) {
    if (typeof value !== "string" && typeof value !== "number") return 0;
    const n = Number(value);
    return Number.isInteger(n) && n >= 1 && n <= 9 ? n : 0;
  }
  function grades(card) {
    const values = Array.isArray(card?.grades) ? card.grades : stageGrades[card?.stage] || [];
    return [...new Set(values.filter(n => typeof n === "number" && n > 0 && grade(n) === n))];
  }
  function match(value, card) {
    const n = grade(value);
    return n && grades(card).includes(n) ? n : 0;
  }
  function stage(value) {
    const n = grade(value);
    return Object.keys(stageGrades).find(id => stageGrades[id].includes(n)) || null;
  }
  function label(value) {
    const n = grade(value);
    return n ? n <= 6 ? "小" + n : "中" + (n - 6) : "";
  }
  function withGrade(href, value, card) {
    const n = match(value, card);
    if (!n || typeof href !== "string" || !/^(?:[a-z0-9-]+\.html|skills\/[a-z0-9-]+\.html)(?:[?#]|$)/.test(href)) return href;
    const hashIndex = href.indexOf("#"), hash = hashIndex < 0 ? "" : href.slice(hashIndex);
    const pathAndQuery = hashIndex < 0 ? href : href.slice(0, hashIndex);
    const queryIndex = pathAndQuery.indexOf("?");
    const path = queryIndex < 0 ? pathAndQuery : pathAndQuery.slice(0, queryIndex);
    const params = new URLSearchParams(queryIndex < 0 ? "" : pathAndQuery.slice(queryIndex + 1));
    params.set("grade", String(n));
    return path + "?" + params.toString() + hash;
  }
  function material(card, value) {
    return card ? withGrade(card.href, value, card) : null;
  }
  function catalogHref(value, domain="all") {
    const params = new URLSearchParams(), n = grade(value);
    if (n) params.set("grade", String(n));
    if (domains.includes(domain)) params.set("domain", domain);
    const query = params.toString();
    return "index.html" + (query ? "?" + query : "") + "#learn";
  }
  globalThis.TAIKU_LEARNING_ROUTE = {grade, grades, match, stage, label, withGrade, material, catalogHref};
})();

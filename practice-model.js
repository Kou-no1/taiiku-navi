(() => {
  "use strict";
  const D=globalThis.TAIKU_PRACTICE,A=globalThis.TAIKU_APPARATUS,M=globalThis.TAIKU_MOVEMENT,P=globalThis.TAIKU_DATA,source={apparatus:A,movement:M};
  const norm=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
  function getCard(type,id){return source[type]?.cards.find(c=>c.id===id)}
  function get(id){return D.profiles.find(p=>p.id===id)}
  function choice(p,id){return p?.choices.find(c=>c.id===id)||null}
  // Grade is navigation context only; older callers keep the same ungraded URLs.
  function withGrade(url,grade,card){return globalThis.TAIKU_LEARNING_ROUTE?.withGrade(url,grade,card)??url}
  function gradeFor(p,value=0){return globalThis.TAIKU_LEARNING_ROUTE?.match(value,getCard(p?.type,p?.cardId))||0}
  function href(type,id,grade=0){
    const card=getCard(type,id);if(!card)return null;
    const url=type==="apparatus"?"apparatus.html?skill="+encodeURIComponent(id):"movement.html?activity="+encodeURIComponent(id);
    return withGrade(url,grade,card);
  }
  function getVideo(p){const c=getCard(p.type,p.cardId),d=source[p.type];return (d.movies||d.videos).find(v=>v.id===(c.movieId||c.videoId))||null}
  function search(q="",group="all"){const query=norm(q).trim().split(/\s+/).filter(Boolean);return D.profiles.filter(p=>(group==="all"||p.group===group)&&query.every(t=>norm([p.title,p.aim,getCard(p.type,p.cardId).reading,D.groups.find(g=>g.id===p.group).title,...p.choices.map(c=>c.issue)].join(" ")).includes(t)))}
  function grades(p){const c=getCard(p.type,p.cardId);return P.stages.find(s=>s.id===c.stage).short}
  function compareHref(p,grade=0){return withGrade("compare.html?"+(p.type==="apparatus"?"skill":"movement")+"="+encodeURIComponent(p.cardId),grade,getCard(p.type,p.cardId))}
  function measureHref(p,grade=0){const c=getCard(p.type,p.cardId);return p.type==="movement"&&c.tool?withGrade("measure.html?mode="+encodeURIComponent(c.tool)+"&activity="+encodeURIComponent(c.id),grade,c):null}
  function reflectionHref(p,grade=0){
    const card=getCard(p?.type,p?.cardId);if(!card)return null;
    return withGrade("reflection.html?card="+encodeURIComponent(p.type+":"+p.cardId)+"#sheet",grade,card);
  }
  function catalogHref(p,grade=0){
    const card=getCard(p?.type,p?.cardId);
    const domain=p?.type==="apparatus"?"apparatus":p?.type==="movement"?(["rope","body"].includes(card?.group)?"body":"track"):"all";
    return globalThis.TAIKU_LEARNING_ROUTE?.catalogHref(gradeFor(p,grade),domain)||"index.html";
  }
  function safety(p){const c=getCard(p.type,p.cardId);return c.safety||"教師が器具・マット・補助・技の選択を確認。単独で回転や逆さ姿勢、跳躍を行わない。痛みや不安があれば中止し、見学も選ぶ。"}
  globalThis.TAIKU_PRACTICE_MODEL={get,getCard,choice,href,getVideo,search,grades,gradeFor,compareHref,measureHref,reflectionHref,catalogHref,safety};
})();

"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
for(const p of ["apparatus-data","step-focus-data","step-focus-model","apparatus-focus-model","vault-contact-model"])require("../"+p+".js");
const S=globalThis.TAIKU_STEP_FOCUS,A=globalThis.TAIKU_APPARATUS_FOCUS,V=globalThis.TAIKU_VAULT_CONTACT;
test("all 73 stage previews match the exact existing linked examples without answers",()=>{let n=0;const kinds=new Set();for(const e of S.entries())for(const step of e.steps){const s=S.transition(S.initial(e.id),{type:"step",index:step.index}),v=S.view(s),p=v.visual,l=v.study;kinds.add(p.kind);assert(p.title);assert(!("correct" in p)&&!("feedback" in p)&&!("answer" in p));if(l.focus==="vault"){const x=V.view(V.linked(e.card,l.phase,l.example));if(l.phase==="contact"){assert.equal(p.kind,"points");assert.deepEqual(p.points.map(q=>[q.x,q.y]),x.example.points.map(q=>[q.x,q.y]))}else{assert.equal(p.kind,"sequence");assert.deepEqual(p.labels,x.steps.map(q=>q.label));assert.equal(p.labels[p.active],x.step.label)}}else{const x=A.view(A.linked(e.card,l.focus,l.example)).example;if(x.diagram==="sequence"){assert.equal(p.kind,"sequence");assert.deepEqual(p.labels,x.phases);assert.equal(p.active,x.active)}else if(x.diagram==="facts")assert.deepEqual(p.items,x.items);else if(x.diagram==="support")assert.deepEqual(p.items.map(q=>q.label),x.parts.map(q=>q.label));else if(x.diagram==="grip"){assert.equal(p.direction,x.direction);assert.equal(p.thumb,x.thumb)}else if(x.diagram==="distance")assert.deepEqual(p.points.map(q=>[q.x,q.y]),[[25,36],[x.x,x.y]]);else if(x.diagram==="alignment")assert.deepEqual(p.points.map(q=>[q.x,q.y]),[[x.shoulderX,32],[x.handX,72]]);else if(x.diagram==="mat")assert.deepEqual(p.points.map(q=>q.x),[30,70,...x.points]);else if(x.diagram==="straddle")assert.deepEqual(p.points.map(q=>q.x),[...x.feet,...x.hands]);else if(x.diagram==="legopen")assert.deepEqual(p.points.map(q=>q.x),x.feet);else if(x.diagram==="barcycle")assert.deepEqual(p.items.map(q=>q.text),[x.start,x.rotation,x.end]);else if(x.diagram==="vaultcompare")assert.equal(p.items[1].text,x.legMotion);else throw Error(x.diagram)}n++}assert.equal(n,73);assert.deepEqual([...kinds].sort(),["facts","grip","parts","points","sequence"])});
test("all 45 issue previews select the same example as their mapped step and copies are independent",()=>{let n=0;for(const e of S.entries())for(const i of e.issues){const s=S.transition(S.initial(e.id),{type:"issue",id:i.id}),a=S.view(s),b=S.view(S.transition(S.initial(e.id),{type:"step",index:i.step}));assert.deepEqual(a.visual,b.visual);a.visual.title="changed";assert.equal(S.view(s).visual.title,b.visual.title);n++}assert.equal(n,45)});
test("every point preview describes the orientation and relative positions of its linked example",()=>{
  let count=0;const descriptions=new Map();
  for(const entry of S.entries())for(const step of entry.steps){
    const state=S.transition(S.initial(entry.id),{type:"step",index:step.index});
    const {visual:p,study:l}=S.view(state);
    if(p.kind!=="points")continue;
    assert.equal(typeof p.description,"string",step.id);
    assert(p.description.trim(),step.id);
    const key=[l.focus,l.phase||"",l.example].join("|");
    if(descriptions.has(key))assert.equal(p.description,descriptions.get(key));
    descriptions.set(key,p.description);
    if(l.focus==="vault"){
      const source=V.view(V.linked(entry.card,l.phase,l.example)).example;
      assert.match(source.description,/奥側にそろっている/);
      assert(source.points.every(point=>point.y<50));
      assert.equal(source.points[0].y,source.points[1].y);
      assert.match(p.description,/上から見た図.*上が奥/);
      assert.match(p.description,/左右の手.*奥側にそろって/);
    }else{
      const source=A.view(A.linked(entry.card,l.focus,l.example)).example;
      if(source.diagram==="alignment"){
        assert.equal(p.description,source.explain);
      }else if(source.diagram==="mat"){
        assert.deepEqual(source.points,p.points.filter(point=>point.role==="body").map(point=>point.x));
        assert.match(p.description,/上が前/);
        assert.match(p.description,/同じ側の肩の前/);
        assert.match(p.description,/間隔.*同じ/);
      }else if(source.diagram==="legopen"){
        assert(Math.min(...source.feet)<50&&Math.max(...source.feet)>50);
        assert.match(p.description,/中央線の左と右.*左右に開いて/);
      }else if(source.diagram==="straddle"){
        assert(Math.min(...source.feet)<50&&Math.max(...source.feet)>50);
        assert.match(p.description,/中央線/);
        if(source.hands.length){
          assert(source.hands.every(x=>x>Math.min(...source.feet)&&x<Math.max(...source.feet)));
          assert.match(p.description,/足の目印.*その間に両手/);
        }else{
          assert.match(source.explain,/両手はマットから離れて/);
          assert.match(p.description,/足の接地点だけ.*両手はマットから離れた/);
        }
      }else if(source.diagram==="distance"){
        const [bar,body]=p.points;
        assert(source.x>bar.x&&source.y>bar.y);
        assert.equal(body.x,source.x);assert.equal(body.y,source.y);
        assert.match(p.description,/横から見た図.*鉄棒の目印の右下に腹部/);
      }else throw Error("unhandled point description: "+source.diagram);
    }
    p.description="changed";
    assert.equal(S.view(state).visual.description,descriptions.get(key));
    count++;
  }
  assert.equal(count,10);assert.equal(descriptions.size,8);
});
test("shoulder and hand diagrams remain distinguishable without their visual board",()=>{
  const ahead=S.view(S.transition(S.initial("mat-toritsu"),{type:"step",index:1})).visual;
  const aligned=S.view(S.transition(S.initial("mat-toritsu"),{type:"step",index:3})).visual;
  assert.equal(ahead.title,aligned.title);assert.equal(ahead.legend,aligned.legend);
  assert.notEqual(ahead.description,aligned.description);
  assert.match(ahead.description,/図の右が前.*手の目印は右側/);
  assert.match(aligned.description,/図の右が前.*同じ縦の基準線上/);
});
test("inline preview keeps the interactive straddle comparison, direct study link and no artwork or persistence",()=>{const js=fs.readFileSync("step-focus-view.js","utf8"),css=fs.readFileSync("common.css","utf8");assert(js.includes('v.step.id==="mat-kaikyaku:04"?null:v.visual'));assert(js.indexOf('const studyLink=add(root')<js.indexOf('const paging=group(root'));assert(js.includes('aria-current","step"'));assert(js.includes("実際の姿勢・距離・タイミングの見本ではありません"));assert(css.includes(".sf-preview-board"));assert(css.includes("@media(max-width:350px)"));assert(!js.includes("localStorage"));assert(!js.includes("assets/step-art/"));new vm.Script(js)});

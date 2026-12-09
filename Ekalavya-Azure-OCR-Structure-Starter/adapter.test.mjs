import test from "node:test";
import assert from "node:assert/strict";
import {adaptAzure,prepareAnswer} from "./adapter.mjs";
import {azure,manifest,lock,decisions,graph} from "./fixture.mjs";
const bundle=()=>adaptAzure(azure,manifest);
test("read v4 shape, word confidence and normalized polygon",()=>{
 const w=bundle().records.find(x=>x.kind==="word");assert.equal(w.text,"Seabed");assert.equal(w.confidence,.95);assert.deepEqual(w.polygon[0],[.165,.2]);
 const a=structuredClone(azure);a.analyzeResult.modelId="prebuilt-read";assert.equal(adaptAzure(a,manifest).modelId,"prebuilt-read");
});
test("preserves heading candidate without inventing an intro role",()=>assert.equal(bundle().records.find(x=>x.kind==="paragraph").role,"sectionHeading"));
test("Q7 and Q8 on one page do not mix; table belongs to Q8",()=>{
 const b=bundle();assert.equal(b.records.find(x=>x.id==="p1:line:4").owner,"Q8");assert.equal(b.records.find(x=>x.kind==="cell").owner,"Q8");
 assert.ok(!prepareAnswer(b,lock,decisions,[graph]).layout.some(x=>x.kind==="table"));
});
test("cross-boundary line is unowned and stops omission verdict",()=>{
 const a=structuredClone(azure);
 a.analyzeResult.pages[0].lines[0].polygon=[100,480,200,480,200,510,100,510];
 const b=adaptAzure(a,manifest);assert.equal(b.records.find(x=>x.id==="p1:line:0").owner,null);
 assert.equal(prepareAnswer(b,lock,{...decisions,lineOrder:[]},[graph]).canJudgeAbsence,false);
});
test("stale crop bundle and foreign order IDs are refused",()=>{
 assert.throws(()=>prepareAnswer(bundle(),{...lock,bundleVersion:"v2"}),/Stale/);
 assert.throws(()=>prepareAnswer(bundle(),lock,{lineOrder:["p1:line:4"]}),/foreign/);
});
test("shows visible arrow separately from an unclear arrow",()=>{
 const o=prepareAnswer(bundle(),lock,decisions,[graph]);
 assert.equal(o.visuals[0].edges[0].to,"b");
 assert.deepEqual(o.visuals[0].edges[1],{candidateEndpoints:["b","c"],status:"needs_confirmation"});
 assert.equal(o.canJudgeAbsence,false);
});
test("a model guess does not create an observed arrow",()=>{
 const g=structuredClone(graph);g.edges[0].source="model";
 assert.equal(prepareAnswer(bundle(),lock,decisions,[g]).visuals[0].edges[0].status,"needs_confirmation");
});
test("scope can be approved only after all material visuals are checked",()=>{
 const g=structuredClone(graph);
 g.edges[1]={...g.edges[0],endpoints:["b","c"],polygon:[[.58,.20],[.64,.20],[.64,.23],[.58,.23]]};
 assert.equal(prepareAnswer(bundle(),lock,decisions,[g]).canJudgeAbsence,true);
 assert.equal(prepareAnswer(bundle(),lock,{...decisions,materialVisualsReviewed:false},[g]).canJudgeAbsence,false);
 assert.equal(prepareAnswer(bundle(),lock,decisions,[]).canJudgeAbsence,false);
});
test("invalid Azure string index and spans inside surrogate pair fail closed",()=>{
 const a=structuredClone(azure);a.analyzeResult.stringIndexType="unicodeCodePoint";
 assert.throws(()=>adaptAzure(a,manifest),/utf16CodeUnit/);
 a.analyzeResult.stringIndexType="utf16CodeUnit";a.analyzeResult.content="😀x";
 a.analyzeResult.pages[0].words[0].span={offset:1,length:1};
 assert.equal(adaptAzure(a,manifest).records[0].spans.length,0);
});
test("explicit affine transform supports rotation; no guessed frame",()=>{
 const m=structuredClone(manifest);m.pages[0].sameFrame=false;
 assert.throws(()=>adaptAzure(azure,m),/transform/);
 m.pages[0].toOriginal=[0,1,-1,0,1,0];const rows=adaptAzure(azure,m).records;
 assert.deepEqual(rows[0].polygon[0],[.8,.165]);
});
test("missing page never silently becomes an empty answer",()=>{
 const a=structuredClone(azure);a.analyzeResult.pages=[];
 assert.throws(()=>adaptAzure(a,manifest),/missing/);
});

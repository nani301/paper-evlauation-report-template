import {writeFile} from "node:fs/promises";
import {adaptAzure,prepareAnswer} from "./adapter.mjs";
import {azure,manifest,lock,decisions,graph} from "./fixture.mjs";
const bundle=adaptAzure(azure,manifest);
const answer=prepareAnswer(bundle,lock,decisions,[graph]);
await writeFile("demo-report.json",JSON.stringify({bundle,answer},null,2)+"\n");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const g=answer.visuals[0], names=new Map(g.nodes.map(n=>[n.id,n.label]));
const words=bundle.records.filter(x=>x.owner===lock.answerId&&x.kind==="line");
function points(p){return p.map(([x,y])=>[500*x,500*y].join(",")).join(" ");}
const overlay=[...words,...answer.layout.filter(r=>r.kind==="figure")].map(r=>`<polygon points="${points(r.polygon)}" fill="none" stroke="${r.kind==="figure"?"#768695":"#176952"}" stroke-dasharray="${r.kind==="figure"?"4 3":"none"}"/>`).join("");
const labels=words.map(r=>`<text x="${r.polygon[0][0]*500+4}" y="${r.polygon[0][1]*500+10}" font-size="8">${esc(r.text)}</text>`).join("");
const relations=g.edges.map(e=>e.status==="confirmed"?`<li><strong>Confirmed:</strong> ${esc(names.get(e.from))} → ${esc(names.get(e.to))}</li>`:`<li><strong>Needs confirmation:</strong> direction between ${esc(names.get(e.candidateEndpoints[0]))} and ${esc(names.get(e.candidateEndpoints[1]))}</li>`).join("");
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Ekalavya Azure OCR demo</title>
<style>body{max-width:66rem;margin:2rem auto;padding:0 1rem;font:1rem system-ui;color:#172331;background:#f6f8f9}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));gap:1.2rem}section{background:white;padding:1rem;border:1px solid #d9e1e7;border-radius:12px}svg{width:100%;border:1px solid #d9e1e7;background:#fffdfa}.notice{border-left:4px solid #a76000;padding:.65rem;background:#fff3dc}</style>
<h1>Ekalavya OCR structure demo</h1><p>Synthetic page, not a real scan or live Azure result.</p>
<main><section><h2>Page 3 · Q7 overlay</h2><svg viewBox="0 0 500 275" role="img" aria-label="Sample detected text regions and figure boundary for Q7, above the Q8 boundary."><line x1="0" x2="500" y1="250" y2="250" stroke="#768695"/><text x="10" y="266" font-size="10">Q8 starts below this line</text>${overlay}${labels}</svg></section>
<section><h2>Extracted structure</h2><p><strong>Question:</strong> ${esc(answer.answerId)}</p><p><strong>Body candidate:</strong> ${esc(answer.transcript[0].text)}</p><h3>Flowchart evidence</h3><ul>${relations}</ul><p class="notice">${answer.canJudgeAbsence?"Confirmed scope":"Review needed. Don’t call the mechanism missing while the arrow is unclear."}</p></section></main></html>`;
await writeFile("demo-report.html",html);

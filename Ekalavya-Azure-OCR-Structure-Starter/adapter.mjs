// Offline normalization of Azure Document Intelligence REST v4 JSON.
export const API_VERSION = "2024-11-30";
const need = (ok, msg) => { if (!ok) throw new Error(msg); };
const finite = Number.isFinite;
const ident = [1,0,0,1,0,0];
const validRect = a => Array.isArray(a) && a.length===4 && a.every(x=>finite(x)&&x>=0&&x<=1) && a[0]<a[2] && a[1]<a[3];
const within = (poly,rect) => poly.every(([x,y]) => x>=rect[0] && x<=rect[2] && y>=rect[1] && y<=rect[3]);
const overlaps = (a,b) => a[0]<b[2] && b[0]<a[2] && a[1]<b[3] && b[1]<a[3];
const rectOf = p => [Math.min(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[0])),Math.max(...p.map(v=>v[1]))];
const asText = x => typeof x==="string" ? x : "";
export function adaptAzure(envelope, manifest) {
  const ar=envelope.analyzeResult??envelope;
  need(!envelope.status || envelope.status==="succeeded","Azure result not complete");
  need(ar.apiVersion===API_VERSION && ["prebuilt-read","prebuilt-layout"].includes(ar.modelId),"Unsupported Azure result shape/version");
  need(ar.stringIndexType==="utf16CodeUnit","Request utf16CodeUnit; do not mix indexing conventions");
  need(typeof ar.content==="string" && Array.isArray(ar.pages),"Azure content and pages required");
  need(typeof manifest.attemptId==="string" && manifest.attemptId && typeof manifest.bundleVersion==="string" && manifest.bundleVersion,"Missing attempt/version");
  need(Array.isArray(manifest.pages) && Array.isArray(manifest.regions),"Missing confirmed page manifest");
  const pageMap=new Map(), info=new Map(), records=[], issues=[];
  for(const p of manifest.pages){
    need(Number.isInteger(p.azurePage)&&p.azurePage>0&&!pageMap.has(p.azurePage)&&typeof p.pageId==="string"&&p.pageId,"Invalid page mapping");
    need(![...pageMap.values()].some(x=>x.pageId===p.pageId),"One Azure analysis page per original page required");
    const t=p.toOriginal??(p.sameFrame===true?ident:null);
    need(Array.isArray(t)&&t.length===6&&t.every(finite)&&Math.abs(t[0]*t[3]-t[1]*t[2])>1e-12,"Explicit invertible page transform required");
    pageMap.set(p.azurePage,{...p,t});
  }
  const regionIds=new Set();
  for(const a of manifest.regions){
    need(typeof a.id==="string"&&a.id&&!regionIds.has(a.id)&&typeof a.answerId==="string"&&a.answerId&&validRect(a.rect)&&[...pageMap.values()].some(p=>p.pageId===a.pageId),"Invalid answer region");
    regionIds.add(a.id);
  }
  for(const p of ar.pages){
    const m=pageMap.get(p.pageNumber);
    need(m&&!info.has(p.pageNumber)&&[p.width,p.height].every(x=>finite(x)&&x>0)&&["pixel","inch"].includes(p.unit),"Unbound Azure page or geometry");
    info.set(p.pageNumber,{...m,w:p.width,h:p.height,unit:p.unit});
  }
  need(info.size===pageMap.size,"OCR page missing from result");
  function region(kind, id, pageNumber, raw, data={}) {
    const p=info.get(pageNumber);
    if(!p || !Array.isArray(raw) || raw.length<6 || raw.length%2!==0 || !raw.every(finite)){
      issues.push({id,kind,reason:"missing_geometry"});return null;
    }
    const pts=[]; const [a,b,c,d,e,f]=p.t;
    for(let i=0;i<raw.length;i+=2){
      const x=raw[i]/p.w,y=raw[i+1]/p.h;
      pts.push([a*x+c*y+e,b*x+d*y+f]);
    }
    const box=rectOf(pts);
    if(!validRect(box)){issues.push({id,kind,reason:"outside_original_or_degenerate"});return null;}
    const hits=manifest.regions.filter(a=>a.pageId===p.pageId&&overlaps(box,a.rect));
    // Conservative axis-aligned ownership. Border-crossing or overlapping regions go to review.
    const owner=hits.length===1&&hits[0].confirmed===true&&within(pts,hits[0].rect)?hits[0]:null;
    if(!owner)issues.push({id,kind,reason:"unconfirmed_or_cross_boundary",pageId:p.pageId,affectedAnswers:[...new Set(hits.map(x=>x.answerId))]});
    const rec={id,kind,pageId:p.pageId,polygon:pts,owner:owner?.answerId??null,answerRegionId:owner?.id??null,...data};
    records.push(rec);return rec;
  }
  function spans(raw,id){
    const list=Array.isArray(raw)?raw:raw?[raw]:[];
    if(!list.length)return [];
    const out=list.filter(s=>s&&Number.isSafeInteger(s.offset)&&Number.isSafeInteger(s.length)&&s.offset>=0&&s.length>=0&&s.offset+s.length<=ar.content.length)
      .filter(s=>{const inside=i=>i>0&&i<ar.content.length&&/[\uD800-\uDBFF]/.test(ar.content[i-1])&&/[\uDC00-\uDFFF]/.test(ar.content[i]);return !inside(s.offset)&&!inside(s.offset+s.length);})
      .map(({offset,length})=>({offset,length}));
    if(out.length!==list.length)issues.push({id,reason:"bad_text_span"});
    return out;
  }
  for(const p of ar.pages)for(const [kind,arr] of [["word",p.words],["line",p.lines]])(arr??[]).forEach((o,i)=>{
    const id="p"+p.pageNumber+":"+kind+":"+i;
    const ss=spans(o.spans??o.span,id);
    region(kind,id,p.pageNumber,o.polygon,{text:asText(o.content),spans:ss,confidence:finite(o.confidence)?o.confidence:null,source:"azure"});
  });
  function layout(kind,id,o,data={}) {
    (o.boundingRegions??[]).forEach((b,i)=>region(kind,id+":"+i,b.pageNumber,b.polygon,{...data,spans:spans(o.spans,id),source:"azure"}));
    if(!o.boundingRegions?.length)issues.push({id,kind,reason:"unanchored_layout"});
  }
  for(const [kind,arr] of [["paragraph",ar.paragraphs],["figure",ar.figures],["table",ar.tables]])(arr??[]).forEach((o,i)=>{
    const id=kind+":"+i;
    layout(kind,id,o,{role:kind==="paragraph"?o.role??null:null,text:asText(o.content),caption:asText(o.caption?.content)});
    if(kind==="table")(o.cells??[]).forEach((cell,j)=>layout("cell",id+":cell:"+j,cell,{row:cell.rowIndex,column:cell.columnIndex,rowSpan:cell.rowSpan??1,colSpan:cell.columnSpan??1,text:asText(cell.content)}));
  });
  return {attemptId:manifest.attemptId,bundleVersion:manifest.bundleVersion,modelId:ar.modelId,pageIds:[...pageMap.values()].map(p=>p.pageId),records,issues,sectionCandidates:(ar.sections??[]).map(s=>({elements:(s.elements??[]).filter(x=>typeof x==="string")}))};
}

// Model suggestions stay candidates. Verify this payload and reviewer identity server-side.
export function prepareAnswer(bundle, lock, decisions={}, graphs=[]) {
  need(bundle.attemptId===lock.attemptId&&bundle.bundleVersion===lock.bundleVersion,"Stale or foreign OCR bundle");
  need(typeof lock.answerId==="string"&&lock.answerId,"Missing answer ID");
  const rows=bundle.records.filter(x=>x.owner===lock.answerId), byId=new Map(rows.map(x=>[x.id,x]));
  const order=decisions.lineOrder??[];
  need(new Set(order).size===order.length&&order.every(id=>byId.get(id)?.kind==="line"),"Reading order contains invalid or foreign IDs");
  const excluded=decisions.excludedLines??[];
  need(new Set(excluded).size===excluded.length&&excluded.every(id=>byId.get(id)?.kind==="line"&&!order.includes(id)),"Invalid excluded lines");
  const confirmed=decisions.confirmedReadings??{};
  for(const [id,value] of Object.entries(confirmed))need(order.includes(id)&&typeof value?.text==="string"&&typeof value?.reviewerId==="string"&&value.reviewerId,"Invalid reading confirmation");
  const unresolved=decisions.unresolved??[];
  need(unresolved.every(id=>byId.has(id)),"Unknown unresolved evidence");
  const relevantIssues=bundle.issues.filter(x=>!x.affectedAnswers || x.affectedAnswers.includes(lock.answerId) || byId.has(x.id));
  const output=graphs.map(g=>{
    const fig=byId.get(g.figureId);
    need(fig?.kind==="figure","Unowned or unknown figure");
    const nodes=new Map();
    for(const n of g.nodes??[]){
      const ref=byId.get(n.labelRef);
      need(n.id&&!nodes.has(n.id)&&ref&&["line","word"].includes(ref.kind)&&ref.pageId===fig.pageId&&within(ref.polygon,rectOf(fig.polygon)),"Invalid or unbound node label");
      const labelConfirmed=typeof n.confirmedLabel==="string"&&typeof n.reviewerId==="string"&&n.reviewerId;
      nodes.set(n.id,{id:n.id,label:labelConfirmed?n.confirmedLabel:ref.text,labelRef:n.labelRef,status:labelConfirmed?"confirmed":"azure_candidate"});
    }
    const edges=(g.edges??[]).map(e=>{
      need(Array.isArray(e.endpoints)&&e.endpoints.length===2&&e.endpoints.every(x=>nodes.has(x)),"Invalid edge endpoints");
      const region=e.polygon;
      const polygonOK=Array.isArray(region)&&region.length>=3&&region.every(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(finite))&&validRect(rectOf(region))&&within(region,rectOf(fig.polygon));
      // Coordinates here come from a confirmation UI, not the model. No free-text inferred arrow.
      const isConfirmed=e.state==="confirmed"&&e.source==="human_scan_review"&&typeof e.reviewerId==="string"&&e.reviewerId&&polygonOK&&e.arrowheadVisible===true;
      return isConfirmed?{from:e.endpoints[0],to:e.endpoints[1],polygon:region,status:"confirmed",reviewerId:e.reviewerId}:{candidateEndpoints:e.endpoints,status:"needs_confirmation"};
    });
    return {figureId:g.figureId,nodes:[...nodes.values()],edges};
  });
  const allClassified=rows.filter(x=>x.kind==="line").every(x=>order.includes(x.id)||excluded.includes(x.id));
  const figuresReviewed=rows.filter(x=>x.kind==="figure").every(x=>output.some(g=>g.figureId===x.id)||(decisions.nonSubstantiveFigures??[]).includes(x.id));
  const canJudgeAbsence=decisions.scopeComplete===true&&decisions.materialVisualsReviewed===true&&allClassified&&figuresReviewed&&!relevantIssues.length&&!unresolved.length&&output.every(g=>g.nodes.every(n=>n.status==="confirmed")&&g.edges.every(e=>e.status==="confirmed"));
  return {attemptId:lock.attemptId,answerId:lock.answerId,bundleVersion:lock.bundleVersion,
    transcript:order.map(id=>({id,text:confirmed[id]?.text??byId.get(id).text,source:confirmed[id]?"human_confirmed":"azure_candidate"})),
    layout:rows.filter(r=>!["line","word"].includes(r.kind)),visuals:output,
    issues:relevantIssues,unresolved,canJudgeAbsence};
}

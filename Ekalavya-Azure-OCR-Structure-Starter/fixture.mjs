const q=(x,y,w,h)=>[x,y,x+w,y,x+w,y+h,x,y+h];
export const manifest={attemptId:"synthetic",bundleVersion:"v1",pages:[{azurePage:1,pageId:"page3",sameFrame:true}],regions:[
{id:"q7-top",answerId:"Q7",pageId:"page3",rect:[0,0,1,.50],confirmed:true},
{id:"q8-bottom",answerId:"Q8",pageId:"page3",rect:[0,.50,1,1],confirmed:true}
]};
export const lock={attemptId:"synthetic",bundleVersion:"v1",answerId:"Q7"};
export const azure={status:"succeeded",analyzeResult:{
apiVersion:"2024-11-30",modelId:"prebuilt-layout",stringIndexType:"utf16CodeUnit",
content:"Intro\nSeabed rises\nWater displaced\nWaves\nUnrelated Q8 line",
pages:[{pageNumber:1,width:1000,height:1000,unit:"pixel",angle:0,
words:[{content:"Seabed",confidence:.95,span:{offset:6,length:6},polygon:q(165,200,45,25)}],
lines:[
{content:"Intro",polygon:q(80,45,220,25),spans:[{offset:0,length:5}]},
{content:"Seabed rises",polygon:q(160,200,160,25)},
{content:"Water displaced",polygon:q(400,200,170,25)},
{content:"Waves",polygon:q(660,200,100,25)},
{content:"Unrelated Q8 line",polygon:q(80,645,240,25)}
]}],
paragraphs:[{content:"Intro",role:"sectionHeading",boundingRegions:[{pageNumber:1,polygon:q(80,45,220,25)}]}],
figures:[{id:"fixture-visual",boundingRegions:[{pageNumber:1,polygon:q(100,140,730,180)}]}],
tables:[{boundingRegions:[{pageNumber:1,polygon:q(90,730,400,140)}],cells:[{rowIndex:0,columnIndex:0,content:"Q8 header",boundingRegions:[{pageNumber:1,polygon:q(90,730,150,30)}]}]}]
}};
export const decisions={lineOrder:["p1:line:0"],excludedLines:["p1:line:1","p1:line:2","p1:line:3"],scopeComplete:true,materialVisualsReviewed:true};
export const graph={figureId:"figure:0:0",nodes:[
{id:"a",labelRef:"p1:line:1",confirmedLabel:"Seabed rises",reviewerId:"fixture-reviewer"},
{id:"b",labelRef:"p1:line:2",confirmedLabel:"Water displaced",reviewerId:"fixture-reviewer"},
{id:"c",labelRef:"p1:line:3",confirmedLabel:"Waves",reviewerId:"fixture-reviewer"}
],edges:[
{endpoints:["a","b"],state:"confirmed",source:"human_scan_review",reviewerId:"fixture-reviewer",arrowheadVisible:true,polygon:[[.33,.20],[.39,.20],[.39,.23],[.33,.23]]},
{endpoints:["b","c"],state:"candidate",arrowheadVisible:false}
]};

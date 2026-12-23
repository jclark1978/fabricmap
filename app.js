'use strict';
const $=s=>document.querySelector(s);
$('#product-count').textContent=PRODUCTS.length;
$('#area-count').textContent=CATEGORIES.length;
const C=Object.fromEntries(CATEGORIES.map(c=>[c.id,c])), P=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
// Separate accent palettes keep graph threads and labels legible on either surface.
const darkPalette={partner:'#e9bd7b',net:'#ff6a5c',sase:'#b092f4',app:'#6eb5ff',soc:'#43d6da',mgmt:'#b3c4df',ai:'#74d5a4',svc:'#f4be70'};
const lightPalette={partner:'#966319',net:'#c83229',sase:'#7352ba',app:'#2769ae',soc:'#087f89',mgmt:'#536b8e',ai:'#22845a',svc:'#ad700c'};
let theme=document.documentElement.dataset.theme==='light'?'light':'dark';
const palette={...(theme==='light'?lightPalette:darkPalette)};
function applyTheme(next,persist=false){
 const root=document.documentElement, previous={...palette};
 theme=next==='light'?'light':'dark';
 root.dataset.theme=theme;
 Object.assign(palette,theme==='light'?lightPalette:darkPalette);
 // Update existing color accents without rebuilding nodes, resetting the camera, or losing scroll.
 const colors=new Map(Object.keys(previous).map(key=>[previous[key],palette[key]]));
 for(const el of document.querySelectorAll('[style*="--c"]')){
  const color=el.style.getPropertyValue('--c').trim();
  if(colors.has(color))el.style.setProperty('--c',colors.get(color));
 }
 const button=$('#theme-toggle');
 button.setAttribute('aria-pressed',String(theme==='light'));
 button.title=theme==='light'?'Switch to dark theme':'Switch to light theme';
 document.querySelector('meta[name="theme-color"]').content=theme==='light'?'#f4f6f9':'#10141c';
 if(persist)try{localStorage.setItem('fabric-theme',theme)}catch{}
}
applyTheme(theme);
$('#theme-toggle').addEventListener('click',e=>{
 e.stopPropagation();
 applyTheme(theme==='light'?'dark':'light',true);
});
const pillarAlias={app:'Cloud & App Security',mgmt:'Management & Ops',sase:'Unified SASE & Identity',net:'Secure Networking',soc:'Security Operations',ai:'FortiAI',svc:'FortiGuard & Services'};
const marks={net:'⌘',sase:'◇',app:'☁',soc:'◎',mgmt:'▥',ai:'✧',svc:'⬡'};
const alias={'forticamera-fortirecorder':'FortiCamera / Recorder','fortivoice-fortifone':'FortiVoice / Fone','fortiguard-security-services':'FortiGuard Services','incident-response-readiness':'Incident Response','soc-as-a-service-mdr':'SOCaaS & MDR','fortiedr-fortixdr':'FortiEDR / XDR','fortidevice-caasm':'FortiDevice CAASM','fortimanagement-cloud':'Management Cloud','advanced-bot-protection':'Bot Protection','fortinet-rugged':'Fortinet Rugged'};
const featured={net:['fortigate','fortiswitch'],sase:['fortisase','forticlient'],app:['forticnapp','fortiweb'],soc:['fortianalyzer','fortisoar'],mgmt:['fortimanager','fortiaiops'],ai:['fortiai-assist','fortiai-protect','fortiaigate'],svc:['fortiguard-security-services','fortiguard-labs']};
// Connections represent overlapping responsibilities or complementary roles, not guaranteed direct integrations.
const relationshipSets=[
['Documented integration: shadow AI inspection','fortiaigate','fortigate'],
['AI runtime protection','fortiaigate','fortiai-secureai'],
['AI governance','fortiaigate','fortiai-protect'],
['Complementary data protection','fortiaigate','fortidlp'],
['AI application and API protection','fortiaigate','fortiweb'],
['Cloud-native AI workload protection','fortiaigate','forticnapp'],
['Secure access to AI apps','fortiaigate','universal-ztna'],
['Complementary application delivery','fortiaigate','fortiadc'],
['Network security','fortigate','fortios','fortigate-vm','secure-sd-wan','fortiguard-security-services'],
['Branch connectivity','fortigate','secure-sd-wan','fortiextender','fortiswitch','fortiap','fortinet-rugged'],
['Device access','fortinac','fortiswitch','fortiap','fortigate','fortiauthenticator','forticlient'],
['Zero trust access','fortisase','universal-ztna','forticlient','fortiauthenticator','fortitoken','fortigate'],
['Hybrid access','fortisase','secure-sd-wan','fortiproxy','forticasb','fortimonitor','fortigate'],
['Data protection','fortidlp','forticasb','fortisase','fortiai-protect','forticlient'],
['Identity & privilege','fortipam','fortiauthenticator','fortitoken','universal-ztna','fortinac'],
['Cloud workloads','fortigate-vm','forticnapp','fortiweb','fortiadc','fortiai-secureai'],
['Application protection','fortiweb','fortiappsec-cloud','fortiadc','fortidast','advanced-bot-protection','fortiddos'],
['Email & threat prevention','fortimail','fortisandbox','fortiguard-labs','fortiguard-security-services'],
['Telemetry & analysis','fortianalyzer','fortigate','fortimanager','fortisiem','fortiai-assist'],
['Detection & response','fortisiem','fortisoar','fortiedr-fortixdr','fortindr','fortideceptor','fortisandbox'],
['Response workflows','fortisoar','fortianalyzer','fortiedr-fortixdr','incident-response-readiness','soc-as-a-service-mdr'],
['Asset & exposure visibility','fortirecon','fortidevice-caasm','forticnapp','fortinac','fortisiem'],
['Network management','fortimanager','fortimanagement-cloud','fortiaiops','fortigate','fortiswitch','fortiap'],
['Service operations','fortiportal','fortimanager','fortianalyzer','fortiflex','fortipoints'],
['Migration & configuration','forticonverter','fortimanager','fortios','fortigate'],
['Digital experience','fortimonitor','fortiaiops','fortisase','secure-sd-wan'],
['AI operations','fortiai-assist','fortiaiops','fortianalyzer','fortimanager','fortisiem','fortisoar'],
['Secure AI','fortiai-protect','fortiai-secureai','fortisase','forticnapp','fortiweb','fortidlp'],
['Threat intelligence','fortiguard-labs','fortiguard-security-services','fortigate','fortisandbox','fortiedr-fortixdr','fortirecon'],
['Managed security','soc-as-a-service-mdr','incident-response-readiness','fortiedr-fortixdr','fortisiem','fortisoar','fortiguard-labs'],
['Support & licensing','forticare-support','fortiflex','fortipoints','fortiguard-security-services','fortimanager'],
['Carrier & OT networks','fortios-carrier','fortinet-rugged','fortigate','fortiddos','fortinac','fortiextender'],
['Connected sites','fortivoice-fortifone','forticamera-fortirecorder','fortiswitch','fortiap','fortigate','fortimanagement-cloud'],
];
const relationMap=new Map();
for(const [label,...ids] of relationshipSets) {
 for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
  const x=ids[i],y=ids[j];if(!P[x]||!P[y])continue;
  const key=[x,y].sort().join('|');if(!relationMap.has(key))relationMap.set(key,{a:x,b:y,labels:[]});
  relationMap.get(key).labels.push(label);
 }
}
function relations(id){
 return [...relationMap.values()].filter(r=>r.a===id||r.b===id).map(r=>({id:r.a===id?r.b:r.a,labels:r.labels})).sort((a,b)=>Number(b.labels.some(l=>l.startsWith('Documented integration')))-Number(a.labels.some(l=>l.startsWith('Documented integration'))) || b.labels.length-a.labels.length || (P[a.id].category===P[id].category?0:1)-(P[b.id].category===P[id].category?0:1));
}
function visibleRelated(id){
 let rel=relations(id), selected=[], seen=new Set();
 // Keep both within-pillar and cross-pillar relationships visible.
 for(let x of rel){if(!seen.has(P[x.id].category)){selected.push(x);seen.add(P[x.id].category)}}
 for(let x of rel){if(!selected.includes(x))selected.push(x)}
 return selected.slice(0,10);
}
const overviewPositions={
 core:[600,410],
 net:[354,230], fortigate:[155,126], fortiswitch:[344,106],
 sase:[600,158], fortisase:[529,53], forticlient:[725,53],
 app:[846,230], forticnapp:[915,94], fortiweb:[1100,145],
 soc:[922,422], fortianalyzer:[1097,326], fortisoar:[1093,527],
 mgmt:[798,628], fortimanager:[978,696], fortiaiops:[790,770],
 ai:[403,628], 'fortiai-assist':[402,770], 'fortiai-protect':[207,700], fortiaigate:[594,752],
 svc:[278,422], 'fortiguard-security-services':[102,326], 'fortiguard-labs':[107,527]
};
const stage=$('#stage'), world=$('#world'), canvas=$('#threads'), ctx=canvas.getContext('2d'), nodeParent=$('#nodes'), inspector=$('#inspector');
let mapTrail=[], focusId='core', tab='map', activeNodes=new Map(), edges=[], animationStart=0, camera={x:0,y:0,s:1}, cameraFit=1, selectedLayout={}, dragging=null, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
// Exact catalog mappings only. FortiRecorder is a named member of the combined camera/recorder node.
const alliancePartners=ALLIANCE_DATA.partners.map((p,i)=>({...p,id:'partner-'+i})).sort((a,b)=>a.partner.localeCompare(b.partner,undefined,{sensitivity:'base'}));
const partnerById=Object.fromEntries(alliancePartners.map(p=>[p.id,p]));
const exactProductIds=Object.fromEntries(PRODUCTS.map(p=>[p.name,p.id]));
exactProductIds.FortiRecorder='forticamera-fortirecorder';
const partnersByProduct=Object.fromEntries(PRODUCTS.map(p=>[p.id,[]]));
for(const partner of alliancePartners){
 for(const id of new Set(partner.fortinet_products.map(entry=>exactProductIds[entry.name]).filter(Boolean)))partnersByProduct[id].push(partner);
}
let integrationEnabled=false,integrationQuery='',selectedPartner=null;
let mapPartnerKey='',mapPartnerRows=[],partnerEdgeTargets=new Map(),partnerEdges=[],sidePartnerScroll=0;
const mapPartnerPanel=$('#partner-map-panel');
function normalizedPartnerQuery(value){return String(value).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function partnerMatches(p,q){
 const terms=normalizedPartnerQuery(q).split(' ').filter(Boolean), text=normalizedPartnerQuery(p.partner+' '+(p.description||'')+' '+p.functionalities.join(' '));
 return terms.every(term=>text.includes(term));
}
function productPartners(id=focusId){return partnersByProduct[id]||[]}
function filteredIntegrationPartners(id=focusId){return productPartners(id).filter(p=>partnerMatches(p,integrationQuery))}
function safeLink(url){try{const u=new URL(url);return /^https?:$/.test(u.protocol)?esc(u.href):''}catch{return ''}}
function partnerIcon(p){
 const url=safeLink(p.logo_url),initial=esc(p.partner.trim().slice(0,2).toUpperCase());
 return '<span class="partner-logo" aria-hidden="true"><span>'+initial+'</span>'+(url?'<img src="'+url+'" loading="lazy" alt="">':'')+'</span>';
}
document.addEventListener('load',e=>{if(e.target.matches?.('.partner-logo img')&&e.target.naturalWidth)e.target.classList.add('is-loaded')},true);
document.addEventListener('error',e=>{if(e.target.matches?.('.partner-logo img'))e.target.hidden=true},true);
function partnerResources(p){
 const website=safeLink(p.partner_page);
 return '<div class="partner-resources">'+(website?'<a class="partner-resource partner-primary" href="'+website+'" target="_blank" rel="noopener noreferrer">Partner page</a>':'')+
  p.resources.filter(r=>safeLink(r.url)).map(r=>'<a class="partner-resource" href="'+safeLink(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title||'Resource')+'</a>').join('')+
  (!website&&!p.resources.length?'<p class="panel-note">No resource links listed.</p>':'')+'</div>';
}
function partnerProducts(p){
 return p.fortinet_products.length?'<div class="partner-products">'+p.fortinet_products.map(entry=>{
  const id=exactProductIds[entry.name],url=safeLink(entry.url);
  return id?'<button data-select="'+id+'" type="button">'+esc(entry.name)+'</button>':url?'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+esc(entry.name)+'</a>':'<span>'+esc(entry.name)+'</span>';
 }).join('')+'</div>':'<p class="panel-note">No Fortinet product integration listed in the source.</p>';
}
function partnerFunctions(p){return p.functionalities.length?'<div class="partner-functions">'+p.functionalities.map(f=>'<span>'+esc(f)+'</span>').join('')+'</div>':''}
const mark=(id)=>'<span class="pillar-mark" style="--c:'+palette[id]+'" aria-hidden="true">'+marks[id]+'</span>';
const icon=(p)=>p.id==='fortiaigate'?'<span class="small-icon aigate-icon" aria-hidden="true"><span class="aigate-glyph">AI</span></span>':'<span class="small-icon"><img src="'+p.icon+'" alt=""></span>';
function categoryName(id){return C[id]?.name||''}
function nodeMarkup(id,kind){
 if(partnerById[id]){const p=partnerById[id];return partnerIcon(p)+'<span><span class="node-title">'+esc(p.partner.trim())+'</span><span class="node-meta">Alliance partner</span></span>'}
 if(id==='core')return '<div class="core-symbol" aria-hidden="true">'+Array(9).fill('<span></span>').join('')+'</div><span class="node-title">Security<br>Fabric</span><span class="node-meta">Fortinet</span>';
 if(C[id])return mark(id)+'<span><span class="node-title">'+esc(pillarAlias[id])+'</span><span class="node-meta">'+C[id].products.length+' products</span></span>';
 const p=P[id];return icon(p)+'<span class="node-title">'+esc(alias[id]||p.name)+'</span>';
}
function graphLayout(id){
 const layout={}, e=[];
 function add(i,x,y,kind){layout[i]={x,y,kind}}
 function edge(a,b,kind='main',label=''){if(a!==b&&!e.some(x=>x.a===a&&x.b===b||x.a===b&&x.b===a))e.push({a,b,kind,label})}
 if(id==='core'){
  for(let [i,[x,y]] of Object.entries(overviewPositions))add(i,x,y,i==='core'?'core':C[i]?'pillar':'product');
  for(let c of CATEGORIES){edge('core',c.id);for(let p of featured[c.id])edge(c.id,p,'branch')}
  // A quiet secondary mesh ties representative products and solution areas together.
  const pillars=CATEGORIES.map(c=>c.id);
  for(let i=0;i<pillars.length;i++)edge(pillars[i],pillars[(i+1)%pillars.length],'ambient');
  for(let r of relationMap.values())if(layout[r.a]&&layout[r.b]&&P[r.a].category!==P[r.b].category)edge(r.a,r.b,r.labels.some(l=>l.startsWith('Documented integration'))?'branch':'ambient',r.labels[0]);
 } else {
  const isPillar=!!C[id], centerCategory=isPillar?id:P[id].category;
  add(id,600,410,isPillar?'pillar selected':'product selected');
  const perimeter=CATEGORIES.filter(c=>c.id!==id);
  const coords=perimeter.length===6?[[205,63],[600,63],[995,63],[205,757],[600,757],[995,757]]:[[125,63],[440,63],[760,63],[1075,63],[230,757],[600,757],[970,757]];
  perimeter.forEach((c,i)=>add(c.id,...coords[i],'pillar context'));
  const group=isPillar?C[id].products:visibleRelated(id).map(x=>x.id);
  const n=group.length, rx= n < 5 ? 295 : 360, ry=n < 5 ? 210 : 242;
  for(let j=0;j<n;j++){
   const angle=-Math.PI/2 + 2*Math.PI*j/n;
   let x=600+rx*Math.cos(angle),y=410+ry*Math.sin(angle);
   add(group[j],x,y,'product');edge(id,group[j],'main',isPillar?'Solution area':relations(id).find(r=>r.id===group[j])?.labels[0]||'Related role');
   const p=P[group[j]];
   if(!isPillar&&layout[p.category])edge(group[j],p.category,'branch');
   if(isPillar){
    const external=relations(group[j]).find(r=>P[r.id].category!==id);
    if(external&&layout[P[external.id].category])edge(group[j],P[external.id].category,'ambient');
   }
  }
  if(!isPillar&&layout[centerCategory])edge(id,centerCategory,'main');
  // Keep all categories visually attached via a muted backbone.
  const others=perimeter.map(c=>c.id);
  for(let i=0;i<others.length-1;i++)edge(others[i],others[i+1],'ambient');
  if(isPillar)for(let c of others){if(!e.some(x=>x.a===c||x.b===c))edge(id,c,'ambient')}
  // Keep the Fabric product mesh and the distinct alliance layer connected, but uncluttered.
  const partners=!isPillar&&integrationEnabled?filteredIntegrationPartners(id):[];
  if(partners.length){
   layout[id].x=410;
   // Discrete roomy slots prevent adjacent wide node captions from overlapping at high degree.
   const fabricSlots=[[410,170],[590,245],[680,335],[680,485],[590,575],[410,650],[230,575],[140,485],[140,335],[230,245]];
   group.forEach((key,j)=>{
    if(group.length<=5){
     const angle=-Math.PI/2+2*Math.PI*j/group.length;
     layout[key].x=410+236*Math.cos(angle);layout[key].y=410+218*Math.sin(angle);
    }else{
     [layout[key].x,layout[key].y]=fabricSlots[Math.round(j*10/group.length)%10];
    }
   });
   // Alliance partners live in their own scroll container; edges use visible row positions.
  }
 }
 return {layout,edges:e};
}
function updatePartnerEdges(){
 partnerEdgeTargets=new Map();partnerEdges=[];
 const range=$('#integration-range');
 if(mapPartnerPanel.hidden||!mapPartnerRows.length){
  if(integrationEnabled)range.textContent='0 results';
  return;
 }
 // Offsets stay in world coordinates even when the user pans or zooms the graph.
 const panel=mapPartnerPanel;
 if(!panel.clientHeight)return;
 const top=panel.offsetTop-panel.offsetHeight/2+panel.clientTop;
 $('.partner-lane-label').style.top=(top-24)+'px';
 const left=panel.offsetLeft-panel.offsetWidth/2+panel.clientLeft;
 const scrollTop=panel.scrollTop,scrollBottom=scrollTop+panel.clientHeight;
 // Rows have a consistent height; only inspect those near the viewport.
 const firstRow=mapPartnerRows[0],step=mapPartnerRows.length>1?mapPartnerRows[1].offsetTop-firstRow.offsetTop:firstRow.offsetHeight+12;
 const first=Math.max(0,Math.floor((scrollTop-firstRow.offsetTop)/step)-1);
 const last=Math.min(mapPartnerRows.length,Math.ceil((scrollBottom-firstRow.offsetTop)/step)+1);
 let firstVisible=-1,lastVisible=-1;
 for(let i=first;i<last;i++){
  const row=mapPartnerRows[i],rowTop=row.offsetTop,rowBottom=rowTop+row.offsetHeight;
  const visibleTop=Math.max(scrollTop,rowTop),visibleBottom=Math.min(scrollBottom,rowBottom);
  if(visibleBottom<=visibleTop)continue;
  if(firstVisible<0)firstVisible=i;lastVisible=i;
  // Don't draw tracks to completely hidden partners. Clip partially visible endpoints to the panel.
  if(visibleBottom-visibleTop<4)continue;
  const id=row.dataset.partnerSelect;
  partnerEdgeTargets.set(id,{x:left+row.offsetLeft+row.offsetWidth/2,y:top+(visibleTop+visibleBottom)/2-scrollTop,opacity:1});
  partnerEdges.push({a:focusId,b:id,kind:id===selectedPartner?'partnerActive':'partner',label:'Listed alliance integration'});
  if(id===selectedPartner)for(const entry of partnerById[id].fortinet_products){
   const other=exactProductIds[entry.name];
   if(other&&other!==focusId&&selectedLayout[other])partnerEdges.push({a:other,b:id,kind:'partnerSecondary',label:'Listed alliance integration'});
  }
 }
 const label=firstVisible<0?mapPartnerRows.length+' results':(firstVisible===lastVisible?String(firstVisible+1):(firstVisible+1)+'–'+(lastVisible+1))+' of '+mapPartnerRows.length;
 if(range.textContent!==label)range.textContent=label;
}
function renderMapPartners(id){
 const partners=P[id]&&integrationEnabled?filteredIntegrationPartners(id):[];
 const visible=partners.length>0;
 $('#integration-map-labels').hidden=!visible;
 mapPartnerPanel.hidden=!visible;
 if(!visible){
  mapPartnerKey='';mapPartnerRows=[];mapPartnerPanel.replaceChildren();updatePartnerEdges();return;
 }
 const key=id+'|'+integrationQuery+'|'+partners.map(p=>p.id).join(',');
 if(key!==mapPartnerKey){
  mapPartnerKey=key;
  mapPartnerPanel.innerHTML=partners.map(p=>'<button type="button" class="map-partner-card" data-partner-select="'+p.id+'" aria-label="'+esc(p.partner.trim())+' alliance partner" aria-pressed="false">'+partnerIcon(p)+'<span class="map-partner-text"><span class="node-title">'+esc(p.partner.trim())+'</span><span class="node-meta">Alliance partner</span></span></button>').join('');
  mapPartnerRows=[...mapPartnerPanel.children];mapPartnerPanel.scrollTop=0;
 }
 for(const row of mapPartnerRows)row.setAttribute('aria-pressed',String(row.dataset.partnerSelect===selectedPartner));
 updatePartnerEdges();
}
function revealMapPartner(id){
 const row=mapPartnerRows.find(row=>row.dataset.partnerSelect===id);
 if(!row)return;
 const panel=mapPartnerPanel,top=row.offsetTop,bottom=top+row.offsetHeight;
 if(top<panel.scrollTop+8)panel.scrollTop=Math.max(0,top-12);
 else if(bottom>panel.scrollTop+panel.clientHeight-8)panel.scrollTop=bottom-panel.clientHeight+12;
 updatePartnerEdges();
}
mapPartnerPanel.addEventListener('scroll',updatePartnerEdges,{passive:true});
new ResizeObserver(updatePartnerEdges).observe(mapPartnerPanel);
function categoryOf(id){return partnerById[id]?'partner':C[id]?id:P[id]?.category||'net'}
function renderGraph(id,initial=false){
 let geo=graphLayout(id),now=performance.now();
 selectedLayout=geo.layout; edges=geo.edges; animationStart=now;
 renderMapPartners(id);
 const anchor=activeNodes.get(id)||activeNodes.get(categoryOf(id))||{x:600,y:410};
 for(const [key,node] of activeNodes){
  node.from={x:node.x,y:node.y,opacity:node.opacity,scale:node.scale};
  if(!geo.layout[key]){
   node.target={x:anchor.x,y:anchor.y,opacity:0,scale:.65};node.exiting=true;node.el.tabIndex=-1;node.el.style.pointerEvents='none';
  }
 }
 for(const [key,target] of Object.entries(geo.layout)){
  let node=activeNodes.get(key);
  if(!node){
   const el=document.createElement('button');el.type='button';el.dataset.node=key;
   el.innerHTML=nodeMarkup(key,target.kind);el.style.setProperty('--c',palette[categoryOf(key)]);
   el.setAttribute('aria-label',key==='core'?'Full Security Fabric view':C[key]?C[key].name+' solution area':partnerById[key]?partnerById[key].partner+' alliance partner':P[key].name);
   el.addEventListener('click',ev=>{if(!dragSuppress){ev.stopPropagation();if(partnerById[key])choosePartner(key);else select(key)}});
   nodeParent.append(el);
   let source=activeNodes.get(categoryOf(key))||anchor;
   node={el,x:initial?target.x:source.x,y:initial?target.y:source.y,opacity:initial?1:0,scale:initial?1:.7};
   activeNodes.set(key,node);
  }
  node.from={x:node.x,y:node.y,opacity:node.opacity,scale:node.scale};node.target={x:target.x,y:target.y,opacity:1,scale:target.kind.includes('selected')?1.08:1};node.exiting=false;
  node.el.className='node '+target.kind+(P[key]&&P[key].name.length>14&&!P[key].name.includes(' ')?' long':'');
  node.el.tabIndex=0;node.el.style.pointerEvents='auto';node.el.setAttribute('aria-pressed',String(key===id||key===selectedPartner));node.el.style.zIndex=target.kind.includes('selected')||key==='core'?5:target.kind.includes('pillar')?4:target.kind.includes('partner')?4:3;
 }
}
function rgba(hex,alpha){const h=hex.replace('#','');return 'rgba('+parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)+','+alpha+')'}
function curvePoint(a,b,t,bend){
 const mx=(a.x+b.x)/2, my=(a.y+b.y)/2, dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
 const qx=mx-dy/len*bend,qy=my+dx/len*bend;
 return {x:(1-t)*(1-t)*a.x+2*(1-t)*t*qx+t*t*b.x,y:(1-t)*(1-t)*a.y+2*(1-t)*t*qy+t*t*b.y};
}
function draw(now){
 let t=reduced?1:Math.min(1,(now-animationStart)/620),k=1-Math.pow(1-t,3);
 for(const [id,n] of activeNodes){
  if(!n.target)continue;
  for(const key of ['x','y','opacity','scale'])n[key]=n.from[key]+(n.target[key]-n.from[key])*k;
  n.el.style.left=n.x+'px';n.el.style.top=n.y+'px';n.el.style.opacity=n.opacity;n.el.style.transform='translate(-50%,-50%) scale('+n.scale+')';
  if(t===1&&n.exiting){n.el.remove();activeNodes.delete(id)}
 }
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,1200,820);
 // Subtle concentric tracks bring out the web rather than imposing a rigid hierarchy.
 ctx.lineWidth=1;ctx.strokeStyle=theme==='light'?'#56718d35':'#758db31c';ctx.setLineDash([3,8]);
 for(let r of [1,1.7]){ctx.beginPath();ctx.ellipse($('#integration-map-labels').hidden?600:410,410,($('#integration-map-labels').hidden?230:160)*r,166*r,0,0,2*Math.PI);ctx.stroke()}
 ctx.setLineDash([]);
 const edgeOrder={ambient:0,branch:1,partnerSecondary:2,main:3,partner:4,partnerActive:5};
 const sorted=edges.concat(partnerEdges).sort((a,b)=>edgeOrder[a.kind]-edgeOrder[b.kind]);
 for(let i=0;i<sorted.length;i++){
  const ed=sorted[i],a=activeNodes.get(ed.a),b=activeNodes.get(ed.b)||partnerEdgeTargets.get(ed.b);if(!a||!b)continue;
  let opacity=Math.min(a.opacity,b.opacity);if(opacity<.025)continue;
  const c1=palette[categoryOf(ed.a)],c2=palette[categoryOf(ed.b)],ambient=ed.kind==='ambient',branch=ed.kind==='branch';
  const isPartner=ed.kind.startsWith('partner'),partnerActive=ed.kind==='partnerActive',partnerSecondary=ed.kind==='partnerSecondary';
  const bend=ambient?((i%2?1:-1)*22):branch?12:18;
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,mx=(a.x+b.x)/2-dy/len*bend,my=(a.y+b.y)/2+dx/len*bend;
  const gradient=ctx.createLinearGradient(a.x,a.y,b.x,b.y), strength=(isPartner?(partnerActive?.98:partnerSecondary?.40:.7):ambient?(focusId==='core'?.20:.30):branch?.55:.8)*opacity;
  gradient.addColorStop(0,rgba(isPartner?palette.partner:c1,strength));gradient.addColorStop(1,rgba(isPartner?palette.partner:c2,strength));
  ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(mx,my,b.x,b.y);
  ctx.strokeStyle=gradient;ctx.lineWidth=isPartner?(partnerActive?2.8:partnerSecondary?1.2:1.8):ambient?1:branch?1.45:2.1;
  ctx.setLineDash(isPartner?[6,5]:ambient?[4,6]:[]);
  ctx.shadowBlur=theme==='light'?0:ambient?0:branch?4:10;ctx.shadowColor=rgba(c2,.34);ctx.stroke();ctx.shadowBlur=0;ctx.setLineDash([]);
  if(!ambient&&!partnerSecondary&&!reduced&&opacity>.7&&t>.9){
   const phase=(now*(branch?.00018:.00014)+i*.19)%1;
   const pt=curvePoint(a,b,phase,bend);
   ctx.beginPath();ctx.arc(pt.x,pt.y,branch?2:2.8,0,Math.PI*2);
   ctx.fillStyle=rgba(c2,branch?.7:1);ctx.shadowColor=c2;ctx.shadowBlur=theme==='light'?0:12;ctx.fill();ctx.shadowBlur=0;
  }
 }
 requestAnimationFrame(draw);
}
function renderCamera(){world.style.transform='translate('+camera.x+'px,'+camera.y+'px) scale('+camera.s+')'}
function fitMap(forceAll=false){
 if(!stage.clientWidth)return;
 const w=stage.clientWidth,h=stage.clientHeight;
 cameraFit=Math.min((w-16)/1200,(h-38)/820);
 let s=forceAll?cameraFit:w<650?Math.max(cameraFit,.53):cameraFit;
 camera={s,x:(w-1200*s)/2,y:(h-820*s)/2-5};renderCamera();
}
function zoomBy(factor){
 const w=stage.clientWidth,h=stage.clientHeight,ns=Math.min(2.3,Math.max(cameraFit*.8,camera.s*factor));
 const ratio=ns/camera.s;camera.x=w/2-(w/2-camera.x)*ratio;camera.y=h/2-(h/2-camera.y)*ratio;camera.s=ns;renderCamera();
}
let dragSuppress=false;
stage.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('.node,.partner-map-panel,.stage-tools'))return;dragging={x:e.clientX,y:e.clientY,ox:camera.x,oy:camera.y,id:e.pointerId,moved:false};stage.setPointerCapture(e.pointerId);stage.classList.add('dragging')});
stage.addEventListener('pointermove',e=>{if(!dragging)return;let dx=e.clientX-dragging.x,dy=e.clientY-dragging.y;if(Math.hypot(dx,dy)>4){dragging.moved=true;camera.x=dragging.ox+dx;camera.y=dragging.oy+dy;renderCamera()}});
function endDrag(){if(!dragging)return;dragSuppress=dragging.moved;dragging=null;stage.classList.remove('dragging');setTimeout(()=>dragSuppress=false,80)}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
stage.addEventListener('wheel',e=>{if(!e.target.closest('.partner-map-panel')&&(e.ctrlKey||e.metaKey)){e.preventDefault();zoomBy(e.deltaY<0?1.12:1/1.12)}},{passive:false});
$('#zoom-in').onclick=()=>zoomBy(1.2);$('#zoom-out').onclick=()=>zoomBy(1/1.2);$('#fit').onclick=()=>fitMap(true);
new ResizeObserver(()=>{if(tab==='map')fitMap()}).observe(stage);
function pillLink(c){return '<button class="pillar-link" data-select="'+c.id+'" style="--c:'+palette[c.id]+'">'+mark(c.id)+'<span><strong>'+esc(c.name)+'</strong><small>'+c.products.length+' products</small></span><span class="chevron" aria-hidden="true">›</span></button>'}
function productLink(id,detail=''){const p=P[id];return '<button class="product-link" data-select="'+id+'" style="--c:'+palette[p.category]+'">'+icon(p)+'<span><b>'+esc(p.name)+'</b>'+ (detail?'<small>'+esc(detail)+'</small>':'')+'</span><span class="chevron" aria-hidden="true">›</span></button>'}
function renderInspector(id){
 let html='';
 if(id==='core'){
  html='<div class="panel-eyebrow"><span class="indicator"></span> Portfolio overview</div><h2>The Security Fabric</h2><p>A connected portfolio of Fortinet solutions. Select a pillar or product to reveal its place in the Fabric.</p><div class="panel-divider"></div><div class="section-heading">Solution areas <span>7 pillars</span></div><div class="pillar-list">'+CATEGORIES.map(pillLink).join('')+'</div>';
 }else if(C[id]){
  const c=C[id];html='<div class="panel-eyebrow" style="--c:'+palette[id]+'"><span class="indicator"></span> Solution area</div><div class="detail-head">'+mark(id)+'<h2>'+esc(c.name)+'</h2></div><p>'+esc(c.desc)+'.</p><div class="panel-divider"></div><div class="section-heading">Products <span>'+c.products.length+' in this area</span></div><div class="product-list">'+c.products.map(i=>productLink(i,P[i].desc)).join('')+'</div><p class="panel-note">Select any product to follow its relationships across the Fabric.</p>';
 }else{
  const p=P[id],c=C[p.category],all=relations(id),visible=visibleRelated(id);
  html='<div class="panel-eyebrow" style="--c:'+palette[c.id]+'"><span class="indicator"></span> '+esc(c.name)+'</div><div class="detail-head">'+icon(p)+'<h2>'+esc(p.name)+'</h2></div><p>'+esc(p.desc)+'.</p><div class="section-heading">Product resources</div><div class="link-grid">'+p.links.map((l,i)=>'<a class="resource-link '+(i===0?'primary':'')+'" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+'</a>').join('')+'</div>'+ (integrationEnabled&&productPartners(id).length?'<div id="product-partners"></div>':'') +'<div class="panel-divider"></div><div class="section-heading">Related products <span>'+all.length+' connections</span></div><div class="product-list">'+visible.map(r=>productLink(r.id,r.labels.join(' · '))).join('')+'</div>'+(all.length>visible.length?'<details class="more-connections"><summary>Show '+(all.length-visible.length)+' more connections</summary><div class="product-list">'+all.filter(r=>!visible.some(v=>v.id===r.id)).map(r=>productLink(r.id,r.labels.join(' · '))).join('')+'</div></details>':'')+'<div class="panel-divider"></div><button class="text-button" data-select="'+p.category+'">Browse all '+esc(c.name)+' products</button><p class="panel-note">Relationships illustrate complementary roles; check the product documentation for supported integrations.</p>';
 }
 inspector.innerHTML='<div class="inspector-inner">'+html+'</div>';inspector.scrollTop=0;
 if(P[id]&&integrationEnabled&&productPartners(id).length)renderProductPartners();
}
function validMapId(id){return id==='core'||!!C[id]||!!P[id]}
function viewName(id){return id==='core'?'Full Fabric':C[id]?.name||P[id]?.name||'Full Fabric'}
function previousMapView(){return mapTrail[mapTrail.length-1]||(P[focusId]?P[focusId].category:'core')}
function syncMapNavigation(){
 const back=$('#map-back'),home=$('#reset'),target=previousMapView();
 back.disabled=focusId==='core';
 back.title=back.disabled?'You are at the Full Fabric map':'Back to '+viewName(target);
 back.setAttribute('aria-label',back.disabled?'Back one step':'Back to '+viewName(target));
 home.classList.toggle('at-home',focusId==='core');
 home.setAttribute('aria-pressed',String(focusId==='core'));
 const crumb=$('#crumb-current');
 crumb.textContent=focusId==='core'?'All solution areas':viewName(focusId);crumb.title=crumb.textContent;
}
function fabricState(previousMap=null){return {fabric:true,tab,focus:focusId,trail:mapTrail.slice(),previousMap}}
function select(id,{updateHistory=true,initial=false,mode='navigate'}={}){
 if(!validMapId(id))id='core';
 const former=focusId, formerTab=tab;
 if(updateHistory&&mode==='navigate'&&former===id&&formerTab==='map')return;
 if(updateHistory){
  if(mode==='home'||id==='core')mapTrail=[];
  else if(mode==='back'){if(mapTrail[mapTrail.length-1]===id)mapTrail.pop()}
  else if(former!==id)mapTrail.push(former);
 }
 if(former!==id){integrationQuery='';sidePartnerScroll=0;selectedPartner=null;$('#integration-search').value=''}
 focusId=id;switchTab('map',false);syncMapNavigation();syncIntegrationToolbar();
 renderGraph(id,initial);renderInspector(id);fitMap();
 if(updateHistory){
  const hash=id==='core'?'#map':'#'+id;
  const prev=mode==='navigate'&&formerTab==='map'&&former!==id&&id!=='core'?former:null;
  const state=fabricState(prev);
  if(mode==='back'||location.hash===hash)history.replaceState(state,'',hash);
  else history.pushState(state,'',hash);
  // Keep the controls in sight when the viewer navigates from a scrolled directory or inspector.
  const heading=$('.map-heading');
  if(heading.getBoundingClientRect().bottom<0)heading.scrollIntoView({block:'start',behavior:'instant'});
 }
}
function goBack(){
 if(focusId==='core')return;
 const target=previousMapView();
 // Browser history is safe only when we created an immediately preceding map entry.
 if(history.state?.fabric&&history.state.previousMap===target&&mapTrail[mapTrail.length-1]===target){
  history.back();
 }else select(target,{mode:'back'});
}
$('#map-back').onclick=goBack;
$('#reset').onclick=()=>select('core',{mode:'home'});
function switchTab(next,update=true){
 tab=next;
 const searchZone=$('.search-zone'),searchSlot=next==='map'?$('#map-search-slot'):$('.intro');
 if(searchZone.parentElement!==searchSlot)searchSlot.appendChild(searchZone);
 for(let el of document.querySelectorAll('.tab')){el.classList.toggle('active',el.dataset.tab===next);el.setAttribute('aria-current',el.dataset.tab===next?'page':'false')}
 for(let name of ['map','directory','partners','resources'])$('#'+name+'-view').hidden=name!==next;
 if(next==='map')requestAnimationFrame(()=>fitMap());
 if(next==='partners')renderAllianceDirectory();
 if(update){let hash=next==='map'?(focusId==='core'?'#map':'#'+focusId):'#'+next;if(location.hash!==hash)history.pushState(fabricState(),'',hash)}
}
document.addEventListener('click',e=>{
 const partner=e.target.closest('[data-partner-select]');if(partner){choosePartner(partner.dataset.partnerSelect);return}
 const clear=e.target.closest('[data-partner-clear]');if(clear){selectedPartner=null;refreshIntegration();return}
 const sel=e.target.closest('[data-select]');if(sel){select(sel.dataset.select);closeSearch(true);return}
 const tb=e.target.closest('[data-tab]');if(tb){closeSearch();switchTab(tb.dataset.tab);return}
 if(!e.target.closest('.search-zone'))closeSearch();
});
function renderDirectory(filter='all'){
 $('#directory-list').innerHTML=CATEGORIES.filter(c=>filter==='all'||filter===c.id).map(c=>'<section class="directory-section" style="--c:'+palette[c.id]+'"><h3>'+mark(c.id)+esc(c.name)+' <span class="category-count">'+c.products.length+' products</span></h3><div class="directory-grid">'+c.products.map(id=>{let p=P[id];return '<article class="directory-card"><button class="dir-product" data-select="'+id+'">'+icon(p)+'<b>'+esc(p.name)+'</b></button><p>'+esc(p.desc)+'</p><div class="dir-links"><button data-select="'+id+'">View in Fabric</button>'+p.links.map(l=>'<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+'</a>').join('')+'</div></article>'}).join('')+'</div></section>').join('');
}
$('#directory-filter').insertAdjacentHTML('beforeend',CATEGORIES.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join(''));$('#directory-filter').onchange=e=>renderDirectory(e.target.value);renderDirectory();
$('#resource-list').innerHTML=RESOURCES.map(r=>'<a class="resource-card" href="'+esc(r.url)+'" target="_blank" rel="noopener"><b>'+esc(r.name)+'</b><p>'+esc(r.desc)+'</p><span class="resource-open">Open resource</span></a>').join('');
const search=$('#search'),results=$('#search-results'),searchTrigger=$('#search-trigger');
const normalizeSearch=value=>String(value).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const compactSearch=value=>normalizeSearch(value).replace(/ /g,'');
const searchIndex=PRODUCTS.map(p=>({p,name:normalizeSearch(p.name),compactName:compactSearch(p.name),text:normalizeSearch(p.name+' '+p.desc+' '+categoryName(p.category))}));
let activeSearch=-1,searchMatches=[];
function setSearchExpanded(expanded){
 results.hidden=!expanded;
 search.setAttribute('aria-expanded',String(expanded));
 searchTrigger.setAttribute('aria-expanded',String(expanded));
 if(!expanded){activeSearch=-1;search.removeAttribute('aria-activedescendant')}
}
function closeSearch(clear=false){
 setSearchExpanded(false);
 if(clear)search.value='';
}
function fitSearchResults(){
 if(results.hidden)return;
 const bounds=search.getBoundingClientRect();
 const available=window.innerHeight-bounds.bottom-20;
 results.style.maxHeight=Math.max(105,Math.min(440,available))+'px';
}
function searchProducts(){
 const q=normalizeSearch(search.value), compact=compactSearch(q), terms=q.split(' ').filter(Boolean);
 const rank=entry=>entry.compactName===compact?0:entry.compactName.startsWith(compact)?1:entry.compactName.includes(compact)?2:3;
 searchMatches=searchIndex.filter(entry=>!q||entry.compactName.includes(compact)||terms.every(term=>entry.text.includes(term)))
  .sort((a,b)=>(q?rank(a)-rank(b):0)||a.p.name.localeCompare(b.p.name)).map(entry=>entry.p);
 activeSearch=-1;search.removeAttribute('aria-activedescendant');
 const count=searchMatches.length;
 results.innerHTML='<div class="search-count" role="presentation">'+count+' '+(count===1?'product':'products')+(q?' found':'')+'</div>'+
  (count?searchMatches.map((p,i)=>'<button type="button" class="search-result" id="search-option-'+i+'" role="option" aria-selected="false" tabindex="-1" data-select="'+p.id+'">'+icon(p)+'<span><strong>'+esc(p.name)+'</strong><small>'+esc(categoryName(p.category))+'</small></span></button>').join(''):'<div class="empty" role="presentation">No products found. Try a different term.</div>');
 setSearchExpanded(true);results.scrollTop=0;fitSearchResults();
}
function openSearch(showAll=false){
 if(showAll)search.value='';
 const box=search.getBoundingClientRect();
 if(box.top<0||box.bottom>window.innerHeight)search.scrollIntoView({block:'center',behavior:'instant'});
 search.focus({preventScroll:true});
 searchProducts();
}
function chooseSearchProduct(id){
 if(!id)return;
 select(id);closeSearch(true);search.blur();
}
function moveSearchSelection(direction){
 if(results.hidden)searchProducts();
 if(!searchMatches.length)return;
 activeSearch=activeSearch<0?(direction>0?0:searchMatches.length-1):(activeSearch+direction+searchMatches.length)%searchMatches.length;
 const buttons=results.querySelectorAll('.search-result');
 buttons.forEach((button,i)=>{button.classList.toggle('keyboard-selected',i===activeSearch);button.setAttribute('aria-selected',String(i===activeSearch))});
 const button=buttons[activeSearch];search.setAttribute('aria-activedescendant',button.id);
 const box=results.getBoundingClientRect(),item=button.getBoundingClientRect(),header=results.querySelector('.search-count').getBoundingClientRect();
 if(item.bottom>box.bottom)results.scrollTop+=item.bottom-box.bottom+5;
 else if(item.top<header.bottom)results.scrollTop-=header.bottom-item.top+5;
}
search.oninput=searchProducts;
search.onfocus=searchProducts;
search.addEventListener('click',()=>{if(results.hidden)searchProducts()});
searchTrigger.addEventListener('click',e=>{e.preventDefault();openSearch(true)});
$('.search-icon').addEventListener('click',()=>openSearch(false));
$('.search-zone').addEventListener('focusout',e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))closeSearch()});
window.addEventListener('resize',fitSearchResults);
window.addEventListener('scroll',fitSearchResults,{passive:true});
search.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSearch();search.blur()}
 else if(e.key==='Enter'){if(!results.hidden&&searchMatches.length){e.preventDefault();chooseSearchProduct(searchMatches[activeSearch<0?0:activeSearch]?.id)}}
 else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();moveSearchSelection(e.key==='ArrowDown'?1:-1)}
});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();openSearch(true)}
 if(e.key==='Escape'&&!e.defaultPrevented){if(!results.hidden){e.preventDefault();closeSearch();search.blur()}else if(tab==='map'&&focusId!=='core')goBack()}
});

function syncIntegrationToolbar(){
 const toolbar=$('#integration-toolbar'),all=productPartners(),matches=filteredIntegrationPartners(),count=all.length;
 const hasIntegrations=!!P[focusId]&&count>0;
 toolbar.hidden=!hasIntegrations;
 $('.map-view').classList.toggle('product-focus',hasIntegrations);
 $('#integration-toggle').setAttribute('aria-checked',String(integrationEnabled));
 $('#integration-total').textContent=count===1?'1 listed partner':count+' listed partners';
 $('#integration-controls').hidden=!hasIntegrations||!integrationEnabled;
 $('#integration-search').disabled=!count;
 $('#integration-range').textContent=matches.length?matches.length+' results':'0 results';
}
function renderProductPartners(){
 const container=$('#product-partners');if(!container)return;
 const all=productPartners(),matching=filteredIntegrationPartners(),partner=partnerById[selectedPartner];
 const section='<div class="panel-divider"></div><div class="section-heading partner-section-heading">Third-party integrations <span>'+all.length+' listed</span></div>';
 if(!all.length){
  container.innerHTML=section+'<p class="panel-note">No product-specific integrations are listed for this product in the supplied partner catalog. This does not mean integrations are unavailable.</p><button class="text-button partner-directory-button" data-tab="partners" type="button">Browse all alliance partners</button>';
  return;
 }
 if(partner&&matching.includes(partner)){
  const current=partner.fortinet_products.filter(entry=>exactProductIds[entry.name]===focusId).map(entry=>entry.name).join(', ');
  container.innerHTML=section+'<button class="back-to-partners" data-partner-clear type="button">‹ Back to partner list</button><div class="partner-detail-head">'+partnerIcon(partner)+'<h3>'+esc(partner.partner.trim())+'</h3></div><div class="partner-status">Listed integration: '+esc(current)+'</div><p>'+esc(partner.description||'No description provided.')+'</p>'+partnerFunctions(partner)+'<h4>Fortinet product integrations</h4>'+partnerProducts(partner)+'<h4>Partner resources</h4>'+partnerResources(partner)+'<p class="panel-note">Resources are from the supplied partner listing and may cover other products as well.</p>';
 }else{
  container.innerHTML=section+(matching.length?'<div class="partner-list partner-list-scroll" role="region" aria-label="All matching integrations" tabindex="0">'+matching.map(p=>'<button class="partner-list-item" type="button" data-partner-select="'+p.id+'">'+partnerIcon(p)+'<span><b>'+esc(p.partner.trim())+'</b><small>'+esc(p.functionalities.join(' · ')||'Alliance partner')+'</small></span><span class="chevron" aria-hidden="true">›</span></button>').join('')+'</div>':'<p class="panel-note">No partners match the current filter.</p>')+'<p class="panel-note">Select a partner on the map or in the list to see its integrations and resources.</p><button class="text-button partner-directory-button" data-tab="partners" type="button">Browse all '+alliancePartners.length+' alliance partners</button>';
  const list=container.querySelector('.partner-list-scroll');
  if(list){list.scrollTop=sidePartnerScroll;list.addEventListener('scroll',()=>{sidePartnerScroll=list.scrollTop},{passive:true})}
 }
}
function refreshIntegration({redraw=true}={}){
 syncIntegrationToolbar();renderProductPartners();if(redraw)renderGraph(focusId);
}
function choosePartner(id){
 if(!integrationEnabled||!productPartners().some(p=>p.id===id))return;
 selectedPartner=id;refreshIntegration();revealMapPartner(id);
 if($('#product-partners')){
  const section=$('#product-partners');
  if(section.getBoundingClientRect().top<inspector.getBoundingClientRect().top||section.getBoundingClientRect().top>window.innerHeight-160) section.scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
 }
}
$('#integration-toggle').addEventListener('click',()=>{
 integrationEnabled=!integrationEnabled;
 if(!integrationEnabled){selectedPartner=null;integrationQuery='';sidePartnerScroll=0;$('#integration-search').value=''}
 syncIntegrationToolbar();renderInspector(focusId);renderGraph(focusId);fitMap();
});
$('#integration-search').addEventListener('input',e=>{integrationQuery=e.target.value;sidePartnerScroll=0;selectedPartner=null;refreshIntegration()});
// Full directory retains every partner, including entries for products not present in this map.
let alliancePage=0;
const ALLIANCE_PAGE_SIZE=24;
$('#alliance-product').insertAdjacentHTML('beforeend',Object.keys(ALLIANCE_DATA.index_by_fortinet_product).sort((a,b)=>a.localeCompare(b)).map(name=>'<option value="'+esc(name)+'">'+esc(name)+'</option>').join(''));
$('#alliance-function').insertAdjacentHTML('beforeend',Object.keys(ALLIANCE_DATA.index_by_functionality).sort((a,b)=>a.localeCompare(b)).map(name=>'<option value="'+esc(name)+'">'+esc(name)+'</option>').join(''));
function renderAllianceDirectory(){
 const query=$('#alliance-search').value,product=$('#alliance-product').value,func=$('#alliance-function').value;
 const matches=alliancePartners.filter(p=>partnerMatches(p,query)&&(!product||(product==='__none'?p.fortinet_products.length===0:p.fortinet_products.some(t=>t.name===product)))&&(!func||p.functionalities.includes(func)));
 const maxPage=Math.max(0,Math.ceil(matches.length/ALLIANCE_PAGE_SIZE)-1);alliancePage=Math.min(alliancePage,maxPage);
 const offset=alliancePage*ALLIANCE_PAGE_SIZE,visible=matches.slice(offset,offset+ALLIANCE_PAGE_SIZE);
 $('#alliance-count').textContent=matches.length+' '+(matches.length===1?'partner':'partners')+' · '+alliancePartners.length+' in catalog';
 $('#alliance-range').textContent=matches.length?(offset+1)+'–'+(offset+visible.length)+' of '+matches.length:'0 results';
 $('#alliance-prev').disabled=alliancePage===0;$('#alliance-next').disabled=alliancePage>=maxPage;
 $('#alliance-list').innerHTML=visible.length?visible.map(p=>'<article class="alliance-card"><div class="alliance-card-heading">'+partnerIcon(p)+'<h3>'+esc(p.partner.trim())+'</h3></div>'+partnerFunctions(p)+'<p>'+esc(p.description||'No description provided.')+'</p><div class="alliance-card-products"><h4>Product integrations</h4>'+partnerProducts(p)+'</div><details class="alliance-resources"><summary>Resources'+(p.resources.length?' · '+p.resources.length:'')+'</summary>'+partnerResources(p)+'</details></article>').join(''):'<p class="alliance-empty">No partners match these filters.</p>';
}
for(const id of ['#alliance-search','#alliance-product','#alliance-function'])$(id).addEventListener(id==='#alliance-search'?'input':'change',()=>{alliancePage=0;renderAllianceDirectory()});
$('#alliance-prev').addEventListener('click',()=>{alliancePage=Math.max(0,alliancePage-1);renderAllianceDirectory()});
$('#alliance-next').addEventListener('click',()=>{alliancePage++;renderAllianceDirectory()});
function hashNavigation(initial=false){
 const id=decodeURIComponent(location.hash.slice(1));
 const saved=history.state?.fabric?history.state:null;
 mapTrail=Array.isArray(saved?.trail)?saved.trail.filter(validMapId):[];
 if(id==='directory'||id==='partners'||id==='resources'){
  const restore=validMapId(saved?.focus)?saved.focus:'core';
  if(initial||restore!==focusId)select(restore,{updateHistory:false,initial});
  switchTab(id,false);
 }else{
  select(id==='map'||!id?'core':id,{updateHistory:false,initial});
 }
 if(initial&&!saved)history.replaceState(fabricState(),'',location.href);
}
window.addEventListener('popstate',()=>hashNavigation());hashNavigation(true);requestAnimationFrame(draw);

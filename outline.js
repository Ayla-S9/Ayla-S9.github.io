const say=(en,zh)=>lang==="zh"?zh:en;
function directory(){
 const workHere=home||page==="projects";
 const jump=id=>workHere?"#"+id:route("",lang,"#"+id);
 const item=(href,name)=>'<a href="'+href+'">'+name+'</a>';
 const group=(href,label,items)=>'<div class="branch">'+item(href,label)+'<div>'+items.map(x=>item(...x)).join("")+'</div></div>';
 const names=[say("Danone · Cash flow","达能 · 现金流"),say("SQL · Order audit","SQL · 订单审计"),say("M&A screening","并购标的筛选"),say("QualiTaTi · Sales","QualiTaTi · 销售"),say("Supplier quality","供应商质量")];
 const tree=item(anchor("home"),say("Overview","首页概览"))+
 group(jump("projects"),title,[[page==="lab"?"#lab":route("lab"),"Business Lab"],...names.map((s,i)=>[jump("case"+i),s])])+
 group(anchor("about"),about,[[anchor("experience"),experience],[jump("automation"),ai],[anchor("recognition"),awards],[home||page==="cv"?"#recommendation":anchor("recommendation"),say("Recommendation","推荐信")]])+
 item(page==="cv"?"#cv":route("cv"),contact);
 return `<header><div class="wrap bar"><button type="button" id="toggle" aria-controls="menu" aria-expanded="false" aria-label="${say('Contents','目录')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3"/><path d="M9 3v18M5 8h1M5 12h1"/></svg><span>${say("Contents","目录")}</span></button><a class="logo" href="${route()}"><img src="${prefix}mark.svg" width="30" height="30" alt="">Ayla Shao</a><div class="langs">${langs.map((l,i)=>`<a lang="${l}" data-lang="${l}" href="${route(home?"":page,l)}" aria-current="${lang===l}">${["EN","中"][i]}</a>`).join("")}</div></div></header>
 <nav id="menu" aria-label="${say('Contents','目录')}" hidden>${tree}</nav>`;
}
function directoryEvents(){
 const toggle=document.querySelector("#toggle"),nav=document.querySelector("#menu");
 let keepFrame,finish;
 function set(open,save=false){
  cancelAnimationFrame(keepFrame);clearTimeout(finish);
  if(save && window.scrollY>15){
   const parts=[...document.querySelectorAll("main section, main article, main details, main h2, main .detail p, main .board, main .bridge, footer")];
   const jumpTarget=document.getElementById(location.hash.slice(1));
   const anchored=jumpTarget && jumpTarget.getBoundingClientRect().top>=60 && jumpTarget.getBoundingClientRect().top<innerHeight*0.75;
   const first=anchored?jumpTarget:parts.filter(el=>el.getClientRects().length&&el.getBoundingClientRect().bottom>70)
    .sort((a,b)=>Math.abs(a.getBoundingClientRect().top-105)-Math.abs(b.getBoundingClientRect().top-105))[0];
   if(first){
    const y=anchored?100:first.getBoundingClientRect().top,until=performance.now()+280;
    function hold(){
     const delta=first.getBoundingClientRect().top-y;
     if(Math.abs(delta)>0.5)window.scrollBy({top:delta,behavior:"instant"});
     if(performance.now()<until)keepFrame=requestAnimationFrame(hold);
    }
    keepFrame=requestAnimationFrame(hold);
    finish=setTimeout(()=>{if(anchored)first.scrollIntoView({block:"start",behavior:"instant"});else hold()},460);
   }
  }
  document.body.classList.toggle("docked",open);
  nav.inert=!open;
  nav.setAttribute("aria-hidden",String(!open));
  toggle.setAttribute("aria-expanded",String(open));
  toggle.title=open?say("Collapse contents","收起目录"):say("Expand contents","展开目录");
  if(save)try{localStorage.setItem("ayla-outline",open?"open":"closed")}catch{}
 }
 let preference;
 try{preference=localStorage.getItem("ayla-outline")}catch{}
 set(preference?preference==="open":innerWidth>=1210);
 nav.hidden=false;
 toggle.onclick=()=>set(nav.inert,true);
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!nav.inert&&!document.querySelector("dialog[open]")){
   set(false,true);toggle.focus();
  }
 });
 for(const type of ["wheel","touchstart","pointerdown","keydown"])window.addEventListener(type,()=>{cancelAnimationFrame(keepFrame);clearTimeout(finish)},{passive:true});
 const anchors=[...nav.querySelectorAll('a[href^="#"]')].map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(x=>x[1]);
 let last=null;
 function mark(){
   const visible=anchors.filter(([,el])=>el.getClientRects().length&&el.getBoundingClientRect().top<=135&&(!el.matches("details")||el.open));
   visible.sort((a,b)=>a[1].getBoundingClientRect().top-b[1].getBoundingClientRect().top);
   const target=(visible.at(-1)||anchors[0])?.[0];
   if(last!==target){last?.removeAttribute("aria-current");target?.setAttribute("aria-current","location");last=target}
 }
 window.addEventListener("scroll",mark,{passive:true});document.addEventListener("toggle",mark,true);mark();
}
function highlight(){
 return `<article id="spot"><div class="spothead"><span>BUSINESS LAB</span><span>${say("Simulation · 2027","模拟数据 · 2027")}</span></div>
 <h2>${say("When is the profit gap widest?","哪几个月的利润缺口最大？")}</h2>
 <p>${say("I compared monthly operating profit with budget. The gap is widest in November and December.","我把每月营业利润预测与预算逐月对比，发现 11 月和 12 月的缺口最大。")}</p>
 <div class="chartkey"><span>${say("Forecast","营业利润预测")}</span><span>${say("Gap to budget","预算缺口")}</span></div><div id="months"></div><div class="readout" aria-live="polite"></div>
 <div class="spotlinks"><button type="button" data-see="forecast.xlsx">${say("Inspect Excel formulas","查看 Excel 公式")} ↗</button><a href="${route("lab")}">${say("Try the model","调整模型假设")} →</a></div></article>`;
}
function chart(){
 const target=document.querySelector("#months");if(!target)return;
 const data=forecastSeries;
 const months=lang==="zh"?data.map((_,i)=>i+1+"月"):"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
 const label=i=>months[i]+" · "+say("Profit","利润")+" €"+data[i][0].toFixed(3)+"M · "+say("Budget","预算")+" €"+data[i][1].toFixed(3)+"M";
 function pick(i){
  [...target.children].forEach((el,k)=>el.setAttribute("aria-pressed",String(i===k)));
  document.querySelector(".readout").textContent=label(i)+" · −€"+Math.round((data[i][1]-data[i][0])*1000)+"k";
 }
 data.forEach(([n,b],i)=>{
  const el=document.createElement("button");el.type="button";el.setAttribute("aria-label",label(i));
  el.innerHTML='<span style="height:'+b*43+'%"><i style="height:'+n/b*100+'%"></i></span>'+months[i].replace("月","");
  el.onfocus=el.onpointerenter=el.onclick=()=>pick(i);target.append(el);
 });pick(10);
}
function linkFile(f,label){
 if(f.startsWith("Ayla-Shao-"))return `<a class="link" href="${file(f)}" download>${label} ↓</a>`;
 return `<span class="filepair"><button class="link" data-see="${f}">${say("Preview","预览")} ${label} ↗</button><a aria-label="${say("Download","下载")} ${f}" href="${file(f)}" download>${say("Download","下载")} ↓</a></span>`;
}
const make=(tag,txt)=>{const el=document.createElement(tag);if(txt!=null)el.textContent=txt;return el};
function sheet(data){
 const panel=make("div"),fx=make("div"),table=make("table"),scroll=make("div");
 fx.className="formula";scroll.className="dataframe";scroll.tabIndex=0;
 const columns="BCDEFGHIJKLMNP".split("");
 const head=table.createTHead().insertRow();for(const x of ["",...columns])head.append(make("th",x));
 const body=table.createTBody();let chosen;
 for(let r=7;r<=40;r++){
  if([14,25,35].includes(r))continue;
  const row=body.insertRow();row.append(make("th",r));
  if([7,15,26,36,37].includes(r))row.className="band";
  for(const col of columns){
   const key=col+r,[raw,formula]=data[key]||[null,null],cell=row.insertCell();
   if(col==="B"&&[15,26,36].includes(r)){cell.colSpan=columns.length;cell.textContent=raw;break}
   if(raw===null&&!formula)continue;
   let value=raw??"";
   if(r===7&&typeof raw==="string"&&raw.includes("T00:"))value=raw.slice(0,7);
   if(typeof raw==="number"){
    const pct=[10,13,16,17,18,19,20,21,22,23].includes(r)||(r>=38&&col==="E");
    value=pct?+(raw*100).toFixed(3)+"%":raw.toLocaleString("en-US",{maximumFractionDigits:5});
   }
   if(!formula&&typeof raw!=="number"){cell.textContent=value;continue}
   const b=make("button",value||"—");b.title=key+"  "+(formula?"="+formula:value);
   if(!formula)b.className="constant";
   b.onclick=()=>{chosen?.removeAttribute("aria-pressed");chosen=b;b.setAttribute("aria-pressed","true");fx.textContent=key+"   ƒx   "+(formula?"="+formula:raw)};
   cell.append(b);if(key==="C12")b.click();
  }
 }
 const note=make("p",say("Read-only · €M. Select a cell to inspect the formula or input. Scroll right for the full year.","只读 · 百万欧元。点击单元格查看公式或输入值，向右滑动查看全年。"));
 scroll.append(table);panel.append(note,fx,scroll);return panel;
}
function grid(rows){
 const wrap=make("div"),table=make("table");wrap.className="dataframe";wrap.tabIndex=0;
 const header=table.createTHead().insertRow();rows[0].forEach(x=>header.append(make("th",x)));
 const body=table.createTBody();rows.slice(1).forEach(values=>{
  const tr=body.insertRow();values.forEach(x=>tr.insertCell().textContent=x);
 });
 wrap.append(table);return wrap;
}
function setupReader(){
 const modal=make("dialog");modal.id="reader";modal.setAttribute("aria-labelledby","readTitle");
 modal.innerHTML=`<div class="readbar"><strong id="readTitle"></strong><a class="link" download>${say("Download","下载")} ↓</a><button type="button" aria-label="${say("Close","关闭")}" autofocus>×</button></div><div class="tabs"></div><div class="readerBody"></div>`;
 document.body.append(modal);
 const title=modal.querySelector("strong"),download=modal.querySelector("a"),tabs=modal.querySelector(".tabs"),body=modal.querySelector(".readerBody");
 let generation=0,url;
 modal.querySelector("button").onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
 modal.onclose=()=>{generation++;if(url)URL.revokeObjectURL(url);url=null;body.replaceChildren()};
 async function open(f,rows){
  const revision=++generation;
  title.textContent=f;tabs.replaceChildren();body.textContent=say("Loading…","加载中…");
  if(rows)url=URL.createObjectURL(new Blob([rows.map(x=>x.join(",")).join("\r\n")],{type:"text/csv"}));
  download.href=url||file(f);download.download=f;
  modal.showModal();
  try{
   if(f==="Danone-FY2025.pdf"){
    const img=make("img");img.alt=say("Danone cash flow research report","达能现金流研究报告");img.src=prefix+"exhibits/danone.jpg";
    const original=make("a",say("Open original PDF ↗","打开原始 PDF ↗"));original.href=file(f);original.target="_blank";original.rel="noopener";original.className="link";
    body.replaceChildren(original,img);return;
   }
   const data=rows?{[f]:rows}:await fetch(prefix+"exhibits/"+f+".json").then(r=>r.json());
   if(generation!==revision)return;
   for(const [name,content] of Object.entries(data)){
    const tab=make("button",name);
    tab.onclick=()=>{
     for(const other of tabs.children)other.setAttribute("aria-pressed",String(other===tab));
     body.replaceChildren(name==="Forecast"?sheet(content):Array.isArray(content)?grid(content):make("pre",content));
     body.scrollTop=0;
    };tabs.append(tab);
   }
   tabs.firstChild.click();
  }catch{if(generation===revision)body.textContent=say("Preview unavailable. Open the original using Download.","预览暂时不可用，可下载原文件查看。")}
 }
 document.addEventListener("click",e=>{
  const b=e.target.closest("[data-see]");if(b)open(b.dataset.see);
 });
 const button=document.querySelector("#export");
 if(button){
  const b=make("button",say("Preview current CSV ↗","预览当前预测 CSV ↗"));b.className="link";b.onclick=()=>open("Business-Lab.csv",getForecastRows());button.before(b);
 }
}

const forecastSeries=[[1.344,1.4],[1.344,1.4],[1.536,1.6],[1.536,1.6],[1.536,1.6],[1.536,1.6],[1.728,1.8],[1.536,1.6],[1.536,1.6],[1.728,1.8],[1.92,2],[1.92,2]];
let getForecastRows;

"use strict";
const root="https://rdhrayzbutamiluajotm.supabase.co", key="sb_publishable_pY6oYHVjFflcfDfbkPIKDA_z7gQg64V", $=id=>document.getElementById(id);
let token="",lang="en",live={},versions=[],selected=null,blob="",activating=false,busy=false;
const original=l=> "../files/Ayla-Shao-"+l.toUpperCase()+".pdf";
const online=l=>root+"/functions/v1/cv?lang="+l;
function message(s){$("msg").textContent=s;if(s)$("msg").scrollIntoView({block:"nearest"})}
function lock(){
 token="";versions=[];live={};selected=null;$("rows").replaceChildren();$("current").textContent="";
 $("viewer").close();$("upload").reset();$("login").hidden=false;$("desk").hidden=$("exit").hidden=true;
}
async function run(fn){
 if(busy)return;busy=true;message("");
 document.querySelectorAll("button").forEach(b=>b.disabled=true);
 try{await fn()}catch(e){if($("viewer").open)$("viewer").close();message(e instanceof TypeError?"网络连接失败，请稍后重试。":e.message)}
 finally{busy=false;document.querySelectorAll("button").forEach(b=>b.disabled=false)}
}
async function api(path,method="GET",body){
 const headers={apikey:key,"Content-Type":"application/json"};
 if(token)headers.Authorization="Bearer "+token;
 if(method==="PATCH"||path.startsWith("/rest/")&&method==="POST")headers.Prefer="return=representation";
 const res=await fetch(root+path,{method,headers,cache:"no-store",body:body?JSON.stringify(body):undefined});
 if(!res.ok){
 if(path.includes("activate"))throw Error("激活未完成。请检查邮箱、激活码和密码。如果已经设置密码，请直接登录。");
 if(path.includes("token"))throw Error("邮箱或密码不正确，或操作过于频繁。");
 if(res.status===401){lock();throw Error("登录已过期，请重新登录。")}
 throw Error("操作未完成，请刷新后查看当前版本。");
 }
 const s=await res.text();return s?JSON.parse(s):null;
}
function mode(on){
 activating=on;$("codebox").hidden=!on;$("code").required=on;
 $("passlabel").firstElementChild.textContent=on?"设置密码（至少 12 个字符）":"密码";
 $("pass").autocomplete=on?"new-password":"current-password";$("pass").minLength=on?12:1;
 $("enter").textContent=on?"激活并登录":"登录";$("mode").textContent=on?"已有密码，返回登录":"首次使用，设置密码";
}
mode(location.hash==="#activate");
$("mode").onclick=()=>mode(!activating);
$("signin").onsubmit=e=>{e.preventDefault();run(async()=>{
 const email=$("email").value.trim().toLowerCase(),password=$("pass").value;
 if(activating){
 if(new TextEncoder().encode(password).length>72)throw Error("密码过长，请缩短到 72 字节以内。");
 const r=await fetch(root+"/functions/v1/cv/activate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password,code:$("code").value.trim().toLowerCase()})});
 if(!r.ok)throw Error("激活失败。请检查学校邮箱和激活码，已激活的账号请直接登录。");
 $("code").value="";mode(false);history.replaceState(null,"",location.pathname);
 }
 token="";const session=await api("/auth/v1/token?grant_type=password","POST",{email,password});
 token=session.access_token;$("pass").value="";
 await refresh();$("login").hidden=true;$("desk").hidden=$("exit").hidden=false;
})};
$("exit").onclick=()=>run(async()=>{try{await api("/auth/v1/logout?scope=local","POST")}finally{lock()}});
window.addEventListener("pagehide",lock);
async function refresh(){
 const [a,b]=await Promise.all([api("/rest/v1/cv_versions?select=id,lang,label,created_at&order=created_at.desc"),api("/rest/v1/cv_live?select=lang,version_id")]);
 if(b.length!==2){lock();throw Error("无管理权限或登录已失效。")}
 versions=a; live=Object.fromEntries(b.map(v=>[v.lang,v.version_id]));render();
}
function render(){
 for(const l of ["en","zh"])$(l).setAttribute("aria-pressed",String(l===lang));
 $("rows").replaceChildren();$("online").href=online(lang);
 for(const v of versions.filter(v=>v.lang===lang)){
 const active=v.id===live[lang];if(active)$("current").textContent=v.label;
 const row=document.createElement("div"),name=document.createElement("div"),sub=document.createElement("small"),button=document.createElement("button");
 row.className="row";name.textContent=v.label;
 sub.textContent=(active?"已发布":"未发布")+" · "+new Date(v.created_at).toLocaleString("zh-CN",{dateStyle:"medium",timeStyle:"short"});
 button.textContent=active?"预览":"预览并发布";button.onclick=()=>run(()=>preview(v));
 name.append(sub);row.append(name,button);$("rows").append(row);
 }
}
for(const l of ["en","zh"])$(l).onclick=()=>{lang=l;$("upload").reset();message("");render()};
$("pdf").onchange=()=>{$("label").value=($("pdf").files[0]?.name||"").replace(/\.pdf$/i,"").slice(0,100)};
$("upload").onsubmit=e=>{e.preventDefault();run(async()=>{
 const f=$("pdf").files[0],label=$("label").value.trim();
 if(!label||!f||f.size>5242880||!f.name.toLowerCase().endsWith(".pdf")||!(await f.slice(0,5).text()).startsWith("%PDF-")||!(await f.slice(-2048).text()).includes("%%EOF"))throw Error("请填写名称并选择 5 MB 以内的完整 PDF。");
 const pdf=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(",")[1]);reader.onerror=()=>no(Error("文件读取失败"));reader.readAsDataURL(f)});
 await api("/rest/v1/cv_versions?select=id","POST",{lang,label,pdf});$("upload").reset();await refresh();message("已保存为私密草稿。选择「预览并发布」后才能更新网站。");
})};
async function preview(v){
 const [record]=await api("/rest/v1/cv_versions?select=pdf&id=eq."+v.id);
 if(record.pdf){const data=Uint8Array.from(atob(record.pdf),c=>c.charCodeAt(0));blob=URL.createObjectURL(new Blob([data],{type:"application/pdf"}))}
 selected=v;$("title").textContent=(lang==="en"?"英文 · ":"中文 · ")+v.label;
 if(!blob){const res=await fetch(original(lang));if(!res.ok)throw Error("原版暂时无法预览");blob=URL.createObjectURL(await res.blob())}
 document.querySelector("iframe").src=blob;
 $("publish").hidden=$("warning").hidden=v.id===live[lang];$("viewer").showModal();
}
$("close").onclick=()=>$("viewer").close();
$("viewer").onclose=()=>{document.querySelector("iframe").removeAttribute("src");if(blob)URL.revokeObjectURL(blob);blob="";selected=null};
$("publish").onclick=()=>run(async()=>{
 const id=selected.id,old=live[lang];
 const result=await api("/rest/v1/cv_live?lang=eq."+lang+"&version_id=eq."+old,"PATCH",{version_id:id});
 $("viewer").close();await refresh();
 if(!result.length||live[lang]!==id)throw Error("其他窗口已更新此版本，请重新确认。");
 message("已发布。首页和简历页将提供此版本，另一种语言不变。");
});
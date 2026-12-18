const NAV=[["dashboard","Dashboard","▦"],["campaigns","Campaigns","📣"],["audiences","Audiences","👥"],["creatives","Creatives","🖼"],["reports","Reports","📊"],["billing","Billing","💳"],["tools","Tools","🛠"],["settings","Settings","⚙"],["support","Support","💬"]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
if(page){const nav=NAV.map(n=>`<a href="${n[0]}.html" class="${page==n[0]?'on':''}"><span>${n[2]}</span>${n[1]}</a>`).join("");
document.body.insertAdjacentHTML("afterbegin",`<aside class="side" id="side"><div class="brand"><div class="mark"></div>Reach<b>ora</b></div>${nav}<a href="index.html">⏻ Log out</a></aside>
<header class="top"><button class="burger" onclick="$('#side').classList.toggle('open')">☰</button>
<select style="max-width:230px;margin:0" aria-label="Ad account"><option>Ad Account • Reachora Demo (act_10293)</option><option>Ad Account • Client Store (act_88121)</option></select><span class="sp"></span>
<span title="Notifications" style="font-size:20px;position:relative">🔔<sup style="background:var(--bad);color:#fff;border-radius:9px;padding:0 5px;font-size:11px">3</sup></span>
<a href="settings.html" class="hide-m">👤 Profile</a></header>`);
$("main").addEventListener("click",()=>$('#side').classList.remove('open'));
const BN=[["dashboard","▦","Home"],["campaigns","📣","Campaigns"],["audiences","👥","Audiences"],["reports","📊","Reports"]];
document.head.insertAdjacentHTML("beforeend",`<style>.bn{display:none}@media(max-width:820px){.bn{display:flex;position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:1px solid var(--line);z-index:25;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}.bn a,.bn button{flex:1;display:flex;flex-direction:column;align-items:center;font:600 11px system-ui;color:var(--mut);background:none;border:0;gap:2px;cursor:pointer}.bn a.on{color:var(--pri)}.bn span{font-size:20px}main{padding-bottom:84px}}</style>`);
document.body.insertAdjacentHTML("beforeend",`<nav class="bn">${BN.map(n=>`<a href="${n[0]}.html" class="${page==n[0]?'on':''}"><span>${n[1]}</span>${n[2]}</a>`).join("")}<button onclick="$('#side').classList.toggle('open')"><span>☰</span>More</button></nav>`);}
function chart(id,series,colors){const c=document.getElementById(id);if(!c)return;const w=c.width=c.clientWidth*2,h=c.height=440,x=c.getContext("2d");x.font="22px sans-serif";
const max=Math.max(...series.flat())*1.1;x.strokeStyle="#e4e9f4";for(let i=0;i<5;i++){let y=20+i*(h-50)/4;x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
series.forEach((s,k)=>{x.strokeStyle=colors[k];x.lineWidth=5;x.beginPath();s.forEach((v,i)=>{const px=i*(w/(s.length-1)),py=h-30-(v/max)*(h-60);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()})}
function tabs(el){$$("a",el).forEach(a=>a.onclick=()=>{$$("a",el).forEach(b=>b.classList.remove("on"));a.classList.add("on");$$("[data-tab]").forEach(p=>p.hidden=p.dataset.tab!=a.dataset.t)})}
$$(".tabs[data-js]").forEach(tabs);
$$("[data-all]").forEach(a=>a.onchange=()=>$$("."+a.dataset.all).forEach(c=>c.checked=a.checked));
function toast(m){alert(m)}

(()=>{
const D=["Bhopal","Indore","Gwalior","Jabalpur","Rewa"];
const C=[
{n:"Old water pipe keeps leaking",d:"Water",k:["leak","pipeline","पाइप","लीक"],a:"Replace the old pipe in the worst area and close the complaint only after a field photo.",h:4},
{n:"Water supply timing is unreliable",d:"Water",k:["no water","supply","tanker","पानी नहीं","सप्लाई"],a:"Publish a fixed supply timetable and a duty roster for valve operators.",h:1},
{n:"Transformer is overloaded",d:"Electricity",k:["transformer","voltage","ट्रांसफार्मर","बिजली गुल"],a:"Increase transformer capacity and add a load monitor.",h:0},
{n:"Roads break again after weak repair",d:"Roads",k:["pothole","गड्ढा","सड़क","road"],a:"Hold contractor payment until a 6-month quality check is passed.",h:2},
{n:"Ration shop closed or gives less",d:"Food and PDS",k:["ration","राशन","dealer","दुकान"],a:"Do surprise weight checks on shops with repeat complaints.",h:3},
{n:"Medicines run out at health centres",d:"Health",k:["medicine","दवा","doctor","डॉक्टर"],a:"Reorder medicines automatically when stock is low.",h:1}
];
const EX=["Our area’s transformer trips every evening and voltage is very low. Call 9876543210","हमारे मोहल्ले में 3 दिन से पानी नहीं आ रहा, सप्लाई बंद है","Big pothole on the main road. It was repaired last month and broke again","राशन दुकान आज भी बंद है, और पिछली बार कम राशन मिला"];
const COL=["#1f4fd8","#ff7a00","#138808","#d12f2f","#7c3aed","#0891b2"];
const $=id=>document.getElementById(id);
let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const rows=[];
for(let i=0;i<140;i++){const c=C[Math.floor(r()*6)];const d=r()<.55?D[c.h]:D[Math.floor(r()*5)];
 rows.push({c,d,w:1+Math.floor(r()*8),ward:1+Math.floor(r()*3),rep:false})}
rows.sort((a,b)=>a.w-b.w);const seen={};
rows.forEach(x=>{const k=x.c.n+x.d+x.ward;if(seen[k])x.rep=true;seen[k]=1});
const T=rows.length,RP=rows.filter(x=>x.rep).length,U=T-RP;
const cl=C.map((c,i)=>({c,i,rp:rows.filter(x=>x.c===c&&x.rep).length})).sort((a,b)=>b.rp-a.rp);
const dl=D.map(d=>({d,rp:rows.filter(x=>x.d===d&&x.rep).length})).sort((a,b)=>b.rp-a.rp);
const bars=(arr,lab,val,col)=>{const mx=arr[0].rp;return arr.map((x,i)=>`<div class="cb"><span>${lab(x)}</span><b>${x.rp}</b><div class="bar"><i data-w="${100*x.rp/mx}" style="background:${col(x,i)}"></i></div></div>`).join("")};
$("hs").innerHTML=[[T,"complaints received"],[RP,"were repeats"],[U,"unique problems"],[3,"priority fixes"]].map(([v,l])=>`<div class="card"><b class="cu" data-n="${v}">0</b><span>${l}</span></div>`).join("");
const F=[["Complaints received",T,"#1f4fd8"],["Repeats of earlier complaints",RP,"#d12f2f"],["Unique problems after filtering",U,"#ff7a00"],["Root causes found",6,"#138808"],["Priority fixes for officers",3,"#7c3aed"]];
$("fn").innerHTML=F.map(([l,v,c])=>`<div class="fr"><div class="lb"><span>${l}</span><b class="cu" data-n="${v}">0</b></div><div class="bar"><i data-w="${100*v/T}" style="background:${c}"></i></div></div>`).join("");
$("cc").innerHTML=bars(cl,x=>x.c.n,0,(x)=>COL[x.i]);
$("dc").innerHTML=bars(dl,x=>x.d,0,(x,i)=>COL[i]);
const wk=[1,2,3,4,5,6,7,8].map(k=>rows.filter(x=>x.w===k).length),mx=Math.max(...wk);
$("tr").innerHTML=`<svg viewBox="0 0 520 150" width="100%" style="min-width:340px" role="img" aria-label="Complaints per week"><polyline points="${wk.map((v,i)=>`${30+i*60},${115-v/mx*90}`).join(" ")}" fill="none" stroke="#1f4fd8" stroke-width="3"/>${wk.map((v,i)=>`<circle cx="${30+i*60}" cy="${115-v/mx*90}" r="5" fill="#ff7a00"/><text x="${30+i*60}" y="${103-v/mx*90}" text-anchor="middle" font-size="12" fill="currentColor">${v}</text><text x="${30+i*60}" y="140" text-anchor="middle" font-size="12" fill="currentColor" opacity=".7">Wk ${i+1}</text>`).join("")}</svg>`;
$("fx").innerHTML=cl.slice(0,3).map((x,i)=>`<div class="card"><div class="n">${i+1}</div><h3>${x.c.n}</h3><span class="tag">${x.c.d} · ${x.rp} repeat complaints</span><div class="ex"><b>Fix:</b> ${x.c.a}</div></div>`).join("");
$("exs").innerHTML=EX.map((t,i)=>`<button class="exb" data-i="${i}">${t.replace(/\d{10}/,"")}</button>`).join("");
const mask=t=>t.replace(/\b\d{4}\s?\d{4}\s?\d{4}\b/g,"[ID hidden]").replace(/\b[6-9]\d{9}\b/g,"[phone hidden]");
function local(red){const lo=red.toLowerCase();
 const b=C.map(c=>({c,h:c.k.filter(k=>lo.includes(k.toLowerCase()))})).sort((a,b)=>b.h.length-a.h.length)[0];
 if(!b.h.length)return null;const m=rows.filter(x=>x.c===b.c);
 return{d:b.c.d,n:b.c.n,a:b.c.a,why:"Words found: "+b.h.join(", "),sim:`${m.length} similar complaints on record, ${m.filter(x=>x.rep).length} of them repeats.`,src:"Built-in engine"}}
async function run(){
 const t=$("inp").value.trim();if(!t){$("res").innerHTML='<div class="res">Please tap an example or type a complaint first.</div>';return}
 const red=mask(t);let o=null;
 try{const ac=new AbortController();setTimeout(()=>ac.abort(),6000);
  const rs=await fetch("/api/analyse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:red}),signal:ac.signal});
  const j=await rs.json();
  if(j&&!j.fallback&&j.root_cause)o={d:j.department,n:j.root_cause,a:j.preventive_action,why:j.summary_english+(j.summary_hindi?" | "+j.summary_hindi:""),sim:"Seriousness: "+j.severity,src:"Gemini AI"}}catch(e){}
 if(!o)o=local(red);
 $("res").innerHTML=o?`<div class="res"><div class="r"><small>Step 2 · Private data hidden</small>${red}</div><div class="r"><small>Department</small>${o.d}</div><div class="r"><small>The real cause</small><b>${o.n}</b></div><div class="r"><small>Step 3 · How to fix it once</small>${o.a}</div><div class="r"><small>History</small>${o.sim}</div><div class="r"><small>How we know</small>${o.why}<br>Analysed by: ${o.src}</div></div>`
 :'<div class="res">We could not match this to a known cause, so an officer will review it.</div>'}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-i]");if(!b)return;$("inp").value=EX[b.dataset.i];run()});
$("go").onclick=run;
const cu=el=>{const n=+el.dataset.n,t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1000);el.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const show=el=>{el.classList.add("in");el.querySelectorAll(".cu").forEach(cu);el.querySelectorAll("i[data-w]").forEach(i=>i.style.width=i.dataset.w+"%")};
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".rv").forEach(x=>io.observe(x))}
else document.querySelectorAll(".rv").forEach(show);
})();
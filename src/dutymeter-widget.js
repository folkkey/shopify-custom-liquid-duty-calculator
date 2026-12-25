/*! DutyMeter Widget v1.1.0 | MIT | https://dutymeter.com/ */
(W=>{"use strict";
const V="1.1.0",U="https://dutymeter.com/?utm_source=shopify_widget",M=Math,D=typeof document=="object"?document:0,CS=D?D.currentScript:0,
FX={EUR:[1,"\u20ac"],USD:[1.0707,"$"],GBP:[.8374,"\u00a3"],JPY:[173.05,"\u00a5"],CAD:[1.5431,"CA$"],AUD:[1.6517,"A$"]},
EV={},ER={DE:.07,FR:.055,NL:.09,IT:.1,ES:.1,FI:.135,RO:.11,PL:.05,IE:0,LU:.03},C={};
"EU21,AT20,BE21,BG20,HR25,CY19,CZ21,DK25,EE24,FI25.5,FR20,DE19,GR24,HU27,IE23,IT22,LV21,LT21,LU17,MT18,NL21,PL23,PT23,RO21,SK23,SI22,ES21,SE25".split(",").map(r=>EV[r.slice(0,2)]=+r.slice(2)/100);
"apparel_knit|Knit Apparel|16.5,12,12,10.9,18,5,1,0;apparel_woven|Woven Apparel|16.5,12,12,9.1,17,5,0,0;leather_bags|Leather Bags|9,3,2,14,10,5,1,0;leather_footwear|Leather Shoes|8.5,8,8,30,18,5,1,0;sneakers_textile|Sneakers|20,16.9,16,8,18,5,1,0;cosmetics_skincare|Cosmetics|0,0,0,0,6.5,5,0,0;consumer_electronics|Electronics|0,0,0,0,0,0,0,0;watches_jewelry|Watches/Jewelry|11,4,4,3.7,8.5,5,0,0;home_kitchen|Home/Kitchen|3.4,3.2,2,3.9,6.5,5,0,0;supplements|Supplements|6.4,12.8,12,12,9.5,4,0,1".split(";").map(r=>{const[k,l,v]=r.split("|"),m=v.split(",");C[k]=[l,m[0]/100,m[1]/100,m[2]/100,m[3]/100,m[4]/100,m[5]/100,+m[6],+m[7]];});
const DS="US:US|DE:DE(EU)|FR:FR(EU)|NL:NL(EU)|ES:ES(EU)|IT:IT(EU)|GB:UK|JP:JP|CA:CA|AU:AU".split("|").map(x=>x.split(":")),
R=(n,c)=>c=="JPY"?M.round(n):M.round((n+1e-9)*100)/100,
F=(n,c)=>{const s=FX[c]?FX[c][1]:c+" ",v=R(n,c);return c=="JPY"?s+M.round(v).toLocaleString("en-US"):s+v.toFixed(2);},
E=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m])),
K=r=>(r*100).toFixed(1)+"%",L=(x,a)=>String(x||a).toUpperCase().slice(0,2),Z=x=>M.max(0,+x||0);

function calc(o={}){
  const og=L(o.origin,"CN");let d=L(o.dest,"US");if(d=="UK")d="GB";
  const c0=String(o.currency||"USD").toUpperCase(),cur=FX[c0]?c0:"USD",
  ck=C[o.category]?o.category:"apparel_knit",ct=C[ck],
  pr=Z(o.price),sh=Z(o.shipping),post=/post/i.test(o.channel||""),
  hl=M.max(1,parseInt(o.hsLines||1,10)||1),ew=String(o.euWarehouse)=="true",comm=/comm/i.test(o.jpMode||"");
  let st=o.usSurtax!==undefined&&o.usSurtax!==""?Z(o.usSurtax):.2;if(st>1)st/=100;
  const dc={US:"USD",GB:"GBP",JP:"JPY",CA:"CAD",AU:"AUD"}[d]||"EUR",
  k=cur==dc?1:FX[dc][0]/FX[cur][0],g=pr*k,s=sh*k,cif=g+s;
  let du=0,fe=0,tx=0,fl="Fee",tl="Tax",nt="";
  if(d=="US"){
    fl="CBP MPF (FY27)";tl="US VAT";
    if(og=="US")nt="US domestic ($0).";
    else{
      const sr=og=="CN"||og=="HK"?st:0,rt=((og=="MX"||og=="CA")&&!sr?0:ct[1])+sr;du=g*rt;
      fe=g>2500?M.max(34.58,M.min(670.86,g*.003464)):post?7.61:2.77;
      nt=`US Sec321: ${K(rt)}+FY27 ${g>2500?"Formal MPF ($34.58-$670.86)":post?"$7.61 postal":"$2.77 informal MPF"}.`;
    }
  }else if(EV[d]){
    const vr=ct[8]?ER[d]??.09:EV[d];fl="EU UHF (proposed)";tl=`EU VAT(${d} ${(vr*100).toFixed(vr*100%1?1:0)}%)`;
    if(EV[og]&&og!="EU"){tx=cif*vr;nt="Intra-EU VAT.";}
    else if(g<=150){du=3*hl;fe=ew?.5:2;tx=(cif+du+fe)*vr;nt=`EU<=150: enacted 3/HS(${hl})+proposed ${fe.toFixed(2)} UHF.`;}
    else{du=cif*ct[2];tx=(cif+du)*vr;nt=`EU>150: ${K(ct[2])} TARIC+VAT.`;}
  }else if(d=="GB"){
    const uv=ct[8]?0:.2;tl=`UK VAT(${uv*100}%)`;
    du=g<=135?0:cif*ct[3];tx=(cif+du)*uv;
    nt=g<=135?"UK<=135 GBP: 0 duty+20% VAT.":`UK>135 GBP: ${K(ct[3])} UKGT+20% VAT.`;
  }else if(d=="JP"){
    const jr=ct[8]?.08:.1,cv=comm?cif:g*.6,ex=ct[7]==1,flr=M.floor;tl=`JP JCT(${jr*100}%)`;
    if(cv<=1e4&&!ex)nt=comm?"JP<=10k: exempt.":"JP 60% (<=16,666 JPY): exempt.";
    else{
      du=flr(flr(cv/1e3)*1e3*ct[4]/100)*100;tx=flr(flr((cv+du)/1e3)*1e3*jr/100)*100;
      nt=ex&&cv<=1e4?"JP 60% excluded (HS 61/4202/6403/6404).":`JP ${comm?"CIF":"60%"}: ${K(ct[4])}+${jr*100}% JCT.`;
    }
  }else if(d=="CA"){
    const cu=(og=="US"||og=="MX")&&!post,gr=ct[8]?0:.05;tl="CA GST(5%)";
    du=g<=(cu?150:20)?0:g*ct[5];tx=g<=(cu?40:20)?0:(g+du)*gr;
    nt=cu?"CA CUSMA: CA$150/40.":"CA CIRO CA$20+5% GST.";
  }else if(d=="AU"){
    tl="AU GST(10%)";du=g<=1e3?0:g*ct[6];tx=(cif+du)*.1;
    nt=g<=1e3?"AU<=A$1k: 0 duty+10% GST.":`AU>A$1k: ${K(ct[6])}+10% GST.`;
  }
  du=R(du,dc);fe=R(fe,dc);tx=R(tx,dc);const tot=R(du+fe+tx,dc);
  return{origin:og,dest:d,category:ck,currency:dc,goods:R(g,dc),shipping:R(s,dc),duty:du,fee:fe,tax:tx,totalTaxes:tot,landed:R(cif+tot,dc),feeLabel:fl,taxLabel:tl,note:nt};
}

function mount(el,ov){
  if(!el||el.__dm)return el;el.__dm=1;
  const ds=el.dataset||{},g={origin:"CN",dest:"US",category:"apparel_knit",price:68,shipping:8,currency:"USD",channel:"courier",hsLines:1,euWarehouse:false,jpMode:"personal",usSurtax:.2,theme:"light",title:"Duty Estimator"};
  for(const k in g){const v=ds[k]??(el.getAttribute&&el.getAttribute(k.replace(/[A-Z]/g,m=>"-"+m.toLowerCase())));if(v!=null&&v!=="")g[k]=typeof g[k]=="number"?+v:typeof g[k]=="boolean"?v=="true":v;}
  if(ov)Object.assign(g,ov);
  const sh=el.shadowRoot||(el.attachShadow?el.attachShadow({mode:"open"}):el),
  O=(a,s)=>a.map(([k,v])=>`<option value=${k}${k==s?" selected":""}>${v}</option>`).join(""),
  vs=g.theme=="dark"?"--b:#0f172a;--t:#f1f5f9;--m:#94a3b8;--d:#334155;--i:#1e293b;--a:#5eead4":"--b:#fff;--t:#0f172a;--m:#475569;--d:#e2e8f0;--i:#f8fafc;--a:#0f766e";
  sh.innerHTML=`<style>:host{display:block;font:13px/1.4 system-ui,sans-serif;${vs};color:var(--t);--l:1px solid var(--d)}.c{border:var(--l);border-radius:9px;padding:9px;background:var(--b)}.h,.w,.f{display:flex;justify-content:space-between;gap:6px}.h,.t{font-weight:700}.h{margin-bottom:6px}.b{font:600 11px/1 inherit;padding:2px 6px;border-radius:99px;border:1px solid var(--a);color:var(--a)}.g{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px}label{display:block;font-size:11px;color:var(--m)}select,input{width:100%;box-sizing:border-box;padding:5px;border-radius:6px;border:var(--l);background:var(--i);color:inherit;font:inherit}.r,.f{border-top:var(--l);padding-top:5px}.w{margin:2px 0}.t{border-top:1px dashed var(--d);padding-top:4px;margin-top:4px}.n,.f{font-size:11px;color:var(--m);margin:5px 0 0}.f a{color:var(--a);font-weight:600}</style><div class=c><div class=h><span>${E(g.title)}</span><span class=b>2026-27</span></div><div class=g><div><label>Dest</label><select data-k=dest>${O(DS,g.dest.toUpperCase())}</select></div><div><label>Category</label><select data-k=category>${O(Object.keys(C).map(k=>[k,C[k][0]]),g.category)}</select></div><div><label>Price(${E(g.currency)})</label><input data-k=price type=number min=0 value="${E(g.price)}"/></div><div><label>Ship(${E(g.currency)})</label><input data-k=shipping type=number min=0 value="${E(g.shipping)}"/></div></div><div class=r data-out></div><div class=f><span>Est. 2026-27</span><a href="${U}" target=_blank rel=noopener>Powered by DutyMeter</a></div></div>`;
  const out=sh.querySelector&&sh.querySelector("[data-out]"),
  w=(a,b,t)=>`<div class="w${t?" t":""}"><span>${a}</span><span>${b}</span></div>`,
  draw=()=>{const q=calc(g);if(out)out.innerHTML=w("Duty",F(q.duty,q.currency))+(q.fee>0?w(E(q.feeLabel),F(q.fee,q.currency)):"")+w(E(q.taxLabel),F(q.tax,q.currency))+w(`Landed (${q.currency})`,F(q.landed,q.currency),1)+`<p class=n>${E(q.note)}</p>`;};
  sh.querySelectorAll&&sh.querySelectorAll("[data-k]").forEach(n=>n.addEventListener(n.tagName=="SELECT"?"change":"input",()=>{const k=n.getAttribute("data-k");g[k]=n.type=="number"?Z(n.value):n.value;draw();}));
  draw();return el;
}

function mountAll(doc){
  const d=doc||D;if(!d)return 0;let n=0;
  (d.querySelectorAll?d.querySelectorAll("[data-dutymeter-widget],#dutymeter-widget,dutymeter-widget"):[]).forEach(e=>{mount(e);n++;});
  const cs=CS||d.currentScript;
  if(cs&&!cs.__dm&&(!n||cs.getAttribute("data-auto")=="true"||cs.hasAttribute("data-price"))){
    cs.__dm=1;const h=d.createElement("div");
    for(const a of cs.attributes||[])if(a.name.startsWith("data-"))h.setAttribute(a.name,a.value);
    cs.parentNode&&cs.parentNode.insertBefore(h,cs);mount(h);n++;
  }
  return n;
}

const api={version:V,calc,mount,mountAll,attributionUrl:U};
typeof module=="object"&&module.exports&&(module.exports=api);
if(W)W.DutyMeterWidget=api;
if(D)(D.readyState=="loading"?D.addEventListener("DOMContentLoaded",()=>mountAll(D)):mountAll(D));
})(typeof window!="undefined"?window:globalThis);

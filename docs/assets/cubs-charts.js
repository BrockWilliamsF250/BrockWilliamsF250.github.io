(function(){
const NS="http://www.w3.org/2000/svg";
const IL_DAYS=[406, 253, 623, 878, 941, 1000, 426, 526, 683, 450, 691, 453, 380, 943, 558, 456, 351, 413, 683, 912, 597, 577, 440, 871, 582, 567, 770, 779, 713, 927, 995, 496, 662, 524, 898, 1147, 843, 1466, 1216, 512, 953, 741, 809, 757, 611, 935, 661, 1094, 416, 674, 800, 743, 762, 852, 595, 606, 813, 881, 884, 790, 664, 932, 796, 536, 425, 930, 625, 636, 710, 435, 874, 618, 463, 1030, 973, 499, 509, 757, 454, 645, 427, 801, 536, 539, 999, 865, 515, 436, 963, 497, 643, 1110, 272, 705, 561, 517, 406, 964, 784, 756, 761, 724, 761, 895, 632, 682, 578, 1013, 574, 970, 973, 1302, 453, 624, 621, 486, 324, 741, 728, 632, 1136, 807, 681, 701, 499, 1199, 606, 299, 464, 904, 522, 80, 1226, 746, 795, 405, 1044, 620, 742, 990, 553, 647, 533, 518, 799, 746, 612, 393, 1154, 224, 581, 783, 881, 961, 334, 441, 1098, 396, 619, 655, 728, 490, 1152, 831, 303, 726, 896, 715, 1002, 588, 825, 939, 1384, 719, 849, 806, 590, 543, 533, 839, 821, 428, 705, 885, 557, 836, 1194, 929, 630, 200, 644, 691, 715, 708, 609, 1178, 846, 540, 759, 1099], IL_ACTUAL=1444;
const BUDGET=[[90,16.29],[100,16.85],[110,17.28],[120,17.97],[130,18.65],[140,19.23],[150,19.58]];
const RECORDS=[["No injuries",106,107],["Median season",104,103],["Worst of 200",97,96]];

function el(tag,attrs,parent,text){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e;}
function tipper(box){let t=box.querySelector(".tip");if(!t){t=document.createElement("div");t.className="tip";box.appendChild(t);}
  return{show(html,x,y){t.innerHTML=html;t.style.opacity=1;const bw=box.clientWidth,tw=t.offsetWidth;let l=x-tw/2;l=Math.max(4,Math.min(bw-tw-4,l));t.style.left=l+"px";t.style.top=(y-t.offsetHeight-10)+"px";},hide(){t.style.opacity=0;}};}
function svgFor(box,h){box.querySelectorAll("svg").forEach(n=>n.remove());const w=box.clientWidth-32;const s=el("svg",{viewBox:`0 0 ${w} ${h}`,height:h});box.appendChild(s);return[s,w];}
function legend(box,items){if(box.querySelector(".legend"))return;const d=document.createElement("div");d.className="legend";d.innerHTML=items.map(([c,t])=>`<span><i style="background:var(${c})"></i>${t}</span>`).join("");box.prepend(d);}

function il(){
  const box=document.getElementById("viz-il");if(!box)return;
  const [s,w]=svgFor(box,280);const m={l:34,r:8,t:28,b:36},H=280;
  const bw=50,nb=30,counts=new Array(nb).fill(0);IL_DAYS.forEach(v=>counts[Math.min(nb-1,Math.floor(v/bw))]++);
  const ymax=Math.ceil(Math.max(...counts)/5)*5;
  const X=v=>m.l+(v/(nb*bw))*(w-m.l-m.r),Y=c=>H-m.b-(c/ymax)*(H-m.t-m.b);
  for(let g=0;g<=ymax;g+=5){el("line",{class:"grid",x1:m.l,x2:w-m.r,y1:Y(g),y2:Y(g)},s);el("text",{x:m.l-6,y:Y(g)+4,"text-anchor":"end"},s,g);}
  for(let v=0;v<=1500;v+=(w<480?500:250))el("text",{x:X(v),y:H-m.b+18,"text-anchor":"middle"},s,v.toLocaleString());
  el("text",{x:(m.l+w-m.r)/2,y:H-4,"text-anchor":"middle"},s,"Total IL days in a simulated season");
  el("text",{x:m.l,y:12},s,"Seasons");
  const tp=tipper(box),gap=2;
  counts.forEach((c,i)=>{const x0=X(i*bw)+gap/2,x1=X((i+1)*bw)-gap/2,bwid=Math.max(1,x1-x0);
    if(c>0){const y=Y(c),h=H-m.b-y,r=Math.min(3,bwid/2,h);
      el("path",{d:`M${x0},${H-m.b}V${y+r}Q${x0},${y} ${x0+r},${y}H${x1-r}Q${x1},${y} ${x1},${y+r}V${H-m.b}Z`,fill:"var(--s1)"},s);}
    const hit=el("rect",{class:"hit",x:x0-gap/2,y:m.t,width:bwid+gap,height:H-m.t-m.b},s);
    hit.addEventListener("mouseenter",()=>tp.show(`<b>${(i*bw).toLocaleString()}–${((i+1)*bw-1).toLocaleString()} days</b><br>${c} of 200 seasons`,X((i+.5)*bw)+16,Y(c)+16));
    hit.addEventListener("mouseleave",tp.hide);});
  el("line",{class:"axis",x1:m.l,x2:w-m.r,y1:H-m.b,y2:H-m.b},s);
  const med=703;el("line",{class:"ref",x1:X(med),x2:X(med),y1:m.t-6,y2:H-m.b,style:"stroke:var(--muted)"},s);
  el("text",{x:X(med)-6,y:m.t-8,"text-anchor":"end"},s,"Typical: 703");
  const xa=X(IL_ACTUAL);el("line",{class:"ref",x1:xa,x2:xa,y1:m.t-6,y2:H-m.b},s);
  el("text",{class:"lbl",x:xa-6,y:m.t-8,"text-anchor":"end"},s,"2026 actual: 1,444");
}

function budget(){
  const box=document.getElementById("viz-budget");if(!box)return;
  const [s,w]=svgFor(box,280);const m={l:40,r:16,t:24,b:40},H=280;
  const X=b=>m.l+(b-90)/60*(w-m.l-m.r),Y=v=>H-m.b-(v-16)/4*(H-m.t-m.b);
  for(let g=16;g<=20;g+=1){el("line",{class:"grid",x1:m.l,x2:w-m.r,y1:Y(g),y2:Y(g)},s);el("text",{x:m.l-8,y:Y(g)+4,"text-anchor":"end"},s,g);}
  BUDGET.forEach(([b])=>{if(w>=420||b%20==10)el("text",{x:X(b),y:H-m.b+18,"text-anchor":"middle"},s,"$"+b+"M");});
  el("text",{x:(m.l+w-m.r)/2,y:H-4,"text-anchor":"middle"},s,"Pitching budget");
  el("text",{x:m.l-8,y:12},s,"Expected WAR");
  el("polyline",{points:BUDGET.map(([b,v])=>X(b)+","+Y(v)).join(" "),fill:"none",stroke:"var(--s1)","stroke-width":2,"stroke-linejoin":"round"},s);
  const tp=tipper(box);
  BUDGET.forEach(([b,v],i)=>{el("circle",{cx:X(b),cy:Y(v),r:4,fill:"var(--s1)",stroke:"var(--surface)","stroke-width":2},s);
    const hit=el("circle",{class:"hit",cx:X(b),cy:Y(v),r:14},s);
    const gain=i?` (+${(v-BUDGET[i-1][1]).toFixed(2)})`:"";
    hit.addEventListener("mouseenter",()=>tp.show(`<b>$${b}M budget</b><br>${v.toFixed(2)} expected WAR${gain}`,X(b)+16,Y(v)+16));
    hit.addEventListener("mouseleave",tp.hide);});
  el("text",{class:"lbl",x:X(90)+8,y:Y(16.29)+4},s,"16.29");
  el("text",{class:"lbl",x:X(150)-8,y:Y(19.58)-10,"text-anchor":"end"},s,"19.58");
  const bx=X(127.06),by=Y(18.41);
  el("circle",{cx:bx,cy:by,r:6,fill:"var(--s2)",stroke:"var(--surface)","stroke-width":2},s);
  el("text",{class:"lbl",x:bx-10,y:by-10,"text-anchor":"end"},s,"Our plan: $127M, 18.41");
  const hit=el("circle",{class:"hit",cx:bx,cy:by,r:14},s);
  hit.addEventListener("mouseenter",()=>tp.show("<b>Our plan</b><br>$127.06M budget, 18.41 expected WAR",bx+16,by+16));hit.addEventListener("mouseleave",tp.hide);
}

function records(){
  const box=document.getElementById("viz-records");if(!box)return;
  legend(box,[["--s1","Injury-aware roster"],["--s2","Everyone-healthy roster"]]);
  const narrow=box.clientWidth<480,H=250;const [s,w]=svgFor(box,H);
  const m={l:narrow?92:116,r:20,t:30,b:38},lo=85,hi=110;
  const X=v=>m.l+(v-lo)/(hi-lo)*(w-m.l-m.r),rowH=(H-m.t-m.b)/RECORDS.length;
  for(let g=lo;g<=hi;g+=5){el("line",{class:"grid",x1:X(g),x2:X(g),y1:m.t,y2:H-m.b},s);el("text",{x:X(g),y:H-m.b+18,"text-anchor":"middle"},s,g);}
  el("text",{x:(m.l+w-m.r)/2,y:H-4,"text-anchor":"middle"},s,"Wins in a 162-game season");
  const xa=X(89);el("line",{class:"ref",x1:xa,x2:xa,y1:m.t-14,y2:H-m.b},s);
  el("text",{class:"lbl",x:xa+6,y:m.t-6},s,"2026 actual: 89–73");
  const tp=tipper(box);
  RECORDS.forEach(([name,a,h],i)=>{const yy=m.t+rowH*(i+.5),y=yy;
    el("text",{x:m.l-12,y:y+4,"text-anchor":"end",class:"lbl"},s,name);
    if(!narrow)el("line",{x1:X(Math.min(a,h)),x2:X(Math.max(a,h)),y1:y,y2:y,stroke:"var(--rule)","stroke-width":4,"stroke-linecap":"round"},s);
    [[a,"--s1","Injury-aware",-1],[h,"--s2","Everyone-healthy",1]].forEach(([v,c,lab,dir])=>{
      const up=(v===Math.max(a,h));const y=narrow?yy+dir*6:yy;
      el("circle",{cx:X(v),cy:y,r:narrow?5:7,fill:`var(${c})`,stroke:"var(--surface)","stroke-width":2},s);
      el("text",{x:X(v)+(up?12:-12),y:y+4,"text-anchor":up?"start":"end",style:"font-size:11.5px"},s,`${v}–${162-v}`);
      const hit=el("circle",{class:"hit",cx:X(v),cy:y,r:14},s);
      hit.addEventListener("mouseenter",()=>tp.show(`<b>${lab} roster</b><br>${name}: ${v}–${162-v}`,X(v)+16,y+16));
      hit.addEventListener("mouseleave",tp.hide);});
  });
}

function draw(){il();budget();records();}
draw();let t;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(draw,120);});
if(document.fonts)document.fonts.ready.then(draw);
})();

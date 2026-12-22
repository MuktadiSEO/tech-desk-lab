const C=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=x=>1-Math.pow(1-C(x),3.4),io=x=>{x=C(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},sp=x=>{x=C(x);return x>=1?1:1-Math.exp(-6.5*x)*Math.cos(9.5*x)};
const scs=[],V=id=>document.getElementById(id);const sc=(st,html)=>{const d=document.createElement('div');d.className='sc';d.style.cssText=st;d.innerHTML=html;document.body.append(d);scs.push(d)};
const A=(t,fx='up',d=.6)=>`data-t="${t}" data-fx="${fx}" data-d="${d}"`;const wrap=(l,t,w)=>`left:${l}px;top:${t}px;width:${w}px`;
let els;const init=()=>els=[...document.querySelectorAll('[data-fx]')].map(e=>({e,t:+e.dataset.t,fx:e.dataset.fx,d:+e.dataset.d||.6}));
function run(t){els.forEach(o=>{const x=(t-o.t)/o.d,e=o.e,k=eo(x);if(x<=0){if(o.fx=='line')e.style.transform='scaleX(0)';else if(o.fx=='draw')e.style.strokeDashoffset=1;else e.style.opacity=0;return}
 if(o.fx=='up'){e.style.opacity=C(x*2.2);e.style.transform=`translateY(${(1-k)*46}px)`}else if(o.fx=='left'){e.style.opacity=C(x*2.2);e.style.transform=`translateX(${(1-k)*90}px)`}
 else if(o.fx=='pop'){e.style.opacity=C(x*3);e.style.transform=`scale(${.7+.3*sp(x)})`}else if(o.fx=='line')e.style.transform=`scaleX(${k})`;else if(o.fx=='draw')e.style.strokeDashoffset=1-io(x);
 else if(o.fx=='stamp'){e.style.opacity=C(x*4);e.style.transform=`rotate(-4deg) scale(${1+1.1*(1-eo(x*1.6))})`}})}
function trans(t,S,kinds,D=.66){scs.forEach((d,i)=>{const on=t>=S[i]-(i?D/2:0)&&t<(S[i+1]??1e9)+D/2;d.style.visibility=on?'visible':'hidden';d.style.zIndex=i;if(!on)return;let cp='none',tf='none',f='none';const go=(kd,k,inn)=>{switch(kd){
 case'circle':if(inn)cp=`circle(${k*125}% at 50% 40%)`;break;case'up':tf=inn?`translateY(${(1-k)*100}%)`:`translateY(${-k*35}%)`;break;case'left':tf=inn?`translateX(${(1-k)*100}%)`:`translateX(${-k*35}%)`;break;
 case'diag':if(inn)cp=`polygon(0 0,${k*160}% 0,${k*160-60}% 100%,0 100%)`;break;case'split':if(inn)cp=`inset(${50-k*50}% 0)`;break;case'zoom':if(inn){tf=`scale(${.6+.4*k})`;f=`opacity(${C(k*1.6)})`}else tf=`scale(${1+k*.6})`;break;
 case'bars':if(inn&&k<.99){let a=[];for(let j=0;j<6;j++){const x=j*100/6,w=100/6*C(k*1.6-j*.1);a.push(`${x}% 0,${x+w}% 0,${x+w}% 100%,${x}% 100%,${x}% 0`)}cp=`polygon(${a.join(',')})`}break;case'down':tf=inn?`translateY(${-(1-k)*100}%)`:`translateY(${k*35}%)`;break}};
 if(i){const p=(t-S[i]+D/2)/D;if(p<1)go(kinds[i],io(p),1)}if(i+1<scs.length){const q=(t-S[i+1]+D/2)/D;if(q>0)go(kinds[i+1],io(q),0)}d.style.clipPath=cp;d.style.transform=tf;d.style.filter=f})}
const typ=(id,m,t0,t,sp=.09)=>{V(id).textContent=m.slice(0,C(Math.floor((t-t0)/sp),0,m.length))+(t>t0-.6&&Math.floor(t*2)%2?'|':'')};
const ready=()=>Promise.all([document.fonts.load('700 40px B'),...[...document.images].map(i=>i.decode())]).then(()=>{init();render(0);window.READY=true});

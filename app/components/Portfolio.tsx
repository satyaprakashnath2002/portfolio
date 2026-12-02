"use client";
import { useEffect } from "react";
import { Navigation, Hero, About, Stack, Work, Journey, Quality, Contact, Footer, FloatingControls } from "./PortfolioSections";
const initializePortfolio = () => { (function(){

(function(){
var $=function(s: string){return document.querySelector(s) as HTMLElement},$$=function(s: string){return document.querySelectorAll(s) as NodeListOf<HTMLElement>},r=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#yr').textContent=String(new Date().getFullYear());
addEventListener('pointermove',function(e){$('#glow').style.setProperty('--x',e.clientX+'px');$('#glow').style.setProperty('--y',e.clientY+'px')});
var n=$('#nm'),t=n.textContent;n.innerHTML='';n.setAttribute('aria-label',t);
for(var i=0;i<t.length;i++){var s=document.createElement('span');s.className='l';s.setAttribute('aria-hidden','true');s.style.animationDelay=(i*60)+'ms';s.innerHTML=t[i]==' '?'&nbsp;':t[i];n.appendChild(s)}
var w='--header "Accept: dev/full-stack"',k=0;(function f(){if(k<=w.length){$('#ty').textContent=w.slice(0,k++);setTimeout(f,50)}})();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('on')})},{threshold:.3});
$$('.st,.rv,#ed,#rail2,#dash').forEach(function(x){io.observe(x)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target as HTMLElement,to=+el.dataset.n,sf=el.dataset.s,d=to%1?1:0,t0=performance.now();
(function s(now){var p=rm?1:Math.min(1,(now-t0)/1400),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(d)+(p==1?sf:'');if(p<1)requestAnimationFrame(s)})(t0)})},{threshold:.6});
$$('[data-n]').forEach(function(x){co.observe(x)});
var p=$('#pipe'),fl=$('#fill'),pk=$('#pkt'),secs=[].slice.call($$('section[id]')),lks=$$('#lk a'),sc=[].slice.call($$('.sc'));
function up(){var b=p.getBoundingClientRect(),y=Math.max(0,Math.min(b.height,innerHeight*.55-b.top));fl.setAttribute('y2',String(y));pk.setAttribute('cy',String(y));
 $('#pgl').style.width=(scrollY/((r.scrollHeight-innerHeight)||1)*100)+'%';$('#top').classList.toggle('on',scrollY>600);
 var c='';secs.forEach(function(x){if(x.getBoundingClientRect().top<innerHeight*.4)c=x.id});lks.forEach(function(a){a.classList.toggle('cur',a.getAttribute('href')=='#'+c)});
 sc.forEach(function(el,i){var d=0;for(var j=i+1;j<sc.length;j++){if(sc[j].getBoundingClientRect().top<=80+j*26+4)d++}el.style.transform='scale('+(1-d*.05)+')';el.style.filter=d?'brightness('+(1-d*.2)+')':''})}
addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up();
$('#top').onclick=function(){scrollTo({top:0})};
var mb=$('#mb');mb.onclick=function(){var o=$('#lk').classList.toggle('o');mb.setAttribute('aria-expanded',String(o))};
lks.forEach(function(a){a.onclick=function(){$('#lk').classList.remove('o');mb.setAttribute('aria-expanded','false')}});
$('#th').onclick=function(){var d=r.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');r.setAttribute('data-theme',d=='dark'?'light':'dark')};
$$('.fl button').forEach(function(b){b.onclick=function(){$$('.fl button').forEach(function(x){x.setAttribute('aria-pressed',String(x==b))});$$('.pc').forEach(function(c){c.classList.toggle('hide',b.dataset.f!='all'&&c.dataset.c!=b.dataset.f)})}});
var rl=$('#rail2');$('#nx').onclick=function(){rl.scrollBy({left:320})};$('#pv').onclick=function(){rl.scrollBy({left:-320})};
var dn=0,sx=0,sl=0;rl.addEventListener('pointerdown',function(e){if(e.pointerType!='mouse')return;dn=1;sx=e.clientX;sl=rl.scrollLeft});addEventListener('pointerup',function(){dn=0});rl.addEventListener('pointermove',function(e){if(dn)rl.scrollLeft=sl-(e.clientX-sx)});
var sb=$('#send');if(!rm)sb.addEventListener('pointermove',function(e){var b=sb.getBoundingClientRect();sb.style.transform='translate('+((e.clientX-b.left-b.width/2)*.12)+'px,'+((e.clientY-b.top-b.height/2)*.3)+'px)'});sb.addEventListener('pointerleave',function(){sb.style.transform=''});
function toast(m){var o=$('#toast');o.textContent=m;o.classList.add('on');setTimeout(function(){o.classList.remove('on')},3200)}
function chk(id,eid,ok,msg){$('#'+id).setAttribute('aria-invalid',String(!ok));$('#'+eid).textContent=ok?'':'Ã¢Å¡Â  '+msg;return ok}
$('#f').onsubmit=function(ev){ev.preventDefault();var a=($('#n') as HTMLInputElement).value.trim(),e=($('#e') as HTMLInputElement).value.trim(),m=($('#m') as HTMLTextAreaElement).value.trim(),f=this as HTMLFormElement;
 var v=[chk('n','en',a.length>1,'Please enter your name.'),chk('e','ee',/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e),'Enter a valid email.'),chk('m','em',m.length>9,'At least 10 characters, please.')];
 if(v.indexOf(false)>-1){toast('Fix the highlighted fields');return}
 var rs=$('#rs'),t0=performance.now();rs.innerHTML='<div class="stt"><span class="badge pend">SENDINGÃ¢â‚¬Â¦</span></div><pre>POST /api/contact\nÃ¢â€ â€™ resolving hostÃ¢â‚¬Â¦</pre>';
 setTimeout(function(){var ms=Math.round(performance.now()-t0),body='{\n  "status": "created",\n  "id": "msg_'+Math.random().toString(36).slice(2,8)+'",\n  "to": "you@email.com",\n  "next": "opening your mail app"\n}';
  rs.innerHTML='<div class="stt"><span class="badge ok">201 Created</span><span>'+ms+' ms</span><span>'+body.length+' B</span></div><pre id="rb"></pre>';var q=$('#rb'),c=0;
  (function ty(){q.textContent=body.slice(0,c+=3);if(c<body.length)setTimeout(ty,16);else setTimeout(function(){location.href='mailto:you@email.com?subject='+encodeURIComponent('Portfolio enquiry from '+a)+'&body='+encodeURIComponent(m+'\n\nÃ¢â‚¬â€ '+a+' ('+e+')');toast('Opening your mail appÃ¢â‚¬Â¦');f.reset()},700)})()},1100)};
})();

})(); };
export default function Portfolio() {
  useEffect(() => { initializePortfolio(); }, []);
  return <><a className="skip" href="#about">Skip to content</a><div id="glow"/><Navigation/><main id="top0"><Hero/><About/><Stack/><Work/><Journey/><Quality/><Contact/><Footer/></main><FloatingControls/></>;
}

(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
window.addEventListener('load',()=>setTimeout(()=>$('#preloader')?.classList.add('done'),500));
setTimeout(()=>$('#preloader')?.classList.add('done'),3000);
document.addEventListener('DOMContentLoaded',()=>{
 const y=$('#year');if(y)y.textContent=new Date().getFullYear();
 const hdr=$('.site-header'),bar=$('#progress'),top=$('.to-top');
 const onScroll=()=>{const h=document.documentElement,s=h.scrollTop,m=h.scrollHeight-h.clientHeight;
  if(bar)bar.style.width=(m>0?s/m*100:0)+'%';hdr?.classList.toggle('scrolled',s>20);top?.classList.toggle('show',s>600);
  if(!reduce)$$('[data-par]').forEach(e=>e.style.transform=`translateY(${s*parseFloat(e.dataset.par)}px)`);};
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 top?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 const btn=$('.menu-toggle'),nav=$('.nav');
 btn?.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'✕':'☰';});
 /* reveal */
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const d=e.target.dataset.d||0;setTimeout(()=>e.target.classList.add('in'),d);io.unobserve(e.target)}}),{threshold:.12});
 $$('.rv').forEach((e,i)=>{if(!e.dataset.d&&e.parentElement.children.length>1)e.dataset.d=(([...e.parentElement.children].indexOf(e))%4)*110;io.observe(e)});
 /* counters */
 const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const t=+e.target.dataset.count,suf=e.target.dataset.suf||'';
  if(reduce){e.target.textContent=t+suf;return}let n=0;const st=performance.now();(function f(now){const p=Math.min((now-st)/1600,1);e.target.textContent=Math.round(t*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(st)}),{threshold:.5});
 $$('[data-count]').forEach(e=>co.observe(e));
 /* typed */
 const ty=$('.typed');if(ty){const words=(ty.dataset.words||'').split('|');let w=0,c=0,del=false;
  (function tick(){const word=words[w];if(reduce){ty.textContent=words[0];return}ty.textContent=word.slice(0,c);
   if(!del&&c<word.length){c++;setTimeout(tick,110)}else if(!del){del=true;setTimeout(tick,1500)}else if(c>0){c--;setTimeout(tick,55)}else{del=false;w=(w+1)%words.length;setTimeout(tick,300)}})();}
 /* bubbles */
 const hb=$('.hero');if(hb&&!reduce)for(let i=0;i<14;i++){const b=document.createElement('span');b.className='bubble';const s=14+Math.random()*50;
  b.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;bottom:-80px;animation-duration:${10+Math.random()*14}s;animation-delay:-${Math.random()*20}s`;hb.appendChild(b)}
 /* tabs */
 $$('[data-tabs]').forEach(g=>{const bs=$$('.tabs button',g),ps=$$('.tab-panel,.aud-panel',g);
  bs.forEach((b,i)=>b.addEventListener('click',()=>{bs.forEach(x=>x.classList.remove('on'));ps.forEach(x=>x.classList.remove('on'));b.classList.add('on');ps[i].classList.add('on')}))});
 $$('.switch').forEach(g=>{const bs=$$('button',g),ps=$$('.aud-panel',g.parentElement);
  bs.forEach((b,i)=>b.addEventListener('click',()=>{bs.forEach(x=>x.classList.remove('on'));ps.forEach(x=>x.classList.remove('on'));b.classList.add('on');ps[i].classList.add('on')}))});
 /* flip on tap */
 $$('.fac').forEach(f=>{f.tabIndex=0;f.addEventListener('click',()=>f.classList.toggle('flip'));f.addEventListener('keydown',e=>{if(e.key==='Enter')f.classList.toggle('flip')})});
 /* tilt */
 if(!reduce&&matchMedia('(hover:hover)').matches)$$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,yy=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-yy*10}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
 /* ripple */
 $$('.btn').forEach(b=>b.addEventListener('click',e=>{const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),sp=document.createElement('span');sp.className='ripple';sp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(sp);setTimeout(()=>sp.remove(),650)}));
 /* confetti */
 window.confetti=()=>{if(reduce)return;const cols=['#ff5d5d','#ffc83d','#2fb36d','#19b5c9','#8b5cf6','#fff'];for(let i=0;i<70;i++){const c=document.createElement('i');c.className='confetti';c.style.cssText=`left:${Math.random()*100}vw;background:${cols[i%6]};animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*.6}s;border-radius:${Math.random()>.5?'50%':'2px'}`;document.body.appendChild(c);setTimeout(()=>c.remove(),5500)}};
 $$('[data-confetti]').forEach(e=>e.addEventListener('click',window.confetti));
 /* memory game */
 const mem=$('#mem');if(mem){const em=['🦁','🐘','🦋','🌈','🚀','⭐'];let deck=[...em,...em].sort(()=>Math.random()-.5),open=[],moves=0,found=0;const mv=$('#moves'),msg=$('#gmsg');
  deck.forEach(v=>{const b=document.createElement('button');b.textContent=v;b.setAttribute('aria-label','card');b.addEventListener('click',()=>{if(b.classList.contains('open')||b.classList.contains('matched')||open.length===2)return;b.classList.add('open');open.push(b);
   if(open.length===2){moves++;mv.textContent=moves;const[a,c]=open;if(a.textContent===c.textContent){a.classList.add('matched');c.classList.add('matched');open=[];found++;if(found===6){msg.textContent='🎉 Shabaash! Aap jeet gaye!';window.confetti()}}else setTimeout(()=>{a.classList.remove('open');c.classList.remove('open');open=[]},800)}});mem.appendChild(b)});
  $('#reset')?.addEventListener('click',()=>location.hash='#kids'||0);$('#reset')?.addEventListener('click',()=>{mem.innerHTML='';location.reload()});}
 /* form */
 const form=$('#enquiryForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
  const msg=`Admission Enquiry - United Global Public School%0AParent: ${encodeURIComponent(d.get('parent'))}%0AStudent: ${encodeURIComponent(d.get('student'))}%0AClass: ${encodeURIComponent(d.get('class'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0AMessage: ${encodeURIComponent(d.get('message')||'Not provided')}`;
  window.confetti();window.open(`https://wa.me/919074058537?text=${msg}`,'_blank','noopener')});
});
})();

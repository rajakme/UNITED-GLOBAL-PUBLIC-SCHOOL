(function(){
'use strict';
var D=window.UGPS_EXAM;if(!D)return;
var $=function(s,r){return (r||document).querySelector(s)};
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var q=new URLSearchParams(location.search);
function today(){var o=q.get('date');if(o&&/^\d{4}-\d{2}-\d{2}$/.test(o))return o;
  try{return new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'})}catch(e){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}}
var T=today();
function parts(d){var a=d.split('-');return {y:+a[0],m:+a[1],d:+a[2]}}
function dayName(d){var p=parts(d);return DAY[new Date(Date.UTC(p.y,p.m-1,p.d)).getUTCDay()]}
function pretty(d){var p=parts(d);return p.d+' '+MON[p.m-1]+' '+p.y}
function short(d){var p=parts(d);return dayName(d).slice(0,3)+', '+p.d+' '+MON[p.m-1]}
var P=D.papers.slice().sort(function(a,b){return a.date<b.date?-1:1});
var first=P[0].date,last=P[P.length-1].date;
var todayPaper=P.filter(function(p){return p.date===T})[0];
var nextPaper=P.filter(function(p){return p.date>T})[0];
var state=todayPaper?'today':(T<first?'before':(T>last?'after':'between'));
function daysSince(d){var a=parts(d),b=parts(T);return Math.round((Date.UTC(b.y,b.m-1,b.d)-Date.UTC(a.y,a.m-1,a.d))/864e5)}
function esc(s){var e=document.createElement('div');e.textContent=s;return e.innerHTML}
function message(){
  if(state==='today')return {ic:'🔔',lead:"Today's Paper",main:todayPaper.subject.toUpperCase(),sub:short(T)+' · '+D.timeText+' · '+D.classes+(nextPaper?' · Next: '+nextPaper.subject+' ('+short(nextPaper.date)+')':' · This is the last paper. Best of luck!')};
  if(state==='between')return {ic:'📅',lead:'No paper today',main:'Next: '+nextPaper.subject.toUpperCase(),sub:short(nextPaper.date)+' · '+D.timeText+' · '+D.classes};
  if(state==='before')return {ic:'📣',lead:D.title+' starts',main:pretty(first),sub:'First paper: '+P[0].subject+' · '+D.timeText+' · '+D.classes};
  return {ic:'🎓',lead:D.title,main:'Exams completed',sub:'Thank you students & parents. Best wishes!'};
}
var M=message();
/* ---------- banner ---------- */
var ban=$('#examBanner');
var hideAfter=state==='after'&&daysSince(last)>5;
if(ban&&!hideAfter){
  var closed=false;try{closed=sessionStorage.getItem('ugps_banner_x')==='1'}catch(e){}
  if(!closed){
    ban.innerHTML='<div class="container eb-inner"><span class="eb-ic">'+M.ic+'</span><div class="eb-txt"><small>'+esc(M.lead)+'</small><b>'+esc(M.main)+'</b><span>'+esc(M.sub)+'</span></div><div class="eb-actions"><a class="eb-btn" href="exams.html#timetable">📅 Time Table</a><a class="eb-btn alt" href="exams.html#entry-card">🪪 Entry Card</a></div><button class="eb-x" aria-label="Close banner">×</button></div>';
    ban.hidden=false;ban.className='exam-banner st-'+state;
    $('.eb-x',ban).addEventListener('click',function(){ban.hidden=true;try{sessionStorage.setItem('ugps_banner_x','1')}catch(e){}});
  }
}
/* ---------- popup on first open ---------- */
if(!hideAfter&&state!=='after'&&!/exams\.html$/.test(location.pathname)){
  var seen=false;try{seen=sessionStorage.getItem('ugps_popup')==='1'}catch(e){}
  if(!seen){setTimeout(function(){
    var o=document.createElement('div');o.className='ep-overlay';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Exam update');
    o.innerHTML='<div class="ep-box"><button class="ep-x" aria-label="Close">×</button><div class="ep-top"><span class="ep-bell">'+M.ic+'</span><small>'+esc(D.title)+' '+esc(D.session)+'</small></div><div class="ep-body"><p class="ep-lead">'+esc(M.lead)+'</p><h2>'+esc(M.main)+'</h2><p>'+esc(M.sub)+'</p><div class="ep-btns"><a class="btn btn-primary" href="exams.html#entry-card">🪪 Download Entry Card</a><a class="btn btn-blue" href="exams.html#timetable">📅 View Time Table</a></div></div></div>';
    document.body.appendChild(o);requestAnimationFrame(function(){o.classList.add('show')});
    function close(){o.classList.remove('show');setTimeout(function(){o.remove()},400);try{sessionStorage.setItem('ugps_popup','1')}catch(e){}}
    $('.ep-x',o).addEventListener('click',close);o.addEventListener('click',function(e){if(e.target===o)close()});
    o.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k)}});
  },1700)}
}
/* ---------- exams page ---------- */
var live=$('#liveStatus');
if(live){live.className='live-card st-'+state;live.innerHTML='<span class="lv-ic">'+M.ic+'</span><div><small>'+esc(M.lead)+'</small><h2>'+esc(M.main)+'</h2><p>'+esc(M.sub)+'</p></div>'}
var body=$('#ttBody');
if(body){body.innerHTML=P.map(function(p){var st=p.date===T?'today':(p.date<T?'done':'next');var lab={today:'🔴 Today',done:'✔ Completed',next:'⏳ Upcoming'}[st];
  return '<tr class="tt-'+st+'"><td data-l="Day">'+dayName(p.date)+'</td><td data-l="Date">'+pretty(p.date)+'</td><td data-l="Subject"><b>'+esc(p.subject)+'</b></td><td data-l="Status"><span class="st-pill">'+lab+'</span></td></tr>'}).join('');
  var cl=$('#ttClass');if(cl)cl.textContent=D.classes+' · '+D.timeText;
  var nt=$('#ttNotes');if(nt)nt.innerHTML=D.notes.map(function(n){return '<li>'+esc(n)+'</li>'}).join('')}
/* ---------- entry card ---------- */
var form=$('#entryForm');
if(form){
  form.addEventListener('submit',function(e){
    e.preventDefault();var f=new FormData(form);
    var name=String(f.get('name')||'').trim(),roll=String(f.get('roll')||'').trim(),dob=String(f.get('dob')||'');
    var cls=String(f.get('cls')||''),father=String(f.get('father')||'').trim(),sec=String(f.get('sec')||'').trim();
    var err=$('#entryErr');err.textContent='';
    if(!name||!roll||!dob){err.textContent='Please enter name, roll number and date of birth.';return}
    var dp=dob.split('-');
    $('#ecName').textContent=name;$('#ecRoll').textContent=roll;$('#ecDob').textContent=dp[2]+'/'+dp[1]+'/'+dp[0];
    $('#ecClass').textContent=cls||'—';$('#ecSec').textContent=sec||'—';$('#ecFather').textContent=father||'—';
    var warn=$('#entryWarn');warn.hidden=!(cls&&['6th','8th','10th'].indexOf(cls)<0);
    var out=$('#entryOut');out.hidden=false;out.classList.remove('pop');void out.offsetWidth;out.classList.add('pop');
    out.scrollIntoView({behavior:'smooth',block:'start'});if(window.confetti)window.confetti();
  });
  var area=null;
  function prep(){var out=$('#entryOut'),card=$('#entryCard');if(!out||out.hidden||!card||area)return;
    area=document.createElement('div');area.id='printArea';var c=card.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(function(n){n.removeAttribute('id')});
    area.appendChild(c);document.body.appendChild(area);document.body.classList.add('printing')}
  function done(){document.body.classList.remove('printing');if(area){area.remove();area=null}}
  window.__prepPrint=prep;window.addEventListener('beforeprint',prep);window.addEventListener('afterprint',done);
  var pb=$('#printCard');if(pb)pb.addEventListener('click',function(){prep();setTimeout(function(){window.print()},60)});
  var rb=$('#editCard');if(rb)rb.addEventListener('click',function(){$('#entryForm').scrollIntoView({behavior:'smooth',block:'center'})});
}
})();

const $ = (q)=>document.querySelector(q); const $$=(q)=>document.querySelectorAll(q);
const glow=$('.cursor-glow'); window.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add('show')})},{threshold:.15}); $$('.reveal').forEach(el=>observer.observe(el));
$('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light'); $('#themeToggle').textContent=document.body.classList.contains('light')?'☀':'☾'});
const slides=[...$$('.slide')]; let presenting=false,idx=0,timer=null,progressTimer=null,progress=0;
function go(i){idx=(i+slides.length)%slides.length; slides[idx].scrollIntoView({behavior:'smooth'}); progress=0; $('.progress span').style.width='0%'}
function startPresentation(){presenting=true; $('#presentBtn').textContent='⏸ Stop Presentation'; go(0); timer=setInterval(()=>go(idx+1),6500); progressTimer=setInterval(()=>{progress+=100/65; $('.progress span').style.width=Math.min(progress,100)+'%'},100)}
function stopPresentation(){presenting=false; $('#presentBtn').textContent='▶ Presentation Mode'; clearInterval(timer); clearInterval(progressTimer); $('.progress span').style.width='0%'}
$('#presentBtn').addEventListener('click',()=>presenting?stopPresentation():startPresentation());
window.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(idx+1); if(e.key==='ArrowLeft')go(idx-1); if(e.key==='Escape'&&presenting)stopPresentation()});

const clock=document.getElementById('clock');const parisTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});function tick(){clock.textContent=parisTime.format(new Date())+' / paris';}tick();setInterval(tick,15000);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduce.matches;
function updateMotion(){document.documentElement.classList.toggle('paused',paused);const button=document.getElementById('motion');button.textContent=paused?'resume motion':'pause motion';button.setAttribute('aria-pressed',String(paused));}
updateMotion();document.getElementById('motion').addEventListener('click',()=>{paused=!paused;updateMotion()});reduce.addEventListener('change',e=>{paused=e.matches;updateMotion()});

// The ink look is pre-rendered. Decode the tiny frames once, then animate only visible borders.
const inkElements=document.querySelectorAll('.frame,.strip,.label,.frame h2,.stack dl>div:not(:last-child),.bottom,.rule,.strip strong');
let inkStarted=false;
function startInk(){
  if(inkStarted||reduce.matches)return;
  inkStarted=true;
  const textures=[];
  for(const name of ['ink-border','ink-horizontal','ink-vertical']){
    for(let i=0;i<6;i++) textures.push('assets/'+name+(i?'-'+i:'')+'.png');
  }
  Promise.all(textures.map(src=>new Promise(resolve=>{
    const img=new Image();
    img.onload=()=>resolve(true);img.onerror=()=>resolve(false);img.src=src;
  }))).then(results=>{
    if(!results.every(Boolean))return;
    if('IntersectionObserver' in window){
      const io=new IntersectionObserver(entries=>{
        entries.forEach(({target,isIntersecting})=>target.classList.toggle('ink-visible',isIntersecting));
      });
      inkElements.forEach(el=>io.observe(el));
    }else{
      inkElements.forEach(el=>el.classList.add('ink-visible'));
    }
  });
}
startInk();
reduce.addEventListener('change',startInk);

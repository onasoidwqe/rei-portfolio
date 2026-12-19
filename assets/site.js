const clock=document.getElementById('clock');const parisTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});function tick(){clock.textContent=parisTime.format(new Date())+' / paris';}tick();setInterval(tick,15000);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduce.matches;
function updateMotion(){document.documentElement.classList.toggle('paused',paused);const button=document.getElementById('motion');button.textContent=paused?'resume motion':'pause motion';button.setAttribute('aria-pressed',String(paused));}
updateMotion();document.getElementById('motion').addEventListener('click',()=>{paused=!paused;updateMotion()});reduce.addEventListener('change',e=>{paused=e.matches;updateMotion()});

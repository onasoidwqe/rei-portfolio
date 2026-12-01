const clock=document.getElementById('clock');function tick(){clock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())+' / paris';}tick();setInterval(tick,15000);
const NS='http://www.w3.org/2000/svg';
const borders=[...document.querySelectorAll('.frame,.strip,.label')];
function makeBorder(el){const svg=document.createElementNS(NS,'svg');svg.classList.add('ink-layer');svg.setAttribute('aria-hidden','true');for(const name of ['broken','ghost']){const r=document.createElementNS(NS,'rect');r.setAttribute('class',name);svg.append(r)}el.append(svg);return svg;}
const layers=borders.map(makeBorder);
function resize(){borders.forEach((el,i)=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const svg=layers[i];svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.querySelectorAll('rect').forEach(r=>{r.setAttribute('x','.5');r.setAttribute('y','.5');r.setAttribute('width',Math.max(0,w-1));r.setAttribute('height',Math.max(0,h-1))})})}
const observer=new ResizeObserver(resize);borders.forEach(el=>observer.observe(el));resize();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduce.matches;let phase=0;const noise=document.getElementById('inkNoise');const seeds=[4,9,2,13,7,5,16,11,3,14,8,6];
function updateMotion(){document.documentElement.classList.toggle('paused',paused);const button=document.getElementById('motion');button.textContent=paused?'resume motion':'pause motion';button.setAttribute('aria-pressed',String(paused));}
updateMotion();document.getElementById('motion').addEventListener('click',()=>{paused=!paused;updateMotion()});reduce.addEventListener('change',e=>{paused=e.matches;updateMotion()});
// A low-rate, deliberately analog redraw, rather than a smooth neon effect.
setInterval(()=>{if(paused||document.hidden)return;phase=(phase+1)%seeds.length;noise.setAttribute('seed',seeds[phase]);},190);

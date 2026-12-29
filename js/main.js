let k='Water';const go=document.getElementById('go');
function link(){go.href='mailto:call.centre@ekurhuleni.gov.za?subject='+encodeURIComponent('Ward 63 fault: '+k)+'&body='+encodeURIComponent('Problem: '+k+'\nAddress: '+a.value+'\nDetails: '+d.value+'\n\nPlease send me a reference number.')}
['Water','Electricity','Sewer','Street lights','Potholes','Refuse','Other'].forEach(n=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',n==k);b.onclick=()=>{k=n;[...c.children].forEach(x=>x.setAttribute('aria-pressed',x==b));link()};c.append(b)});
a.oninput=d.oninput=link;link();


const WARD_EMAIL=''; /* put the councillor's email address between the quotes */
const pages=['about','service','community','report','contact','jobs'];
function show(){const h=location.hash.slice(1),p=pages.includes(h)?h:'';
document.querySelectorAll('.hero,[data-home]').forEach(e=>e.hidden=!!p);
pages.forEach(id=>document.getElementById(id).hidden=id!==p);
document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+(p||'home')));
requestAnimationFrame(()=>scrollTo({top:0,behavior:'instant'}))}
addEventListener('hashchange',show);show();
const fb=document.getElementById('fb'),drop=()=>fb.classList.add('open');
msg.oninput=drop;
fb.querySelector('.search').onclick=e=>{if(!e.target.closest('button'))fb.classList.toggle('open')};
fb.onsubmit=e=>{e.preventDefault();drop();
if(!ph.value&&!em.value){note.textContent='Add your phone number or email so we can reply.';setTimeout(()=>ph.focus(),550);return}
if(!WARD_EMAIL){note.textContent='The ward office email is not set up yet, so this message cannot be sent.';return}
note.textContent='Your email app will open. Press send there to finish.';
location.href='mailto:'+WARD_EMAIL+'?subject='+encodeURIComponent('Ward 63: how we can improve')+'&body='+encodeURIComponent(msg.value+'\n\nPhone: '+ph.value+'\nEmail: '+em.value)};
const slides=[...document.querySelectorAll('.bg>img,.bg>video')],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let n=0,t;
function play(){clearTimeout(t);slides.forEach((x,i)=>{x.classList.toggle('on',i===n);if(x.pause&&i!==n)x.pause()});
const x=slides[n],next=()=>{n=(n+1)%slides.length;play()};
if(x.play){x.currentTime=0;x.onended=next;x.play().catch(()=>t=setTimeout(next,4000))}else t=setTimeout(next,4000)}
if(still){n=1;slides[1].classList.add('on')}else play();

document.addEventListener('touchstart',()=>{},{passive:true});

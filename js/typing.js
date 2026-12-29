(()=>{
const lines=[['Together we move mountains','#ffcc00'],['Truth & unity is what we need','#3fd47c'],["Nkosi Sikelel' iAfrika",'#ffffff']];
const el=document.getElementById('typed');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let i=0,n=0,dir=1;
function tick(){
const [text,colour]=lines[i];el.style.color=colour;
if(still){el.textContent=text;i=(i+1)%lines.length;return setTimeout(tick,4000)}
n+=dir;el.textContent=text.slice(0,n);
let wait=dir>0?75:35;
if(n===text.length){dir=-1;wait=2000}
else if(n===0){dir=1;i=(i+1)%lines.length;wait=400}
setTimeout(tick,wait)}
tick();
})();

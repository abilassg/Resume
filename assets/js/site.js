// bright/dark button, card flip, expand all
{const h=document.documentElement,b=document.getElementById('look'),say=()=>{const k=h.dataset.look==='dark';b.setAttribute('aria-label',k?'Switch to light':'Switch to dark');document.querySelector('meta[name=theme-color]').content=k?'#1f3548':'#e1eef0'};
b.onclick=()=>{const d=h.dataset.look!=='dark';if(d)h.dataset.look='dark';else delete h.dataset.look;try{localStorage.setItem('look',d?'dark':'light')}catch(e){}say()};say();
const k=document.getElementById('card'),[f,r]=k.children;k.onclick=e=>{if(e.target.closest('a')||String(getSelection()))return;const on=k.classList.toggle('on');f.inert=on;r.inert=!on;if(e.target.closest('button'))(on?r:f).querySelector('button').focus({preventScroll:true})};
const p=[...document.querySelectorAll('.ac details')],a=document.getElementById('all'),full=()=>p.every(d=>d.open),name=()=>a.textContent=full()?'Collapse all':'Expand all';
a.onclick=()=>{const o=!full();p.forEach(d=>d.open=o);name()};p.forEach(d=>d.addEventListener('toggle',name));addEventListener('beforeprint',()=>p.forEach(d=>d.open=true))}

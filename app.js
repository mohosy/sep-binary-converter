const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="n" type="number" value="42" /><button id="toBin">To Binary</button><button id="toDec">From Binary</button>';
function run(mode){const v=document.getElementById('n').value.trim();if(mode==='bin'){const n=Number(v||0);out.textContent=`dec: ${n}\nbin: ${n.toString(2)}\nhex: ${n.toString(16).toUpperCase()}`;}else{const n=parseInt(v||'0',2);out.textContent=`bin: ${v}\ndec: ${Number.isNaN(n)?'invalid':n}`;}}
ui.onclick=e=>{if(e.target.id==='toBin')run('bin');if(e.target.id==='toDec')run('dec')};run('bin');

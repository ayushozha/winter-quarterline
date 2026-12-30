const $=q=>document.querySelector(q)
import {compare} from './model.mjs'
const names=['January','February','March','April','May','June','July','August','September','October']
$('#month').innerHTML=names.map((m,i)=>'<option value="'+String(i+1).padStart(2,'0')+'">'+m+'</option>').join('')
$('#year').innerHTML=Array.from({length:7},(_,i)=>'<option>'+(2019+i)+'</option>').join('')
const num=n=>n.toLocaleString('en-GB'), sign=n=>n>0?'up ':'down '
function show(){
 const {a,b,rows,diff,change}=compare($('#month').value,$('#year').value)
 $('#headline').textContent='Over four hours, '+sign(diff)+Math.abs(diff).toFixed(1)+' percentage points'
 $('#story').textContent=names[+$('#month').value-1]+' '+a.year+' to '+b.year+' · All visits '+sign(change)+Math.abs(change).toFixed(1)+'%. The share over four hours went from '+a.pct.toFixed(1)+'% to '+b.pct.toFixed(1)+'%.'
 $('#chart').innerHTML=rows.map(r=>'<div class="bar '+(r===a?'baseline':r===b?'current':'')+'"><b>'+r.year+'</b><div class="track"><i style="width:'+r.pct+'%"></i><span style="left:'+r.pct+'%">'+r.pct.toFixed(1)+'%</span></div><span>'+num(r.total)+' / '+num(r.late)+'</span></div>').join('')
}
$('#reset').onclick=()=>{$('#month').value='10';$('#year').value='2019';show()}
$('#year').onchange=$('#month').onchange=show
$('#reset').click()

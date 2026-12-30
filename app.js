
const $=id=>document.getElementById(id),day=86400000,iso=()=>{let d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)},fmt=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),names=['All credentials','Overdue','Due in 30 days','Current'],colors=['#305ac2','#b33349','#945500','#11715e'],bg=['','#ffe7ec','#fff1d3','#dcf6ee'],statusOf=d=>d<iso()?1:Date.parse(d)-Date.parse(iso())<=30*day?2:3
function sample(){return [-12,-3,0,6,13,22,30,48,68,95,114,127,168,211,256,301].map((v,i)=>['Nora Reed|Omar Ali|Maya Lin|Isa Bell|Leo Grant|Amina Noor|Eva Stone|Daniel Cruz'.split('|')[i%8],['CPR certification','First aid','Annual orientation','Driver’s license','Safety training'][i%5],new Date(Date.parse(iso())+v*day).toISOString().slice(0,10)])}
let loaded=false;let data=sample(),filter=0,index,visible
try{data=JSON.parse(localStorage.cwDemo1||'null')||data}catch{}
function save(){if(loaded){render();return}try{localStorage.cwDemo1=JSON.stringify(data)}catch{$('storage').textContent='Session only.'}render()}
function resetView(){filter=0;$('q').value=''}
function btn(label,click){let b=document.createElement('button');b.className='plain';b.textContent=label;b.onclick=click;return b}
function render(){
$('mode').textContent=loaded?'Imported snapshot · tab only':'Demo records';
$('storage').textContent=loaded?'Imported data and edits disappear on reload. Export to keep a copy.':'Demo edits stay in this browser.';
$('info').textContent=loaded?'Edits are temporary. Export before leaving this page. Google Sheets is unchanged.':'Use fictional records only. Import a private Google Sheets CSV to review responses.';

$('today').textContent=fmt(iso());let totals=names.map((_,i)=>data.filter(x=>!i||statusOf(x[2])===i).length)
$('hint').textContent=totals[1]+totals[2]+' credentials overdue or due within 30 days, including today.'
$('cards').replaceChildren(...names.map((n,i)=>{let b=btn(n,()=>{filter=i;render()});b.className='';b.setAttribute('aria-pressed',filter===i);b.innerHTML='<span class=dot style="background:'+colors[i]+'"></span>'+n+'<strong>'+totals[i]+'</strong>';return b}))
let k=$('sort').selectedIndex?0:2
visible=data.filter(x=>(!filter||statusOf(x[2])===filter)&&x.join(' ').toLowerCase().includes($('q').value.trim().toLowerCase())).sort((a,b)=>a[k].localeCompare(b[k]))
$('list').replaceChildren();$('count').textContent=visible.length+' of '+data.length;$('empty').hidden=visible.length>0;$('exportBtn').disabled=!visible.length
for(let x of visible){let [n,c,d]=x,r=$('list').insertRow(),s=statusOf(d),a=document.createElement('span');a.className='avatar';a.textContent=n.split(/\s+/).map(z=>z[0]).join('').slice(0,2).toUpperCase();r.insertCell().append(a,n);r.insertCell().textContent=c;r.insertCell().textContent=fmt(d);let badge=document.createElement('span');badge.className='pill';badge.style.cssText='background:'+bg[s]+';color:'+colors[s];badge.textContent=d===iso()?'Due today':s===2?'Due soon':names[s];r.insertCell().append(badge);r.insertCell().append(btn('Edit',()=>openEdit(data.indexOf(x))),btn('Remind',()=>{$('bodyText').value='Hi '+n+',\n\nOur records show that your '+c+(s===1?' was due on ':' is due on ')+fmt(d)+'. Please confirm your renewal through the usual secure channel, or let us know if this date needs correcting.\n\nThank you.';$('copyBtn').textContent='Copy message';$('note').showModal()}))}}
function openEdit(i=-1){index=i;$('title').textContent=i<0?'Add credential':'Edit credential';$('removeBtn').hidden=i<0;['person','kind','due'].forEach((id,j)=>$(id).value=data[i]?.[j]||'');$('edit').showModal()}
$('form').onsubmit=e=>{e.preventDefault();data[index<0?data.length:index]=['person','kind','due'].map(id=>$(id).value.trim());$('edit').close();resetView();save();$('msg').textContent='Updated locally. Google Sheets is unchanged.'}
$('removeBtn').onclick=()=>{if(confirm('Delete this credential?')){data.splice(index,1);$('edit').close();save()}}
$('copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('bodyText').value);$('copyBtn').textContent='Copied'}catch{$('bodyText').select();$('copyBtn').textContent='Use device copy'}}
$('exportBtn').onclick=()=>{let csv=[['Employee','Credential','Due date','Status'],...visible.map(x=>[...x,names[statusOf(x[2])]])].map(row=>row.map(v=>'"'+(/^[=+@-]/.test(v)?"'":'')+v.replaceAll('"','""')+'"').join(',')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='credentials-'+iso()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
$('q').oninput=$('sort').onchange=render;render();setInterval(render,60000)

function parseCSV(text){
  const rows=[]; let row=[], value='', quoted=false;
  text=text.replace(/^\uFEFF/,'');
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(c==='"'){
      if(quoted && text[i+1]==='"'){value+='"';i++}else quoted=!quoted;
    }else if(!quoted && (c===','||c==='\n'||c==='\r')){
      row.push(value.trim()); value='';
      if(c!==','){if(row.some(Boolean))rows.push(row);row=[]}
    }else value+=c;
  }
  if(quoted)throw Error('Unclosed CSV quotation mark.');
  row.push(value.trim());if(row.some(Boolean))rows.push(row);
  const headers=(rows.shift()||[]).map(h=>h.toLowerCase());
  const positions=['employee','credential','due date'].map(h=>headers.indexOf(h));
  if(positions.includes(-1)||!rows.length)throw Error('Choose a populated response CSV with Employee, Credential and Due date columns.');
  return rows.map((row,i)=>{
    let [n,c,d]=positions.map(p=>row[p]||'');
    const us=d.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if(us)d=us[3]+'-'+us[1].padStart(2,'0')+'-'+us[2].padStart(2,'0');
    if(!n||!c||!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Number.isFinite(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d)
      throw Error('Review record '+(i+1)+'. Use complete values and YYYY-MM-DD dates.');
    return [n,c,d];
  });
}
$('local').onclick=()=>openEdit();
if(location.hash==='#local'){history.replaceState(null,'',location.pathname);openEdit()}
$('importBtn').onclick=()=>$('file').click();
$('file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    if(f.size>2000000)throw Error('Choose a CSV under 2 MB.');
    const rows=parseCSV(await f.text());
    if(!confirm('Show '+rows.length+' records in this tab? Any current imported edits will be lost. Dates with slashes use US month/day/year.'))return;
    data=rows;loaded=true;resetView();render();$('msg').textContent='Imported '+data.length+' records.';
  }catch(err){alert(err.message)}finally{e.target.value=''}
};

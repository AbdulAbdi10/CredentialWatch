const $=id=>document.getElementById(id),day=86400000,iso=()=>{let d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)},fmt=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),names=['All credentials','Overdue','Due in 30 days','Current'],colors=['#305ac2','#b33349','#945500','#11715e'],bg=['','#ffe7ec','#fff1d3','#dcf6ee'],statusOf=d=>d<iso()?1:Date.parse(d)-Date.parse(iso())<=30*day?2:3
let data=[],filter=0,index,visible=[],session=null;
function save(){
  if(!valid())return location.reload();
  try{localStorage.setItem(recordKey(session.id), JSON.stringify(data))}
  catch{alert('Storage unavailable. Unable to save this change.');location.reload();return}
  render();
}
function resetView(){filter=0;$('q').value=''}
function btn(label,click){let b=document.createElement('button');b.className='plain';b.textContent=label;b.onclick=click;return b}
function render(){if(!session||session.id==='root')return;
$('today').textContent=fmt(iso());let totals=names.map((_,i)=>data.filter(x=>!i||statusOf(x[2])===i).length)
$('hint').textContent=totals[1]+totals[2]+' credentials overdue or due within 30 days, including today.'
$('cards').replaceChildren(...names.map((n,i)=>{let b=btn(n,()=>{filter=i;render()});b.className='';b.setAttribute('aria-pressed',filter===i);b.innerHTML='<span class=dot style="background:'+colors[i]+'"></span>'+n+'<strong>'+totals[i]+'</strong>';return b}))
let k=$('sort').selectedIndex?0:2
visible=data.filter(x=>(!filter||statusOf(x[2])===filter)&&x.join(' ').toLowerCase().includes($('q').value.trim().toLowerCase())).sort((a,b)=>a[k].localeCompare(b[k]))
$('list').replaceChildren();$('count').textContent=visible.length+' of '+data.length;$('empty').hidden=visible.length>0;$('exportBtn').disabled=!visible.length
for(let x of visible){let [n,c,d]=x,r=$('list').insertRow(),s=statusOf(d),a=document.createElement('span');a.className='avatar';a.textContent=n.split(/\s+/).map(z=>z[0]).join('').slice(0,2).toUpperCase();r.insertCell().append(a,n);r.insertCell().textContent=c;r.insertCell().textContent=fmt(d);let badge=document.createElement('span');badge.className='pill';badge.style.cssText='background:'+bg[s]+';color:'+colors[s];badge.textContent=d===iso()?'Due today':s===2?'Due soon':names[s];r.insertCell().append(badge);r.insertCell().append(btn('Edit',()=>openEdit(data.indexOf(x))),btn('Remind',()=>{$('bodyText').value='Hi '+n+',\n\nOur records show that your '+c+(s===1?' was due on ':' is due on ')+fmt(d)+'. Please confirm your renewal through the usual secure channel, or let us know if this date needs correcting.\n\nThank you.';$('copyBtn').textContent='Copy message';$('note').showModal()}))}}
function openEdit(i=-1){index=i;$('title').textContent=i<0?'Add credential':'Edit credential';$('removeBtn').hidden=i<0;['person','kind','due'].forEach((id,j)=>$(id).value=data[i]?.[j]||'');$('edit').showModal()}
$('form').onsubmit=e=>{e.preventDefault();data[index<0?data.length:index]=['person','kind','due'].map(id=>$(id).value.trim());$('edit').close();resetView();save();$('msg').textContent='Updated in this browser.'}
$('removeBtn').onclick=()=>{if(confirm('Delete this credential?')){data.splice(index,1);$('edit').close();save()}}
$('copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('bodyText').value);$('copyBtn').textContent='Copied'}catch{$('bodyText').select();$('copyBtn').textContent='Use device copy'}}
$('exportBtn').onclick=()=>{let csv=[['Employee','Credential','Due date','Status'],...visible.map(x=>[...x,names[statusOf(x[2])]])].map(row=>row.map(v=>'"'+(/^[=+@-]/.test(v)?"'":'')+v.replaceAll('"','""')+'"').join(',')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='credentials-'+session.id+'-'+iso()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
$('q').oninput=$('sort').onchange=render;render();setInterval(render,60000)


let companies;
function start(){
  companies=readCompanies();
  localStorage.setItem(directoryKey,JSON.stringify(companies));
  $('company').replaceChildren(...companies.map(c=>new Option(c.name,c.id)));
  $('company').selectedIndex=0;
  refreshEmails();
}
function refreshEmails(){
  const company=companies.find(c=>c.id===$('company').value);
  const users=allowed(company);
  $('email').replaceChildren(...users.map(u=>new Option(u[0],u[0])));
  $('code').value='';
  $('enter').disabled=!users.length;
  $('error').textContent=users.length?'':'No active accounts. Contact the demo administrator.';
}
$('company').onchange=refreshEmails;
$('email').onchange=()=>{$('code').value='';$('error').textContent=''};
$('logout').onclick=()=>location.reload();
$('signin').onsubmit=e=>{
  e.preventDefault();
  const id=$('company').value,email=$('email').value,code=$('code').value;
  const company=authenticate(readCompanies(),id,email,code);
  if(!company){$('error').textContent='Check your account and demo code.';return}
  session={id,email,code};
  $('identity').textContent=company.name+' · '+email;
  $('logout').hidden=false;
  $('home').hidden=true;
  $('code').value='';
  document.title='CredentialWatch | '+company.name;
  if(id==='root'){
    $('admin').hidden=false;
    directory();
  }else{
    data=JSON.parse(localStorage.getItem(recordKey(id)))||seed(id);
    $('desk').hidden=false;
    $('q').value='';
    save();
  }
};
function directory(selected=$('target').value){
  const clients=companies.filter(c=>c.id!=='root');
  $('target').replaceChildren(...clients.map(c=>new Option(c.name,c.id)));
  if(selected)$('target').value=selected;
  $('directory').replaceChildren();
  for(const c of clients){
    if(!c.users.length){
      const row=$('directory').insertRow();
      row.insertCell().textContent=c.name;
      row.insertCell().textContent='Grant the first account above';
    }
    for(const u of c.users){
      const row=$('directory').insertRow();
      for(const v of [c.name,u[0],u[1],u[2]?'Active':'Revoked'])row.insertCell().textContent=v;
      row.insertCell().append(btn(u[2]?'Revoke':'Restore',()=>{
        u[2]=!u[2];
        commit((u[2]?'Restored ':'Revoked ')+u[0],c.id);
      }));
    }
  }
}
function commit(message,id){
  if(!valid()||session.id!=='root')return location.reload();
  try{localStorage.setItem(directoryKey,JSON.stringify(companies))}
  catch{alert('Changes could not be saved.');return location.reload()}
  $('result').textContent=message;
  directory(id);
}
$('newco').onsubmit=e=>{
  e.preventDefault();
  const name=$('coName').value.trim();
  if(!name||companies.some(c=>c.name.toLowerCase()===name.toLowerCase())){
    $('result').textContent='Enter a unique company name.';return;
  }
  const id='company'+companies.length;
  companies.push({id,name,users:[]});
  commit(name+' created. Grant its first account below.',id);
  $('coName').value='';
};
$('grant').onsubmit=e=>{
  e.preventDefault();
  const c=companies.find(c=>c.id===$('target').value&&c.id!=='root');
  const address=$('address').value.trim().toLowerCase(),pin=$('newCode').value.trim();
  if(!c||pin.length<4||companies.some(x=>x.users.some(u=>u[0]===address))){
    $('result').textContent='Use an unassigned email and a code of at least four characters. Restore existing accounts in the directory.';return;
  }
  c.users.push([address,pin,true]);
  commit('Granted '+address+' access to '+c.name+'.',c.id);
  $('address').value=$('newCode').value='';
};
window.addEventListener('storage',e=>{
  if(!e.key||e.key===directoryKey||(session&&e.key===recordKey(session.id)))location.reload();
});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
try{start()}catch{$('error').textContent='Enable browser storage and reopen this demo.';$('enter').disabled=true}

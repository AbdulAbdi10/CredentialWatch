// Deliberately public demo identities, never production authentication.
const directoryKey='cw3.directory';
const recordKey=id=>'cw3.staff.'+id;
function initial(){
  return [
    {id:'a',name:'Company A',users:[['manager@a.example','1111',true],['hr@a.example','1111',true]]},
    {id:'b',name:'Company B',users:[['manager@b.example','2222',true],['hr@b.example','2222',true]]},
    {id:'root',name:'Platform admin',users:[['admin@credentialwatch.example','9000',true]]}
  ];
}
function seed(id){
  const people={a:['Nora Reed','Omar Ali','Maya Lin','Isa Bell'],b:['Leo Grant','Amina Noor','Eva Stone','Daniel Cruz']}[id];
  if(!people)return [];
  return [-10,-2,0,8,21,40,80,125].map((d,i)=>[people[i%4],['CPR','First aid','Orientation','Safety training','Driver’s license'][i%5],new Date(Date.parse(iso())+(d+(id==='b'?5:0))*day).toISOString().slice(0,10)]);
}
function readCompanies(){return JSON.parse(localStorage.getItem(directoryKey))||initial()}
function authenticate(list,id,email,code){
  return list.find(c=>c.id===id&&c.users.some(u=>u[0]===email&&u[1]===code&&u[2]));
}
function valid(){
  return session && authenticate(readCompanies(),session.id,session.email,session.code);
}
function allowed(c){return c.users.filter(u=>u[2])}

process.env.DEMO_MODE='true'; process.env.API_KEY='';
const http=require('http');
const app=require(require('path').join(__dirname,'..','src','server'));
let pass=0, fail=0; const srv=http.createServer(app);
function call(path,body){return new Promise(r=>{const d=JSON.stringify(body||{});const a=srv.address();
const rq=http.request({host:'127.0.0.1',port:a.port,path,method:'POST',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(d)}},res=>{let s='';res.on('data',c=>s+=c);res.on('end',()=>r({status:res.statusCode,body:s?JSON.parse(s):{}}));});rq.write(d);rq.end();});}
function ok(n,c,d){ if(c){pass++;console.log('  PASS '+n);} else {fail++;console.log('  FAIL '+n+'  '+JSON.stringify(d));} }
(async()=>{await new Promise(r=>srv.listen(0,r));
let r=await call('/api/ask',{clientId:'brightsmile',question:'do you take new patients'});
ok('brightsmile FAQ answer', r.body.ok && /new patients/i.test(r.body.response), r.body);
r=await call('/api/ask',{clientId:'brightsmile',question:'what are your hours'});
ok('brightsmile hours', r.body.ok && /Monday/.test(r.body.response), r.body);
r=await call('/api/ask',{clientId:'nehemiah',question:'what do you do'});
ok('nehemiah different client', r.body.ok && /reentry|ministry/i.test(r.body.response), r.body);
r=await call('/api/ask',{clientId:'ghost',question:'hi'});
ok('unknown client rejected', r.status===400, r.body);
r=await call('/api/appointment',{clientId:'brightsmile',name:'Jo',email:'j@x.com',phone:'+12025550000',purpose:'Cleaning',startISO:'2026-07-06T14:00:00-04:00',endISO:'2026-07-06T14:30:00-04:00'});
ok('appointment books + confirms', r.body.ok && r.body.event.id && r.body.confirmations.email, r.body);
r=await call('/api/transfer',{clientId:'brightsmile'});
ok('transfer returns decision', r.body.ok && ('transfer' in r.body), r.body);
r=await call('/api/message',{clientId:'brightsmile',name:'Sam',phone:'+12025550000',message:'call me back'});
ok('message taken + owner alerted', r.body.ok && r.body.alertedOwner, r.body);
r=await call('/api/lead',{clientId:'brightsmile',name:'Lead',phone:'+12025550000',interest:'whitening'});
ok('lead captured', r.body.ok && r.body.captured, r.body);
r=await call('/api/hours',{clientId:'brightsmile'});
ok('hours status', r.body.ok && ('open' in r.body), r.body);
// Vapi adapter with clientId via query
r=await call('/api/vapi/tool?clientId=brightsmile',{message:{toolCalls:[{id:'c1',function:{name:'ask',arguments:'{"question":"where are you located"}'}}]}});
ok('vapi adapter injects client', r.body.results[0].toolCallId==='c1' && /Main St/.test(JSON.parse(r.body.results[0].result).response), r.body);
console.log(`\n${pass} passed, ${fail} failed`); srv.close(); process.exit(fail?1:0);
})();

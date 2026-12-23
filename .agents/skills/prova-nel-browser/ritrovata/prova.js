// 🔁 LA PARTITA DA SOLO COI BOT RITROVATA, COI PROFILI (23 dic 2026). Il js/nube.js VERO sopra un Firebase tutto finto (localStorage «__fb»): nessun
// account vero, niente rete dei profili. Orologio ×5 (sg-strumenti/veloce.js), una prova alla volta su tutto il PC (la coda di prova.js).
//   node .agents/skills/prova-nel-browser/ritrovata/prova.js http://localhost:8995/ [pr1,pr2,…]
// pr1 profilo, Trova la partita: ricarica all'asta, appena finita l'asta, a metà giornata, un attimo prima del podio e sul podio due volte:
//     una partita, gli XP, i trofei e la classifica degli allenatori UNA volta sola
// pr2 di chi è: con un altro profilo (o uscendo) la partita non compare; tornando il primo c'è ancora
// pr3 la stessa partita aperta in due schede: gli XP una volta sola, e tiene la partita l'ultima aperta
// pr4 l'ospite, con la partita a metà in un'altra scheda, salva il profilo con un ALTRO nome: ritrova la partita col nome nuovo; sul podio XP, statistiche e trofei al profilo
// pr5 l'ospite salva il profilo dopo il podio: XP e partita passano, una volta sola
// pr6 il profilo che arriva 25 s dopo (rete lenta), ricaricando prima del podio: trofei e classifica non si perdono
// pr7 l'ospite salva il profilo (con un altro nome) da un'altra scheda mentre il podio è APERTO: il podio resta, anche ricaricando; premi una volta sola
// pr8 lo stesso, ma senza ricaricare: dal podio aperto si tocca Esci
const fs=require("fs"),path=require("path"),{chromium}=require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core"),V=require("C:/Users/joetr/sg-strumenti/veloce.js");
const U=process.argv[2]||"http://localhost:8995/",QUALI=(process.argv[3]||"pr1,pr2,pr3,pr4,pr5,pr6,pr7,pr8").split(","),N=5,CODA="C:/Users/joetr/sg-strumenti/coda",dormi=ms=>new Promise(r=>setTimeout(r,ms));
let lock=null;process.on("exit",()=>{try{fs.unlinkSync(lock)}catch(e){}});const vivo=p=>{try{process.kill(p,0);return true}catch(e){return e.code==="EPERM"}};
// ---- il Firebase finto ----
const FINTO=function(){
  const K="__fb",leggi=()=>JSON.parse(localStorage.getItem(K)||'{"u":null,"d":{},"conti":{},"log":[]}'),scrivi=x=>localStorage.setItem(K,JSON.stringify(x));
  const set=(o,p,v)=>{const a=p.split(".");for(let i=0;i<a.length-1;i++){if(o[a[i]]==null||typeof o[a[i]]!=="object")o[a[i]]={};o=o[a[i]]}const k=a[a.length-1];if(v&&v.__op==="inc")o[k]=(+o[k]||0)+v.n;else if(v&&v.__op==="del")delete o[k];else if(v&&v.__op==="ora")o[k]=Date.now();else o[k]=JSON.parse(JSON.stringify(v===undefined?null:v))};
  const ut=u=>u?{uid:u,email:u+"@sg.local",toJSON(){return{uid:u}},updatePassword(){return Promise.resolve()}}:null;let ascolta=[],ora=leggi().u;
  const avvisa=()=>{const u=leggi().u;ora=u;ascolta.forEach(f=>f(ut(u)))};addEventListener("storage",e=>{if(e.key===K&&leggi().u!==ora)avvisa()});
  const snap=(id,d)=>({exists:!!d,id,data:()=>d?JSON.parse(JSON.stringify(d)):undefined}),attesa=()=>+(localStorage.getItem("__fbLento")||0);
  const doc=p=>({id:p.split("/")[1],path:p,get:()=>new Promise(r=>setTimeout(()=>r(snap(p.split("/")[1],leggi().d[p])),20+(p.startsWith("profili/")?1500+attesa():0))),
    set:(d,o)=>{const x=leggi();if(!o)x.d[p]={};x.d[p]=x.d[p]||{};for(const k in d)set(x.d[p],k,d[k]);x.log.push(["set",p,Object.keys(d)]);scrivi(x);return Promise.resolve()},
    update:d=>{const x=leggi();if(!x.d[p])return Promise.reject(new Error("not-found"));for(const k in d)set(x.d[p],k,d[k]);x.log.push(["up",p,Object.keys(d),d.xpTot&&d.xpTot.n||0,d]);scrivi(x);return Promise.resolve()},delete:()=>{const x=leggi();delete x.d[p];scrivi(x);return Promise.resolve()}});
  const q=()=>{const o={where:()=>o,orderBy:()=>o,limit:()=>o,startAfter:()=>o,startAt:()=>o,endAt:()=>o,get:()=>Promise.resolve({empty:true,docs:[],size:0,forEach(){}}),onSnapshot:()=>()=>{}};return o};
  const db={collection:c=>Object.assign(q(),{doc:i=>doc(c+"/"+i),add:()=>Promise.resolve()}),batch:()=>({set(){},update(){},delete(){},commit:()=>Promise.resolve()}),
    runTransaction:f=>Promise.resolve(f({get:r=>r.get(),set:(r,d,o)=>r.set(d,o),update:(r,d)=>r.update(d),delete:r=>r.delete()})),settings(){},enablePersistence:()=>Promise.resolve()};
  const chi=e=>e.split("@")[0],err=c=>Promise.reject(Object.assign(new Error(c),{code:c}));
  const auth={get currentUser(){return ut(leggi().u)},onAuthStateChanged(f){ascolta.push(f);setTimeout(()=>f(ut(leggi().u)),30)},signOut(){const x=leggi();x.u=null;scrivi(x);avvisa();return Promise.resolve()},
    createUserWithEmailAndPassword(e,p){const x=leggi(),u="u-"+chi(e);if(x.conti[u])return err("auth/email-already-in-use");x.conti[u]=1;x.u=u;scrivi(x);avvisa();return Promise.resolve({user:ut(u)})},
    signInWithEmailAndPassword(e){const x=leggi(),u="u-"+chi(e);if(!x.d["profili/"+u])return err("auth/invalid-credential");x.u=u;scrivi(x);avvisa();return Promise.resolve({user:ut(u)})}};
  window.firebase={apps:[],initializeApp(){return{}},auth:Object.assign(()=>auth,{EmailAuthProvider:{credential:()=>({})}}),
    firestore:Object.assign(()=>db,{FieldValue:{increment:n=>({__op:"inc",n}),delete:()=>({__op:"del"}),serverTimestamp:()=>({__op:"ora"}),arrayUnion:x=>[x],arrayRemove:()=>[]},Timestamp:{now:()=>Date.now()}})};
};
const PROF=(uid,nome)=>({uid,nome,emoji:"🙂",stat:{},creato:1,level:1,xp:0,coins:1000,prestige:0,moneteUnite:true,gettone:{g:1,e:"🦊",c:["rosso","lime"]}});
(async()=>{
 lock=path.join(CODA,Date.now()+"-"+process.pid+".lock");fs.writeFileSync(lock,"ritrovata");for(;;){const v=fs.readdirSync(CODA).filter(f=>f.endsWith(".lock")).sort().filter(f=>vivo(+f.split("-")[1].split(".")[0]));if(v[0]===path.basename(lock))break;await dormi(1500)}
 const b=await chromium.launch({channel:"msedge",headless:true,args:["--disable-gpu","--mute-audio","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows"]});let ok=0,ko=0;
 async function tel(prof){   // un telefono nuovo: i profili finti che ci sono, chi è dentro
  const ctx=await b.newContext({viewport:{width:360,height:640},isMobile:true,hasTouch:true,serviceWorkers:"block"}),X={ctx,err:[]};
  await ctx.addInitScript({content:V.testoIniziale(N,Date.now())});await ctx.addInitScript({content:"window.__botLog=[];("+FINTO+")()"});
  await ctx.route("**/*",async r=>{const u=r.request().url();if(/firebasejs/.test(u))return r.fulfill({contentType:"text/javascript",body:""});if(/firestore|identitytoolkit|firebaseio|securetoken/.test(u))return r.abort();
   if(/cuore\.|js\/net\.js/.test(u)&&/\.js/.test(u)&&!/js\/cuore\//.test(u)){const a=await r.fetch();return r.fulfill({response:a,body:(await a.text()).replace(/(BASE\s*=\s*["'])(seratagiochi\/v1\/)(["'])/,(m,x,y,z)=>x+"sgritrov"+process.pid+"/v1/"+z)})}return r.continue().catch(()=>{})});
  X.apri=async h=>{const p=await ctx.newPage();p.on("pageerror",e=>X.err.push(e.message.slice(0,160)));await p.goto(U+(h||""));return p};
  X.mem=async f=>{const p=await ctx.newPage();await p.goto(U+"css/styles.css");const v=await p.evaluate(f);await p.close();return v};
  await X.mem(`localStorage.setItem("__fb",${JSON.stringify(JSON.stringify({u:prof?"u-"+prof:null,d:{"profili/u-uno":PROF("u-uno","Prova Uno"),"profili/u-due":PROF("u-due","Prova Due")},conti:{"u-uno":1,"u-due":1},log:[]}))})`);
  X.fb=async()=>JSON.parse(await X.mem(()=>localStorage.getItem("__fb")));X.ls=k=>X.mem(`localStorage.getItem(${JSON.stringify(k)})`);return X}
 const T=p=>p.evaluate(()=>document.body.innerText.replace(/\s+/g," ")).catch(()=>"");
 const st=p=>p.evaluate(()=>{const s=window.__stFanta;return s?{f:s.fase,s:s.sessione,m:s.mazzo.length,io:s.giocatori[0].nome,cl:(s.classifica||[]).map(r=>r.nome),podio:!!s.podio,c:s.cron&&s.cron.t0}:null}).catch(()=>null);
 async function finche(f,ms,cosa){const t=Date.now();for(;;){const v=await f();if(v)return v;if(Date.now()-t>ms)throw new Error("non arriva: "+cosa);await dormi(150)}}
 const tocca=(p,re,ms)=>finche(async()=>{for(const l of await p.locator("button,.tessera,.st-tasto,[role=button]").filter({hasText:re}).all())if(await l.isVisible().catch(()=>0)&&await l.isEnabled().catch(()=>0)){try{await l.tap({timeout:1500});return 1}catch(e){}}return 0},ms||20000,"tasto "+re);
 const inHome=p=>finche(async()=>p.evaluate(()=>!!document.querySelector(".tessera")).catch(()=>0),15000,"la prima schermata");
 async function parti(p,modo,osp){if(osp)await tocca(p,/^\W*Gioca$/);await inHome(p);await tocca(p,/Mini Asta del Fanta/);await tocca(p,modo);if(/Bot/.test(modo))await tocca(p,/^\W*Comincia/);
  await finche(async()=>{const s=await st(p);return s&&s.f==="asta"},60000,"l'asta");}
 // gioca (un tocco ogni tanto) finché la condizione è vera
 async function gioca(p,cond,ms,cosa){let n=0;return finche(async()=>{const s=await st(p);if(s&&cond(s))return s;if(s&&s.f!=="fine"&&n++%4===0)await p.evaluate(()=>{const b=[...document.querySelectorAll("button")].find(x=>/Lo prendo|Rilancio|Sono pronto|Tutti pronti/.test(x.innerText)&&!x.disabled);if(b)b.click()}).catch(()=>0);return 0},ms||150000,cosa)}
 const podio=p=>finche(async()=>/La classifica finale/.test(await T(p))&&((await st(p))||{}).podio,170000,"il podio");
 const dentro=async(p,cosa)=>{const s=await finche(()=>st(p),15000,"la partita ritrovata "+cosa);return s};
 const conti=async(X,u)=>{const d=(await X.fb()).d["profili/u-"+u],l=(await X.fb()).log.filter(x=>x[1]==="profili/u-"+u),g=(d.giocato||{}).astafanta||{},s=(d.stat||{}).astafanta||{},a=(d.allenatori||{}).astafanta;
  return{p:g.p||0,v:g.v||0,s:g.s||0,sec:g.t||0,xp:d.xpTot||0,coins:d.coins,xpPartita:l.filter(x=>x[3]&&!x[2].some(k=>/trofei|premi/i.test(k))).map(x=>x[3]),xpTrofei:l.filter(x=>x[3]&&x[2].some(k=>/trofei|premi/i.test(k))).map(x=>x[3]),trofei:l.filter(x=>x[2].some(k=>/astafanta\.ultimaPartitaTrofei/.test(k))).length,ultima:s.ultimaPartitaTrofei||null,all:a?a.n:0,doppi:l.flatMap(x=>x[2].filter(k=>/^premiTrofei/.test(k))).filter((k,i,t)=>t.indexOf(k)!==i),figurine:Object.keys(s).filter(k=>/^(al_|pk)/.test(k)).length}};
 const una=(c,cosa,o)=>{const m=[];o=o||{};if(c.p!==1)m.push("partite "+c.p);if(c.v+c.s!==1)m.push("vinte+perse "+(c.v+c.s));if(!(c.xp>0))m.push("niente XP");if(!o.ospite&&c.xpPartita.length!==1)m.push("XP della partita dati "+c.xpPartita.length+" volte");if(c.doppi.length)m.push("premi dello stesso trofeo due volte: "+c.doppi);if(o.trofei!==0&&c.trofei!==1)m.push("trofei salvati "+c.trofei+" volte");if(o.all!=null&&c.all!==o.all)m.push("allenatori "+c.all+" partite invece di "+o.all);if(c.figurine)m.push("figurine da solo coi Bot");if(m.length)throw new Error(cosa+": "+m.join(", ")+" "+JSON.stringify(c));return JSON.stringify(c)};
 const P={
  async pr1(){const X=await tel("uno");let p=await X.apri();await parti(p,/Trova la partita/);const s0=await gioca(p,s=>s.m<=16,90000,"4 calciatori");
   await p.reload();let s=await dentro(p,"all'asta");if(s.s!==s0.s||s.m>s0.m)throw new Error("all'asta un'altra partita "+JSON.stringify([s0,s]));
   await gioca(p,s=>s.f==="fine",170000,"la fine dell'asta");await p.reload();s=await dentro(p,"appena finita l'asta");if(s.f!=="fine")throw new Error("si è tornati all'asta: "+s.f);const c1=await conti(X,"uno");
   await dormi(6000);await p.reload();const s2=await dentro(p,"a metà giornata");if(s2.cl.join()!==s.cl.join())throw new Error("la classifica è cambiata");
   const c2=await conti(X,"uno");if(c2.trofei)throw new Error("trofei prima del podio");await podio(p);await p.reload();await podio(p);await dormi(1500);await p.reload();await podio(p);await dormi(2500);const c=await conti(X,"uno");
   return una(c,"alla fine",{all:1})+(X.err.length?" ERRORI "+X.err.join("|"):"")},
  async pr2(){const X=await tel("uno");let p=await X.apri();await parti(p,/Gioca coi Bot/);const s0=await gioca(p,s=>s.m<=18,60000,"2 calciatori");await p.close();
   const chi=u=>X.mem(`(()=>{const x=JSON.parse(localStorage.getItem("__fb"));x.u=${JSON.stringify(u)};localStorage.setItem("__fb",JSON.stringify(x));if(!x.u)localStorage.removeItem("sg-ultimo-profilo")})()`);
   await chi("u-due");p=await X.apri();await inHome(p);await dormi(1500);if(await st(p))throw new Error("la partita di Prova Uno compare a Prova Due");if(/scaduta|di nuovo nella tua/.test(await T(p)))throw new Error("un avviso della partita di un altro");await p.close();
   await chi(null);p=await X.apri();await tocca(p,/^\W*Gioca$/);await inHome(p);await dormi(1500);if(await st(p))throw new Error("la partita compare a un ospite nuovo");await p.close();
   await chi("u-uno");p=await X.apri();const s=await dentro(p,"dal suo padrone");if(s.s!==s0.s)throw new Error("un'altra partita");await p.close();
   // uscito dal profilo mentre la partita è sul telefono, poi rientrato col secondo e finito una sua partita: quella di prima si butta
   const d=await conti(X,"due");if(d.p||d.xp)throw new Error("punti a Prova Due: "+JSON.stringify(d));return "a Prova Due e a un ospite niente, a Prova Uno sì (mazzo "+s.m+")"},
  async pr3(){const X=await tel("uno");let p=await X.apri();await parti(p,/Gioca coi Bot/);await gioca(p,s=>s.m<=9,170000,"quasi fine asta");const q=await X.apri();const sq=await dentro(q,"nella seconda scheda"),sp=await st(p);if(sq.s!==sp.s)throw new Error("partite diverse");
   await Promise.all([gioca(p,s=>s.f==="fine",120000,"fine asta 1"),gioca(q,s=>s.f==="fine",120000,"fine asta 2")]);await dormi(800);const c1=await conti(X,"uno");if(c1.xpPartita.length!==1||c1.p!==1)throw new Error("XP dati "+c1.xpPartita.length+" volte, partite "+c1.p);
   await p.close();await dormi(1500);await q.reload();const s=await dentro(q,"dopo aver chiuso la prima");if(s.f!=="fine")throw new Error("persa");await podio(q);await dormi(2500);return una(await conti(X,"uno"),"alla fine",{all:0})},
  async pr4(){const X=await tel(null);let p=await X.apri();await parti(p,/Trova la partita/,1);const s0=await gioca(p,s=>s.m<=17,90000,"3 calciatori");
   // (la partita resta aperta in una scheda; nell'altra, aperta dal link di un altro gioco, salva il profilo)
   const p0=p;p=await X.apri("#gioco=prezzo");await finche(async()=>/Come giocate|Indovina/.test(await T(p)),15000,"Indovina il Prezzo");await dormi(1500);await p.locator("button").first().tap();await inHome(p);await tocca(p,/^\W*Profilo/);await tocca(p,/Salva il tuo profilo/);
   await p.locator(".bp-salva-ospite input[name=username]").fill("Nome Nuovo");await p.locator(".bp-salva-ospite input[type=password]").fill("finta-di-prova");await tocca(p,/Salva il profilo/);await finche(async()=>(await X.fb()).u==="u-nome-nuovo",15000,"il profilo");await dormi(1500);
   await p0.close();await p.close();p=await X.apri();const s=await dentro(p,"dopo aver salvato il profilo");if(s.s!==s0.s)throw new Error("un'altra partita");if(s.io!=="Nome Nuovo")throw new Error("al tavolo mi chiamo ancora «"+s.io+"»");
   await podio2(p);await dormi(2500);return una(await conti(X,"nome-nuovo"),"alla fine",{all:1})+(X.err.length?" ERRORI "+X.err.join("|"):"")},
  async pr5(){const X=await tel(null);let p=await X.apri();await parti(p,/Gioca coi Bot/,1);await podio2(p);await dormi(1500);const o=JSON.parse(await X.ls("sg-ospite"));await p.reload();await podio(p);await dormi(1000);const o2=JSON.parse(await X.ls("sg-ospite"));
   if(o.xpTot!==o2.xpTot||o2.giocato.astafanta.p!==1)throw new Error("ricaricando sul podio da ospite: "+JSON.stringify([o,o2]));await tocca(p,/Esci/);await inHome(p);await tocca(p,/^\W*Profilo/);await tocca(p,/Salva il tuo profilo/);
   await p.locator(".bp-salva-ospite input[type=password]").fill("finta-di-prova");await tocca(p,/Salva il profilo/);const f=await finche(async()=>{const x=await X.fb();return x.u&&x.d["profili/"+x.u]&&x},15000,"il profilo");await dormi(1000);await p.reload();await inHome(p);await dormi(1500);
   if(await st(p))throw new Error("la partita finita ricompare");const c=await conti(X,f.u.slice(2));if(c.xp!==o.xpTot)throw new Error("XP "+o.xpTot+" → "+c.xp);return una(c,"nel profilo",{ospite:1,trofei:0})},
  async pr7(o){const X=await tel(null);let p=await X.apri();await parti(p,/Trova la partita/,1);await podio2(p);await dormi(2500);const osp=JSON.parse(await X.ls("sg-ospite")),prima=await st(p);
   const q=await X.apri("#gioco=prezzo");await finche(async()=>/Come giocate|Indovina/.test(await T(q)),15000,"Indovina il Prezzo");await dormi(1500);await q.locator("button").first().tap();await inHome(q);await tocca(q,/^\W*Profilo/);await tocca(q,/Salva il tuo profilo/);
   await q.locator(".bp-salva-ospite input[name=username]").fill("Nome Nuovo");await q.locator(".bp-salva-ospite input[type=password]").fill("finta-di-prova");await tocca(q,/Salva il profilo/);await finche(async()=>(await X.fb()).u==="u-nome-nuovo",15000,"il profilo");await dormi(2500);
   if(!/La classifica finale/.test(await T(p)))throw new Error("il podio è sparito dalla prima scheda: "+(await T(p)).slice(0,120));await p.bringToFront();await dormi(800);await p.screenshot({path:"D:/SG-ospite-tiktok/rit-pr7-podio.jpg",type:"jpeg"});await q.close();
   const c0=await conti(X,"nome-nuovo");
   if(!(o&&o.esci)){await p.reload();await podio(p);await dormi(2500);const s=await st(p);if(s.s!==prima.s)throw new Error("un'altra partita");await p.screenshot({path:"D:/SG-ospite-tiktok/rit-pr7-dopo.jpg",type:"jpeg"});await p.reload();await podio(p);await dormi(2500)}
   await tocca(p,/Esci/);await inHome(p);await dormi(1500);const c=await conti(X,"nome-nuovo");if(c.xp-c.xpTrofei.reduce((a,b)=>a+b,0)!==osp.xpTot)throw new Error("XP dell'ospite "+osp.xpTot+", nel profilo "+c.xp+" (trofei "+c.xpTrofei+")");
   if(c.trofei>1||c.all>1)throw new Error("contati due volte "+JSON.stringify(c));await p.reload();await inHome(p);await dormi(1000);if(await st(p))throw new Error("la partita finita ricompare");
   return "prima "+c0.trofei+"/"+c0.all+" · "+una(c,"nel profilo",{ospite:1,trofei:0})+(X.err.length?" ERRORI "+[...new Set(X.err)].join("|"):"")},
  async pr8(){return P.pr7({esci:1})},
  async pr6(){const X=await tel("uno");let p=await X.apri();await parti(p,/Trova la partita/);await gioca(p,s=>s.f==="fine",170000,"la fine dell'asta");
   await finche(async()=>/9\d'|FISCHIO|ULTIMI/.test(await T(p)),150000,"il 90'");await X.mem(()=>localStorage.setItem("__fbLento","25000"));await p.reload();await podio(p);await dormi(9000);return una(await conti(X,"uno"),"col profilo lento",{all:1})}
 };
 async function podio2(p){await gioca(p,s=>s.f==="fine",200000,"la fine dell'asta");await podio(p)}
 for(const k of QUALI){const t=Date.now();let r;try{r=await P[k]();ok++;console.log(k+" OK · "+r+" ("+Math.round((Date.now()-t)/1000)+" s)")}catch(e){ko++;console.log(k+" NO · "+e.message.slice(0,600)+" ("+Math.round((Date.now()-t)/1000)+" s)");
   let i=0;for(const c of b.contexts())for(const p of c.pages())await p.screenshot({path:"D:/SG-ospite-tiktok/rit-"+k+"-"+(++i)+".jpg",type:"jpeg"}).catch(()=>0)}for(const c of b.contexts())await c.close().catch(()=>0)}
 console.log("— "+ok+" OK, "+ko+" NO");await b.close();try{fs.unlinkSync(lock)}catch(e){}process.exit()})();

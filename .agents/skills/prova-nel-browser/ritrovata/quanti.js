// ⚽ LA MINI ASTA IN TANTI, DALL'ASTA AL PODIO, A 360 (23 dic 2026, terzo giro): foto e misure (scritte tagliate, fuori dallo schermo, sotto i tasti).
//   node .agents/skills/prova-nel-browser/ritrovata/quanti.js http://localhost:8995/ on12,on11,qui2,qui12 [cartella foto] [LxA]
// onN = le schermate dell'online (io + N-1 Bot coi nomi lunghi); quiN = «Su questo telefono» in N (offrono da soli, come i Bot)
const fs=require("fs"),path=require("path"),{chromium}=require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core"),V=require("C:/Users/joetr/sg-strumenti/veloce.js");
const U=process.argv[2]||"http://localhost:8995/",CASI=(process.argv[3]||"on12,on11,qui2,qui12").split(","),DOVE=process.argv[4]||"D:/SG-ospite-tiktok/foto/quanti",[L,A]=(process.argv[5]||"360x640").split("x").map(Number),VEL=4;
const CODA="C:/Users/joetr/sg-strumenti/coda",dormi=ms=>new Promise(r=>setTimeout(r,ms)),vivo=p=>{try{process.kill(p,0);return true}catch(e){return e.code==="EPERM"}};let lock=null;process.on("exit",()=>{try{fs.unlinkSync(lock)}catch(e){}});
const NOMI=["Massimilianoooo1","Mariagiovannaaaa","Pierfrancesco_99","Wanda","Giovambattista M","Leo","Domenico Cimaros","Alessandra_Mazza","Ugo","Mariacristina 88","Gianmarco","Annamaria Gommam"];
const TAGLI=()=>{const o=[],W=innerWidth,H=innerHeight,vede=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n);if(c.visibility==="hidden"||+c.opacity<.35)return 0}return 1};
 for(const e of document.querySelectorAll("body *")){if(![...e.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim())||e.closest(".fx,.emo,.emoji,.st-ticker,.st-tk-scorre"))continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>H||r.right<0||r.left>W||!vede(e))continue;
  const cs=getComputedStyle(e),t=e.textContent.trim().replace(/\s+/g," ").slice(0,40),R=document.createRange();R.selectNodeContents(e);const q=R.getBoundingClientRect(),cl="."+String(e.className).slice(0,26);
  let sc=0;for(let n=e;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n);if(/auto|scroll/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+2)sc=1}
  if(cs.overflowX!=="visible"&&e.scrollWidth>e.clientWidth+1)o.push("tagliata «"+t+"» "+e.scrollWidth+">"+e.clientWidth+" "+cl);
  else if(q.right>W+1||q.left<-1)o.push("fuori di lato «"+t+"» "+Math.round(q.left)+"…"+Math.round(q.right)+" "+cl);
  else if(!sc&&q.bottom>H+2)o.push("fuori sotto «"+t+"» "+Math.round(q.bottom)+" "+cl);
  else if(!sc){const x=q.left+q.width/2,y=q.top+q.height/2,s=document.elementFromPoint(x,y),b=s&&s.closest("button,.btn");if(b&&!b.contains(e)&&!e.contains(b)&&cs.pointerEvents!=="none")o.push("sotto un tasto «"+t+"» ("+b.innerText.trim().slice(0,20)+") "+cl)}
  const f=parseFloat(cs.fontSize);if(f>40&&!/GOL|PARATA/.test(t))o.push("grande «"+t+"» "+f+"px "+cl)}
 const S=document.scrollingElement;if(S.scrollHeight>H+2)o.push("la pagina scorre "+S.scrollHeight+">"+H);return[...new Set(o)]};
(async()=>{lock=path.join(CODA,Date.now()+"-"+process.pid+".lock");fs.writeFileSync(lock,"quanti");for(;;){const v=fs.readdirSync(CODA).filter(f=>f.endsWith(".lock")).sort().filter(f=>vivo(+f.split("-")[1].split(".")[0]));if(v[0]===path.basename(lock))break;await dormi(1500)}
 const b=await chromium.launch({channel:"msedge",headless:true,args:["--disable-gpu","--mute-audio","--disable-background-timer-throttling","--disable-renderer-backgrounding"]});
 for(const caso of CASI){const N=+caso.replace(/\D/g,""),qui=/^qui/.test(caso),dir=DOVE+"/"+caso;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});const t0=Date.now(),visti={},righe=[];
  const ctx=await b.newContext({viewport:{width:L,height:A},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:"block"});
  await ctx.addInitScript({content:V.testoIniziale(VEL,Date.now())});await ctx.addInitScript(n=>{window.__botLog=[];window.__NN=n},NOMI);
  await ctx.route("**/*",async r=>{const u=r.request().url();if(/firestore|identitytoolkit|firebaseio|securetoken/.test(u))return r.abort();
   if(/js\/games\/asta\.js/.test(u)){const x=await r.fetch();let t=await x.text();const una=(a,c)=>{if(t.split(a).length!==2)throw new Error("toppa "+a);t=t.replace(a,()=>c)};
    una('prendiBotFanta(3, nomiInPartita(st)).forEach(function (b) { st.giocatori.push(nuovoBotFanta(b, "bot-" + b.id)); });','{prendiBotFanta('+(N-1)+', nomiInPartita(st)).forEach(function (b,i) { var gg=nuovoBotFanta(b, "bot-" + b.id);gg.nome=window.__NN[i+1];st.giocatori.push(gg); });}');
    una('if (window.__botLog) window.__stFanta = st;   // (solo per le prove)','window.__stFanta=st;if(!(t.impostazioni&&t.impostazioni.modo==="bot")){var LB=prendiBotFanta(8,[]);st.giocatori=st.giocatori.map(function(g,i){return Object.assign(nuovoBotFanta(LB[i%LB.length]),{nome:g.nome,omino:g.omino})})}');
    return r.fulfill({response:x,body:t})}return r.continue().catch(()=>{})});
  const p=await ctx.newPage();p.on("pageerror",e=>righe.push("ERRORE "+e.message.slice(0,200)));let nf=0,ult=0,chiave="";
  const foto=async c=>{await p.screenshot({path:dir+"/"+String(++nf).padStart(3,"0")+"-"+c.replace(/[^\w]+/g,"_").slice(0,30)+".jpg",type:"jpeg",quality:82}).catch(()=>0);const l=await p.evaluate(TAGLI).catch(()=>[]);for(const x of l){const k=x.replace(/\d+/g,"#");if(!visti[k]){visti[k]=1;righe.push(String(nf).padStart(3,"0")+" "+c.slice(0,14)+" · "+x)}}};
  const tocca=async(re,ms)=>{const f=Date.now()+(ms||20000);while(Date.now()<f){for(const l of await p.locator("button,.tessera,[role=button]").filter({hasText:re}).all())if(await l.isVisible().catch(()=>0)&&await l.isEnabled().catch(()=>0)){try{await l.tap({timeout:1200});return 1}catch(e){}}await dormi(120)}throw new Error("manca il tasto "+re)};
  try{
   await p.goto(U);await p.waitForSelector("input");await p.locator("input").first().fill(NOMI[0]);await tocca(/^\W*Gioca$/);await p.waitForSelector(".tessera");
   if(!qui){await tocca(/Mini Asta del Fanta/);await tocca(/Gioca coi Bot/);await tocca(/^\W*Comincia/)}
   else await p.evaluate(n=>{const g=SGCuore.giocoDa("astafanta");SGCuore.avviaPartita(g,n,{formato:"fanta",modo:"telefono"},{modo:"telefono"})},NOMI.slice(0,N));
   let fine=0,passi={};const max=Date.now()+420000;
   while(!fine&&Date.now()<max){const s=await p.evaluate(()=>{const s=window.__stFanta,b=[...document.querySelectorAll("button")].filter(x=>{const r=x.getBoundingClientRect();return r.width>3&&!x.disabled}).map(x=>x.innerText.replace(/\s+/g," ").trim());return{f:s?s.fase||"":"",n:s&&s.mazzo?s.mazzo.length:0,t:document.body.innerText.replace(/\s+/g," ").slice(0,60),b}}).catch(()=>null);if(!s){await dormi(200);continue}
    const tit=(s.t.match(/La classifica delle rose|La pagella|Le pagelle|La classifica finale|I titoli della serata|Fine partita|FISCHIO|ZONA CESARINI|Scambi|GOL DELLA GIORNATA/)||[s.f||"altro"])[0],k=tit;
    if(k!==chiave){chiave=k;await dormi(500);await foto(k);ult=Date.now()}else if(Date.now()-ult>(s.f==="asta"||/^asta|esito/.test(k)?9000:1500)){ult=Date.now();await foto(k)}
    const premi=re=>s.b.some(x=>re.test(x));
    if(/podio|finale/.test(k)&&premi(/Esci|Avanti|Gioca ancora|Un'altra partita/)||/titoli|Fine partita/i.test(k)){if(!passi[k]){passi[k]=1;await dormi(2500);await foto(k+"_ferma")}}
    if(premi(/Fine partita|Gioca ancora|Rivincita|Nuova partita|Rigioca/)&&(!qui||/Gioca ancora|Rivincita|Nuova partita|Rigioca/.test(s.b.join()))&&!s.b.some(x=>/^Avanti|Classifica finale/.test(x))){await dormi(1500);await foto("FINE");righe.push("tasti alla fine: "+s.b.join(" | ").slice(0,300));fine=1;break}
    const da=[/Fine scambi/,/Tutti pronti|Sono pronto/,/^\W*(Comincia|Inizia|Si comincia|Via)\b/,/Classifica finale/,/^Avanti/].find(premi);
    if(da&&Date.now()-(passi["t"+da]||0)>(/Avanti/.test(da)?2600:1200)){passi["t"+da]=Date.now();await foto("prima_"+String(da).slice(1,12));const l=p.locator("button").filter({hasText:da});for(const z of await l.all())if(await z.isVisible().catch(()=>0)){await z.tap({timeout:900}).catch(()=>0);break}}
    if(!qui&&s.f==="asta"&&Math.random()<.25)await p.evaluate(()=>{const b=[...document.querySelectorAll("button")].find(x=>/Lo prendo|Rilancio/.test(x.innerText)&&!x.disabled);if(b)b.click()}).catch(()=>0);
    await dormi(120)}
   if(!fine){righe.push("TEMPO SCADUTO su "+chiave);await foto("SCADUTO")}
   if(!qui)for(const re of[/Le pagelle/,/premi della giornata/]){try{await tocca(re,3000);await dormi(1200);await foto("dal_podio_"+String(re).slice(1,8));await p.evaluate(()=>{const S=[...document.querySelectorAll("*")].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+4);S.forEach(e=>e.scrollTop=1e5)});await dormi(500);await foto("dal_podio_giu");await tocca(/Chiudi|✕|Podio|Indietro|^‹|Torna/,2500)}catch(e){righe.push(e.message)}}
  }catch(e){righe.push("CADUTO "+e.message.slice(0,300));await foto("CADUTO")}
  console.log("== "+caso+" "+L+"x"+A+" · "+nf+" foto · "+Math.round((Date.now()-t0)/1000)+" s\n  "+righe.join("\n  "));await ctx.close()}
 await b.close();try{fs.unlinkSync(lock)}catch(e){}process.exit()})();

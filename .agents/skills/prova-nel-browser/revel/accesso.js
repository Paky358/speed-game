// 🔑 PROVE DELL ACCESSO CHE NON SI PERDE (29 nov 2026, novità v475), sull app vera COSTRUITA (dist/) servita in locale.
// Accesso FINTO e TUTTE le risposte di Google finte: Firebase vero non si tocca mai. Nessun account vero.
// Prima: bash costruisci-versione-online.sh, poi un server statico su dist/ (porta 8977, o PORTA=…), poi:
//   "C:\Program Files\nodejs\node.exe" .agents/skills/prova-nel-browser/revel/accesso.js
// Controlla: Google 503/500/429 all apertura = niente password (la copia di riserva); password cambiata = fuori davvero;
// «Esci» = fuori e copia buttata; il modulo per i portachiavi; «Hai già Revel House?» col codice nel browser, mai nell app installata.
// 11 (13 dic 2026): la password cambiata da fuori (attrezzo del proprietario o un altro telefono) su un telefono che aveva quella
// dell app: la vecchia fallisce, Bentornato, la nuova scritta a mano fa entrare e la vecchia si scorda (Profilo «Cambia la password»).
// 10 (7 dic 2026): il giorno dopo, il link di un amico da dentro, il profilo senza password che rientra da solo, «Esci» e poi «Rientra come…» / «Entra come…».
// Le foto vanno in FOTO (di partenza D:/SG-revel-prove/accesso).
const { chromium } = require("C:/Users/joetr/sg-strumenti/node_modules/playwright-core");
const KEY = "AIzaSyCxCbBMyn8Y_Xjfl2raDwGw-YmfgVeZj4g", FB = "firebase:authUser:" + KEY + ":[DEFAULT]";
const PORTA = process.env.PORTA || "8977", URL0 = "http://127.0.0.1:" + PORTA + "/";
const LOOKUP_OK = { status: 200, contentType: "application/json", body: JSON.stringify({ kind: "identitytoolkit#GetAccountInfoResponse", users: [{ localId: "uidprova", email: "prova@sg.local", providerUserInfo: [{ providerId: "password", email: "prova@sg.local", federatedId: "prova@sg.local", rawId: "prova@sg.local" }], passwordUpdatedAt: 1, validSince: "1", lastLoginAt: "1", createdAt: "1" }] }) };
const TOKEN_OK = { status: 200, contentType: "application/json", body: JSON.stringify({ access_token: "nuovo", expires_in: "3600", token_type: "Bearer", refresh_token: "finto-refresh", id_token: "nuovo", user_id: "uidprova", project_id: "768605679598" }) };
const err = (code, msg) => ({ status: code, contentType: "application/json", body: JSON.stringify({ error: { code, message: msg, status: "X", errors: [{ message: msg }] } }) });
const SIGNIN_OK = { status: 200, contentType: "application/json", body: JSON.stringify({ kind: "identitytoolkit#VerifyPasswordResponse", localId: "uidprova", email: "prova@sg.local", displayName: "", idToken: "nuovo", registered: true, refreshToken: "finto-refresh", expiresIn: "3600" }) };
let LOOKUP = LOOKUP_OK, TOKEN = TOKEN_OK, SIGNIN = SIGNIN_OK, ACCESSI = 0;
const FOTO = process.env.FOTO || "D:/SG-revel-prove/accesso"; try { require("fs").mkdirSync(FOTO, { recursive: true }); } catch (e) {}
const esiti = []; let ok = true;
function controlla(nome, cond, info) { esiti.push((cond ? "✅ " : "❌ ") + nome + (info ? "  · " + info : "")); if (!cond) ok = false; ULTIMO = nome; T_ULTIMO = Date.now(); if (process.env.PASSO) console.log(esiti[esiti.length - 1]); }
// ⏱ (7 dic 2026) il guardiano: se per 90 s nessun controllo va avanti, dice dov'era e chiude (prima restava appesa per ore)
let ULTIMO = "(inizio)", T_ULTIMO = Date.now();
const GUARDIANO = setInterval(() => { if (Date.now() - T_ULTIMO > 90000) { console.log(esiti.join("\n")); console.log("❗ FERMA da 90 s dopo: " + ULTIMO); process.exit(2); } }, 5000);
async function rispondi(route, r) { if (r === "abort") return route.abort("internetdisconnected"); return route.fulfill(r); }
async function stato(p) {
  return p.evaluate(() => ({
    pwd: [...document.querySelectorAll("input[type=password]")].some(i => i.offsetParent),
    testo: document.body.innerText.replace(/\s+/g, " ").slice(0, 80),
    riserva: !!localStorage.getItem("sg-accesso-riserva"),
    app: (document.querySelector(".bp-app-cod") || {}).textContent || "",
    modulo: !!document.querySelector("form.bp-modulo input[type=password][name=password]"),
    nascosto: !!document.querySelector("form.bp-modulo .bp-nome-nascosto[autocomplete=username]")
  }));
}
async function salvato(p) {
  return p.evaluate(FB => new Promise(ok => { const q = indexedDB.open("firebaseLocalStorageDb", 1); q.onupgradeneeded = () => { try { q.result.createObjectStore("firebaseLocalStorage", { keyPath: "fbase_key" }); } catch (e) {} };
    q.onsuccess = () => { const g = q.result.transaction("firebaseLocalStorage").objectStore("firebaseLocalStorage").get(FB); g.onsuccess = () => { q.result.close(); ok(!!g.result); }; }; }), FB);
}
async function nuovo(b, opz) {
  const ctx = await b.newContext(Object.assign({ viewport: { width: 380, height: 760 } }, opz || {}));
  await ctx.route(/identitytoolkit\.googleapis\.com\/v1\/accounts:lookup/, r => rispondi(r, LOOKUP));
  await ctx.route(/securetoken\.googleapis\.com/, r => rispondi(r, TOKEN));
  await ctx.route(/identitytoolkit\.googleapis\.com\/v1\/accounts:signInWithPassword/, r => { ACCESSI++; return rispondi(r, typeof SIGNIN === "function" ? SIGNIN(r.request()) : SIGNIN); });
  await ctx.route(/firebaseapp\.com|getProjectConfig|recaptchaConfig|firestore\.googleapis\.com|hivemq|emqx|ably\.(io|com)/, r => r.abort());
  const p = await ctx.newPage(); p.on("pageerror", e => console.log("   ERRORE pagina: " + e.message.slice(0, 160)));
  return { ctx, p };
}
async function mettiAccesso(p) {
  await p.goto(URL0);
  await p.evaluate(([FB, KEY]) => new Promise(ok => {
    localStorage.setItem("sg-ultimo-profilo", JSON.stringify({ nome: "Prova" }));
    const u = { uid: "uidprova", email: "prova@sg.local", emailVerified: false, isAnonymous: false, providerData: [{ providerId: "password", uid: "prova@sg.local", email: "prova@sg.local", displayName: null, phoneNumber: null, photoURL: null }],
      stsTokenManager: { refreshToken: "finto-refresh", accessToken: "finto-access", expirationTime: Date.now() + 3e6 }, createdAt: "1", lastLoginAt: "1", apiKey: KEY, appName: "[DEFAULT]" };
    const q = indexedDB.open("firebaseLocalStorageDb", 1);
    q.onupgradeneeded = () => { try { q.result.createObjectStore("firebaseLocalStorage", { keyPath: "fbase_key" }); } catch (e) {} };
    q.onsuccess = () => { const tx = q.result.transaction("firebaseLocalStorage", "readwrite"); tx.objectStore("firebaseLocalStorage").put({ fbase_key: FB, value: u }); tx.oncomplete = () => { q.result.close(); ok(); }; };
  }), [FB, KEY]);
}
const apri = async (p, ms) => { await p.reload(); await p.waitForTimeout(ms || 9000); return stato(p); };

(async () => {
  const b = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu"] });
  // 1. apertura normale: dentro, e il telefono si tiene la copia
  let { ctx, p } = await nuovo(b);
  LOOKUP = LOOKUP_OK; TOKEN = TOKEN_OK;
  await mettiAccesso(p);
  let s = await apri(p);
  controlla("apertura normale: dentro", !s.pwd, s.testo);
  controlla("la copia di riserva c'è", s.riserva);
  // 2. Google col guasto (503) all'apertura: Firebase butta fuori, la copia lo riporta dentro (senza password)
  LOOKUP = err(503, "UNAVAILABLE");
  s = await apri(p, 12000);
  controlla("Google 503 all'apertura: NIENTE password", !s.pwd, s.testo);
  controlla("Google 503: l'accesso è di nuovo al suo posto", await salvato(p));
  // 3. Google torna a posto: si riapre ed è tutto normale
  LOOKUP = LOOKUP_OK;
  s = await apri(p);
  controlla("Google di nuovo a posto: dentro", !s.pwd, s.testo);
  // 4. troppe richieste (429) sul rinnovo, col lasciapassare scaduto
  await p.evaluate(([FB]) => new Promise(ok => { const q = indexedDB.open("firebaseLocalStorageDb", 1); q.onsuccess = () => { const st = q.result.transaction("firebaseLocalStorage", "readwrite").objectStore("firebaseLocalStorage"); const g = st.get(FB); g.onsuccess = () => { const v = g.result; v.value.stsTokenManager.expirationTime = Date.now() - 1000; st.put(v).onsuccess = () => ok(); }; }; }), [FB]);
  TOKEN = err(429, "TOO_MANY_ATTEMPTS_TRY_LATER");
  s = await apri(p, 12000);
  controlla("rinnovo con 429: NIENTE password", !s.pwd, s.testo);
  TOKEN = TOKEN_OK;
  // 5. niente rete quando si chiede a Google con la copia
  LOOKUP = err(500, "INTERNAL_ERROR"); TOKEN = "abort";
  await p.evaluate(() => sessionStorage.clear());
  s = await apri(p, 12000);
  controlla("Google 500 e poi niente rete: NIENTE password", !s.pwd, s.testo);
  controlla("…e l'accesso è rimesso per la prossima apertura", await salvato(p));
  LOOKUP = LOOKUP_OK; TOKEN = TOKEN_OK;
  s = await apri(p);
  controlla("dopo, con la rete: dentro", !s.pwd, s.testo);
  // 6. password cambiata su un altro telefono: l'accesso non vale più → fuori davvero (password), e la copia sparisce
  LOOKUP = err(400, "TOKEN_EXPIRED"); TOKEN = err(400, "TOKEN_EXPIRED");
  await p.evaluate(() => sessionStorage.clear());
  s = await apri(p, 12000);
  controlla("password cambiata: chiede la password", s.pwd, s.testo);
  controlla("password cambiata: copia buttata", !s.riserva);
  controlla("Bentornato: nome e password in un modulo (portachiavi)", s.modulo && s.nascosto);
  await ctx.close();
  // 7. «Esci» apposta: niente copia, si esce davvero
  ({ ctx, p } = await nuovo(b)); LOOKUP = LOOKUP_OK; TOKEN = TOKEN_OK;
  await mettiAccesso(p); s = await apri(p);
  await p.evaluate(() => SGNube.esci());
  await p.waitForTimeout(1500);
  s = await apri(p, 8000);
  controlla("dopo «Esci»: fuori davvero", s.pwd, s.testo);
  controlla("dopo «Esci»: copia buttata", !s.riserva);
  await ctx.close();
  // 8. link della Sala aperto nel browser senza accesso: «Hai già Revel House?» col codice
  ({ ctx, p } = await nuovo(b));
  await p.goto(URL0 + "#sala=ABCD"); await p.waitForTimeout(9000);
  s = await stato(p);
  controlla("link nel browser: riquadro «Hai già l'app?» col codice", s.app === "ABCD", s.app || s.testo);
  // 🚪 (7 dic 2026, ingresso facile) il primo ingresso non chiede la password: nome già scritto e «▶ Gioca»
  controlla("ingresso: nome e «▶ Gioca», niente password", await p.evaluate(() => !!document.querySelector(".bp-ingresso input.bp-ing-nome") && !!document.querySelector(".bp-gioca") && ![...document.querySelectorAll("input[type=password]")].some(i => i.offsetParent)));
  const dentro = () => p.evaluate(() => { const r = document.querySelector(".bp-app").getBoundingClientRect(), nm = document.querySelector(".bp-ing-nome").getBoundingClientRect(), pi = document.querySelector(".piede").getBoundingClientRect(), t = document.querySelector(".bp-ing-testa").getBoundingClientRect(); return t.top >= 0 && r.top >= 0 && nm.bottom <= pi.top + 1 && pi.bottom <= innerHeight + 1; });
  const vede = await dentro();
  controlla("riquadro e tasto dentro lo schermo (380x760)", vede);
  await p.screenshot({ path: FOTO + "/link-browser.png" });
  await p.setViewportSize({ width: 360, height: 640 }); await p.waitForTimeout(500);
  const vede2 = await dentro();
  controlla("riquadro e tasto dentro lo schermo (360x640)", vede2);
  await p.screenshot({ path: FOTO + "/link-browser-piccolo.png" });
  // «🔑 Ho già un profilo»: anche lì il riquadro e il modulo
  await p.click(".bp-gia-grande"); await p.waitForTimeout(600);
  s = await stato(p);
  controlla("Entra: riquadro col codice e modulo", s.app === "ABCD" && s.modulo, s.testo);
  await ctx.close();
  // 9. lo stesso link nell'app installata: niente riquadro
  ({ ctx, p } = await nuovo(b));
  await p.addInitScript(() => { const m = window.matchMedia.bind(window); window.matchMedia = q => /standalone/.test(q) ? { matches: true, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} } : m(q); });
  await p.goto(URL0 + "#sala=ABCD"); await p.waitForTimeout(9000);
  s = await stato(p);
  controlla("nell'app installata: niente riquadro", !s.app, s.testo);
  await ctx.close();
  // 10. (7 dic 2026, il profilo ricordato) il giorno dopo, il link di un amico, il profilo senza password, «Esci» e poi «Entra come…»
  ({ ctx, p } = await nuovo(b)); LOOKUP = LOOKUP_OK; TOKEN = TOKEN_OK;
  await mettiAccesso(p); s = await apri(p);
  await p.evaluate(([FB]) => new Promise(ok => { const q = indexedDB.open("firebaseLocalStorageDb", 1); q.onsuccess = () => { const st = q.result.transaction("firebaseLocalStorage", "readwrite").objectStore("firebaseLocalStorage"); const g = st.get(FB); g.onsuccess = () => { const v = g.result; v.value.stsTokenManager.expirationTime = Date.now() - 86400000; st.put(v).onsuccess = () => ok(); }; }; }), [FB]);
  const ing = () => p.evaluate(() => !!document.querySelector(".bp-ingresso, .benvenuto-profilo"));
  s = await apri(p, 10000);
  controlla("il giorno dopo (lasciapassare scaduto da un giorno): dentro, niente ingresso né password", !s.pwd && !await ing(), s.testo);
  await p.goto(URL0 + "#gioco=tris&stanza=QWER"); await p.waitForTimeout(9000); s = await stato(p);
  controlla("dentro, dal link di un amico: niente ingresso né password", !s.pwd && !await ing(), s.testo);
  await ctx.close();
  // senza password: la sessione non c'è più, ma il telefono ha il nome e la password nascosta → rientra da solo
  ({ ctx, p } = await nuovo(b)); ACCESSI = 0;
  await p.goto(URL0 + "app/testa.html");   // (una pagina ferma: l'app non parte prima che la memoria sia pronta)
  await p.evaluate(() => { localStorage.setItem("sg-ultimo-profilo", JSON.stringify({ nome: "Prova" })); localStorage.setItem("sg-accesso-auto", JSON.stringify({ prova: "pw-lunga-del-telefono-123" })); });
  await p.goto(URL0); await p.waitForTimeout(10000); s = await stato(p);
  controlla("senza password, sessione persa: rientra da solo (niente ingresso né password)", !s.pwd && !await ing() && ACCESSI === 1, s.testo + " · accessi " + ACCESSI);
  controlla("…e l'accesso è di nuovo sul telefono", await salvato(p));
  await p.goto(URL0 + "#sala=ZXCV"); await p.waitForTimeout(9000); s = await stato(p);
  controlla("…e dal link di un amico: niente ingresso né password", !s.pwd && !await ing(), s.testo);
  await ctx.close();
  // «Esci» da un profilo senza password: l'ingresso propone «🔑 Rientra come Prova» (un tocco)
  ({ ctx, p } = await nuovo(b)); ACCESSI = 0;
  await p.goto(URL0 + "app/testa.html");   // (una pagina ferma: l'app non parte prima che la memoria sia pronta)
  await p.evaluate(() => { localStorage.setItem("sg-profilo-uscito", JSON.stringify({ nome: "Prova" })); localStorage.setItem("sg-accesso-auto", JSON.stringify({ prova: "pw-lunga-del-telefono-123" })); });
  await p.goto(URL0); await p.waitForSelector(".bp-gia-grande", { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(1500); s = await stato(p);   // (col computer carico Firebase può metterci più di 9 s)
  let tasto = await p.evaluate(() => (document.querySelector(".bp-gia-grande") || {}).textContent || "");
  controlla("dopo «Esci» senza password: «Rientra come Prova» in grande", /Rientra come Prova/.test(tasto), tasto || s.testo);
  await p.click(".bp-gia-grande"); await p.waitForTimeout(10000); s = await stato(p);
  controlla("«Rientra come Prova»: dentro in un tocco", !s.pwd && !await ing() && ACCESSI === 1, s.testo + " · accessi " + ACCESSI);
  controlla("…e il telefono non ricorda più «uscito»", await p.evaluate(() => !localStorage.getItem("sg-profilo-uscito")));
  await ctx.close();
  // «Esci» da un profilo con la password: «🔑 Entra come Prova» → Bentornato, basta la password
  ({ ctx, p } = await nuovo(b));
  await p.goto(URL0 + "app/testa.html");   // (una pagina ferma: l'app non parte prima che la memoria sia pronta)
  await p.evaluate(() => { localStorage.setItem("sg-profilo-uscito", JSON.stringify({ nome: "Prova" })); });
  await p.goto(URL0); await p.waitForSelector(".bp-gia-grande", { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(1500); s = await stato(p);
  tasto = await p.evaluate(() => (document.querySelector(".bp-gia-grande") || {}).textContent || "");
  controlla("dopo «Esci» con la password: «Entra come Prova» in grande", /Entra come Prova/.test(tasto) && !/Rientra/.test(tasto), tasto || s.testo);
  await p.click(".bp-gia-grande"); await p.waitForTimeout(800); s = await stato(p);
  controlla("«Entra come Prova»: Bentornato col nome, basta la password", s.pwd && /Prova/.test(s.testo), s.testo);
  await ctx.close();
  // 11. password cambiata da fuori su un telefono che aveva quella dell app: Bentornato, la nuova scritta a mano, la vecchia scordata
  ({ ctx, p } = await nuovo(b)); ACCESSI = 0;
  SIGNIN = q => { let pw = ""; try { pw = JSON.parse(q.postData() || "{}").password; } catch (e) {} return pw === "pw-lunga-del-telefono-123" ? err(400, "INVALID_LOGIN_CREDENTIALS") : SIGNIN_OK; };
  await p.goto(URL0 + "app/testa.html");
  await p.evaluate(() => { localStorage.setItem("sg-ultimo-profilo", JSON.stringify({ nome: "Prova" })); localStorage.setItem("sg-accesso-auto", JSON.stringify({ prova: "pw-lunga-del-telefono-123", altro: "pw-di-un-altro-profilo" })); });
  await p.goto(URL0); await p.waitForSelector(".bp-bentornato input[type=password]", { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(800); s = await stato(p);
  controlla("password cambiata da fuori: la vecchia del telefono non va, chiede la password (Bentornato)", s.pwd && /Prova/.test(s.testo) && ACCESSI === 1, s.testo + " · accessi " + ACCESSI);
  await p.fill(".bp-bentornato input[type=password]", "password-nuova-1"); await p.click(".bp-bentornato .btn-primario"); await p.waitForTimeout(9000); s = await stato(p);
  const auto = await p.evaluate(() => JSON.parse(localStorage.getItem("sg-accesso-auto") || "{}"));
  controlla("…con la nuova scritta a mano: dentro", !s.pwd && ACCESSI === 2, s.testo + " · accessi " + ACCESSI);
  controlla("…e la password vecchia dell app è scordata (quella degli altri profili resta)", !auto.prova && auto.altro === "pw-di-un-altro-profilo", JSON.stringify(Object.keys(auto)));
  SIGNIN = SIGNIN_OK;
  await ctx.close();
  await b.close();
  console.log(esiti.join("\n"));
  console.log(ok ? "TUTTO OK" : "QUALCOSA NON VA");
  clearInterval(GUARDIANO);
})();

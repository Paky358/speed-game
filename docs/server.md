# 🖥️ Reggere la gente: Firebase e il nostro ufficio postale (20 dic 2026, chat «server lancio»)

Partito dallo studio del 7 dic (`D:/SG-server-studio/LEGGIMI.md`), rifatto prima del primo video di TikTok (22 dic 2026).

## Firebase: resta GRATIS (piano Spark), l'app gli chiede meno
- Il proprietario ha provato a passare a Blaze, ma Google non accetta le carte prepagate (PostePay Evolution).
  Il proprietario: «restiamo gratis». Si riprova con una carta del conto o PayPal quando serve.
- Limiti gratis: 50.000 letture e 20.000 salvataggi al giorno; si azzerano alle 9 italiane. Oltre, i giochi vanno lo stesso:
  per quel giorno non si salvano punti, trofei e monete.
- Cosa legge e scrive meno (20 dic):
  - la Classifica di tutti e `classificaCampo` (albi, allenatori) tenute 10 minuti (`TIENI_CLASS` in js/nube.js; prima 1);
  - la Classifica degli allenatori tenuta 10 minuti (`TIENI_MS`, prima 3) e il decimo che si rinfresca leggendo solo i primi
    dieci (`primiDieci`), senza le fino a 150 letture di «quanti ho davanti»;
  - la scheda pubblica non si riscrive a ogni apertura: la stessa scheda scritta da meno di 24 ore resta (`sg-scheda-scritta`);
  - i 📊 Numeri mandati al massimo ogni 10 minuti (`OGNI`, prima 3).
- Conto a spanne dopo i ritocchi, a persona in una serata: circa 100-200 letture (quasi tutte di chi apre le classifiche) e
  circa 20-30 salvataggi (2 a partita, i Numeri). Quindi Spark regge circa 300-600 persone al giorno.
- Prove: `classifica/prova-attivi.js` (cl5 dieci minuti, cl6 la scheda), al2 al4 al7 al9, nu1 nu4 nu6: tutte OK.
- Se un giorno si passa a Blaze: avviso di spesa a 5 € (solo avviso, Firestore non si può fermare da solo).
  Costo a 1.000 persone a sera: pochi euro al mese.

## L'ufficio postale nostro (broker MQTT): PRONTO MA NON ACCESO
- Oggi le partite passano ancora dagli uffici pubblici (`BROKERS` in js/net.js: HiveMQ ed EMQX), che dicono «non per app vere».
- I servizi già pronti a pagamento si fanno pagare a messaggio: noi ne mandiamo circa 20.000 a persona a sera, quindi
  costerebbero centinaia di euro al mese (RunMQTT 39 $ = 10 milioni di messaggi al mese, cioè una serata da 500 persone).
- Hetzner (lo studio) da giugno 2026 limita i clienti nuovi: consigliato DigitalOcean (Frankfurt, Ubuntu 24.04,
  1 CPU e 2 GB, circa 12 € al mese; si ingrandisce con un clic).
- `server/installa-ufficio.yaml`: il testo da incollare in «Initialization scripts» / «Cloud config» quando si crea il server.
  Installa Mosquitto (solo websockets, dietro) e Caddy (lucchetto https automatico su `mqtt.revelhouse.it/mqtt`), chiude
  tutte le porte tranne 80 e 443 (anche ssh: nessuno ci entra), aggiornamenti di sicurezza da soli (riavvio alle 5:30),
  la paginetta `https://mqtt.revelhouse.it/stato.json` (collegamenti, carico, memoria; ogni 15 s). Il lucchetto parte da
  solo quando il nome `mqtt` su Aruba (record A) porta al server.
- `server/regole-ufficio.txt`: cosa possono fare i telefoni (anonimi: solo `seratagiochi/v1/#`). Il server lo rilegge da
  master ogni 10 minuti; accetta solo righe `topic read|write|readwrite <canale>`.
- Quando sarà acceso: in js/net.js `BROKERS = ["wss://mqtt.revelhouse.it/mqtt", "wss://broker.emqx.io:8084/mqtt"]`
  (il nostro primo, EMQX riserva; la presenza degli amici sta sul primo). Prima: prova di carico SOLO sul nostro server.
  Nota: chi tiene la partita pubblica su tutti e due gli uffici (come oggi): EMQX riceve ancora la sua parte.

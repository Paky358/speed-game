/* =========================================================
   COLLEGAMENTO REALTIME "SGNetA" — via Ably (bassa latenza)
   Stessa interfaccia di SGNet (ospita/entra) ma sopra Ably invece
   del broker MQTT pubblico: più veloce e costante, per i giochi in
   tempo reale (Glow Hockey). Un canale per stanza; l'host pubblica
   sull'evento "h", l'ospite su "g"; presence per entrata/uscita.
   Se Ably o la chiave non ci sono, disponibile() torna false e il
   gioco usa il collegamento normale (SGNet/MQTT).
   🪶 (4 dic 2026) la libreria di Ably (213 KB) non si scarica più all'apertura dell'app: serve solo ad Air Hockey online,
   quindi arriva la prima volta che si apre una stanza (o si entra). Intanto i messaggi aspettano in fila.
   ========================================================= */
(function () {
  "use strict";
  var ALF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function codiceACaso(n) { var s = ""; for (var i = 0; i < (n || 4); i++) s += ALF[Math.floor(Math.random() * ALF.length)]; return s; }
  function canale(c) { return "sg-" + String(c).toUpperCase(); }

  // la libreria, una volta sola; se non arriva (rete, sito bloccato) disponibile() torna false e il gioco usa il collegamento normale
  var URL_ABLY = "https://cdn.ably.com/lib/ably.min-2.js", attesa = null, giu = false;
  function caricaAbly(fatto) {
    if (typeof Ably !== "undefined") return fatto(true);
    if (giu) return fatto(false);
    if (!attesa) {
      attesa = [];
      var s = document.createElement("script"); s.src = URL_ABLY; s.async = true;
      var fine = function (ok) { var l = attesa || []; attesa = null; if (!ok) { giu = true; if (s.parentNode) s.parentNode.removeChild(s); } l.forEach(function (f) { f(ok); }); };
      s.onload = function () { fine(typeof Ably !== "undefined"); };
      s.onerror = function () { fine(false); };
      (document.head || document.documentElement).appendChild(s);
    }
    attesa.push(fatto);
  }

  window.SGNetA = {
    disponibile: function () { return !!window.SG_ABLY_KEY && (typeof Ably !== "undefined" || !giu); },
    prepara: function () { if (this.disponibile()) caricaAbly(function () {}); },

    // L'host apre una stanza. cb: { onCodice, onConnesso, onAddio(id), onMsg(id,msg), onErrore(e) }
    ospita: function (giocoId, cb) {
      if (!this.disponibile()) { cb.onErrore && cb.onErrore({ type: "no-ably" }); return null; }
      var cod = codiceACaso(4), client = null, ch = null, coda = [], chiuso = false;
      // il codice si conosce subito (non dipende dal collegamento)
      setTimeout(function () { cb.onCodice && cb.onCodice(cod); }, 0);
      function pub(ev, m) {
        if (!ch) { if (coda) coda.push([ev, m]); return; }
        try { var p = ch.publish(ev, m); if (p && p.catch) p.catch(function () {}); } catch (e) {}
      }
      caricaAbly(function (ok) {
        if (chiuso) return;
        if (!ok) { coda = null; cb.onErrore && cb.onErrore({ type: "no-ably" }); return; }
        client = new Ably.Realtime({ key: window.SG_ABLY_KEY, clientId: "host", echoMessages: false });
        ch = client.channels.get(canale(cod));
        client.connection.on("connected", function () { cb.onConnesso && cb.onConnesso(); });
        client.connection.on("failed", function (e) { cb.onErrore && cb.onErrore({ type: "ably", message: e && e.reason && e.reason.message }); });
        ch.subscribe("g", function (msg) { cb.onMsg && cb.onMsg((msg && msg.clientId) || "guest", msg.data); });
        ch.presence.subscribe("leave", function (m) { cb.onAddio && cb.onAddio((m && m.clientId) || "guest"); });
        var l = coda; coda = null; l.forEach(function (x) { pub(x[0], x[1]); });
      });
      return {
        invia: function (m) { pub("h", m); },
        inviaVeloce: function (m) { pub("h", m); },
        inviaA: function (id, m) { pub("h", m); },
        chiudi: function () { if (ch) pub("h", { t: "__hostgone" }); chiuso = true; coda = null; try { if (client) client.close(); } catch (e) {} }
      };
    },

    // Un ospite entra col codice. cb: { onAperto(id), onMsg(msg), onChiuso, onErrore(e) }
    entra: function (cod, cb) {
      if (!this.disponibile()) { cb.onErrore && cb.onErrore({ type: "no-ably" }); return null; }
      var myId = "g" + Math.random().toString(36).slice(2, 8), client = null, ch = null, coda = [], chiuso = false;
      var aperto = false;
      function pub(m) {
        if (!ch) { if (coda) coda.push(m); return; }
        try { var p = ch.publish("g", m); if (p && p.catch) p.catch(function () {}); } catch (e) {}
      }
      caricaAbly(function (ok) {
        if (chiuso) return;
        if (!ok) { coda = null; cb.onErrore && cb.onErrore({ type: "no-ably" }); return; }
        client = new Ably.Realtime({ key: window.SG_ABLY_KEY, clientId: myId, echoMessages: false });
        ch = client.channels.get(canale(cod));
        ch.subscribe("h", function (msg) {
          if (msg && msg.data && msg.data.t === "__hostgone") { cb.onChiuso && cb.onChiuso(); return; }
          cb.onMsg && cb.onMsg(msg.data);
        });
        client.connection.on("connected", function () {
          try { var pe = ch.presence.enter(); if (pe && pe.catch) pe.catch(function () {}); } catch (e) {}
          if (!aperto) { aperto = true; cb.onAperto && cb.onAperto(myId); }
        });
        client.connection.on("failed", function () { cb.onErrore && cb.onErrore({ type: "ably" }); });
        var l = coda; coda = null; l.forEach(pub);
      });
      return {
        invia: function (m) { pub(m); },
        // niente presence.leave() esplicito: chiudendo il client, Ably rileva l'uscita da solo
        chiudi: function () { chiuso = true; coda = null; try { if (client) client.close(); } catch (e) {} }
      };
    }
  };
})();

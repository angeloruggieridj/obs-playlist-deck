// Playlist Deck for OBS landing page: EN/IT toggle, the dock demos, the problem section,
// the Stream Deck animation and the download button.
// English lives in the HTML (readable without JS); this file holds the Italian.
(function () {
  "use strict";

  var IT = {
    "nav.why": "Perché",
    "nav.modes": "Modalità",
    "nav.features": "Funzioni",
    "nav.remote": "Remoto",
    "nav.download": "Scarica",
    "hero.title": "La tua scaletta, dentro OBS.",
    "hero.lead": "Un pannello che mette in coda le tue clip locali e le riproduce nella sorgente multimediale che hai già. Nessun percorso di file da modificare in diretta, nessuna sorgente browser, nessun server web.",
    "hero.how": "Scopri come funziona ›",
    "stage.program": "Programma, pilotato dalla tua sorgente multimediale",
    "stage.note": "Il pannello manda una clip dopo l’altra nella stessa sorgente. Qui le clip durano pochi secondi.",
    "why.eyebrow": "Il problema",
    "why.title": "Ogni cambio di clip avviene in diretta.",
    "why.props": "Proprietà di “Sorgente multimediale”",
    "why.local": "File locale",
    "why.browse": "Sfoglia",
    "why.s1": "Apri le proprietà della sorgente",
    "why.s2": "Sfoglia per il file successivo",
    "why.s3": "Trovalo tra gli altri",
    "why.s4": "Conferma",
    "miss.cap": "Nel frattempo il Programma mostra ciò che la sorgente ha ancora in memoria.",
    "why.body": "Una sorgente multimediale riproduce un solo file. Per passare al successivo a mano apri le proprietà, sfogli, trovi il file e confermi, in diretta. Scegli l’intro.mp4 sbagliato e va dritto in onda.",
    "sol.eyebrow": "La soluzione",
    "sol.title": "Tieni la tua sorgente multimediale.",
    "sol.body": "Scegli la sorgente multimediale o la sorgente VLC che hai già configurato. Il pannello le passa un elemento dopo l’altro, tramite le impostazioni che legge davvero. Filtri, trasformazioni e scene restano come sono.",
    "tour.np.t": "In riproduzione",
    "tour.np.b": "Tempo trascorso, totale e rimanente, una barra su cui spostarsi e la clip che viene dopo.",
    "tour.src.t": "La tua sorgente",
    "tour.src.b": "Si sceglie da un menu. Il pannello non ne sceglie mai una al posto tuo e non cambia mai un percorso che hai impostato.",
    "tour.lib.t": "Una libreria di playlist",
    "tour.lib.b": "Passa da una scaletta con nome all’altra dal selettore in alto.",
    "tour.dur.t": "Durate",
    "tour.dur.b": "Ogni elemento mostra la sua durata, la barra degli strumenti il numero di elementi e la durata totale.",
    "tour.miss.t": "File mancanti, detti a parole",
    "tour.miss.b": "Segnati in ambra con “file non trovato”, non solo col colore, e controllati senza bloccare il pannello.",
    "tour.end.t": "Fine clip",
    "tour.end.b": "Un solo menu decide cosa succede quando una clip finisce.",
    "tour.cap": "Il pannello dentro OBS. Nomi di playlist, sorgente e clip sono di fantasia.",
    "md.eyebrow": "Fine clip",
    "md.title": "Decidi cosa viene dopo.",
    "md.body": "Sei comportamenti per il momento in cui una clip finisce. Scegline uno e premi Riproduci: la demo segue le stesse regole del plugin.",
    "md.next": "Riproduci successivo",
    "md.loop": "Ciclo",
    "md.loadnext": "Carica successivo (in pausa)",
    "md.stop": "Ferma",
    "md.shuffle": "Casuale",
    "md.repeat": "Ripeti uno",
    "md.next.d": "Passa all’elemento successivo. A fine elenco l’ultimo fotogramma resta a schermo.",
    "md.loop.d": "Passa al successivo e, a fine elenco, riparte dal primo.",
    "md.loadnext.d": "Tiene l’ultimo fotogramma in Programma. La clip successiva si carica, in pausa, solo quando la sorgente è fuori onda: non va mai in onda in anticipo.",
    "md.stop.d": "Si ferma alla fine della clip.",
    "md.shuffle.d": "Un vero mescolamento a sacchetto: ogni elemento passa una volta, in ordine casuale, prima di qualsiasi ripetizione.",
    "md.repeat.d": "Riproduce di nuovo l’elemento corrente.",
    "md.note": "Fai clic su un elemento dell’elenco per riprodurlo. Qui le clip durano pochi secondi.",
    "clip.1": "Sigla di apertura",
    "clip.2": "Spot sponsor",
    "clip.3": "Intervista",
    "clip.4": "Titoli di coda",
    "np.then": "poi:",
    "st.playing": "In riproduzione:",
    "st.paused": "In pausa:",
    "st.idle": "Pronto.",
    "st.held": "Ultimo fotogramma tenuto. Stacca su un’altra scena e la clip successiva si carica, in pausa.",
    "st.staged": "Pronta, in pausa:",
    "st.end": "Fine della playlist. L’ultimo fotogramma resta a schermo.",
    "st.stopped": "Fermato alla fine della clip.",
    "tag.held": "Ultimo fotogramma tenuto",
    "tag.staged": "Clip successiva pronta",
    "tag.end": "Ultimo fotogramma",
    "btn.play": "Riproduci",
    "btn.pause": "Pausa",
    "btn.cut": "Stacca sulla camera",
    "btn.back": "Torna alle clip",
    "mon.cam": "Camera 1",
    "stats.modes": "modalità di fine clip",
    "stats.requests": "richieste remote",
    "stats.hotkeys": "hotkey",
    "stats.langs": "lingue",
    "feat.eyebrow": "Funzioni",
    "feat.title": "Fatto per le dirette.",
    "feat.lib.t": "Una libreria di playlist.",
    "feat.lib.b": "Il riscaldamento, la scaletta principale, una cartella di stinger: playlist con nome in un solo pannello, conservate tra una sessione e l’altra e salvate in copia da sole.",
    "feat.watch.t": "Cartella osservata.",
    "feat.watch.b": "I file messi nella cartella entrano da soli nella playlist. Quelli ancora in copia hanno il tempo di finire, e niente viene aggiunto due volte.",
    "feat.sched.t": "Avvio programmato.",
    "feat.sched.b": "Una playlist può partire a un’ora precisa. Il riquadro conta gli ultimi dieci secondi, così non è mai una sorpresa.",
    "feat.panic.t": "Panico.",
    "feat.panic.b": "Un pulsante, una hotkey o un tasto dello Stream Deck ferma la riproduzione e stacca sulla scena che scegli. Una sorgente ferma tiene l’ultimo fotogramma, quindi fermarla non basta.",
    "feat.undo.t": "Annulla, non finestre di conferma.",
    "feat.undo.b": "Una rimozione, uno svuotamento o un riordino involontario tornano indietro con Ctrl+Z. Nessuna conferma da cliccare in mezzo alla diretta.",
    "feat.find.t": "Ritrova i file spostati.",
    "feat.find.b": "Cartelle riorganizzate tra una diretta e l’altra? Il pannello cerca i file mancanti per nome dove stanno gli altri. Se ne trova due lo segnala, non tira a indovinare.",
    "feat.scene.t": "Cambio scena a fine elemento.",
    "feat.scene.b": "Stacco, dissolvenza o stinger verso una scena a tua scelta, solo se l’elemento era davvero in onda. Spento finché non lo attivi.",
    "feat.files.t": "Playlist come file.",
    "feat.files.b": "Salva e apri .json o .m3u/.m3u8, con percorsi relativi se vuoi, così la cartella della diretta passa da un computer all’altro.",
    "feat.keys.t": "Mani sulla tastiera.",
    "feat.keys.b": "Ogni comando si raggiunge con Tab. Invio riproduce, Canc rimuove, F2 rinomina, e le hotkey di OBS fanno il resto.",
    "rem.eyebrow": "Controllo remoto",
    "rem.title": "Premi un tasto. Tutto il resto segue.",
    "rem.body": "Playlist Deck risponde alle richieste obs-websocket e invia eventi in tempo reale, così uno Stream Deck, uno script o un tuo strumento possono comandarlo e seguirlo.",
    "rem.sd": "Plugin per Stream Deck incluso: i tasti mostrano la clip in riproduzione e indicano “offline” quando OBS non c’è.",
    "rem.drop": "Un tasto premuto mentre OBS non c’era viene scartato, mai eseguito minuti dopo.",
    "rem.ws": "20 richieste obs-websocket, più eventi come item-started e playlist-changed.",
    "rem.hot": "Riproduci elemento 1–9 come hotkey di OBS, per controller MIDI e pedali.",
    "dl.title": "Gratis. Open source. OBS 30 o successivo.",
    "dl.body": "Chiudi OBS, installa, poi apri Pannelli → Playlist Deck. Scegli la sorgente multimediale e aggiungi qualche clip.",
    "dl.win": "Installer .exe, oppure .zip per OBS portable",
    "dl.mac": ".tar.gz universale, Apple silicon e Intel",
    "dl.linux": ".tar.gz per Ubuntu 26.04 · il pacchetto per 24.04 è nella pagina della release",
    "dl.go": "Scarica",
    "dl.soon": "Prossimamente",
    "dl.for": "Scarica per",
    "dl.other": "Anche per",
    "dl.sd": "Incluso in ogni release, per l’app Stream Deck 6.0 o successiva. Richiede il server obs-websocket attivo in OBS.",
    "dl.fine": "Le build non hanno firma del codice: Windows può mostrare SmartScreen, e su macOS va tolta una volta la quarantena del download (<a href=\"https://github.com/angeloruggieridj/obs-playlist-deck#installation\">passaggi nel README</a>). Ogni release include i digest SHA-256 e un’attestazione di build: <a href=\"https://github.com/angeloruggieridj/obs-playlist-deck/blob/main/docs/verification.md\">come verificare un download</a>.",
    "foot.license": "GPL-2.0-or-later. Non affiliato a OBS Project.",
    "foot.remote": "Documentazione controllo remoto",
    "foot.issues": "Segnala un problema",
    "foot.suite": "Della stessa suite: ScoreBoard for OBS"
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var EN = {};
  nodes.forEach(function (n) { EN[n.getAttribute("data-i18n")] = n.innerHTML; });

  // Same key as the ScoreBoard for OBS site: one origin, one language choice for the suite.
  function store(lang) { try { localStorage.setItem("sb-lang", lang); } catch (e) { /* private mode */ } }
  function stored() { try { return localStorage.getItem("sb-lang"); } catch (e) { return null; } }

  var currentLang = "en";
  var langListeners = [];
  function setLang(lang) {
    currentLang = lang;
    var dict = lang === "it" ? IT : EN;
    nodes.forEach(function (n) {
      var v = dict[n.getAttribute("data-i18n")];
      if (v !== undefined && n.innerHTML !== v) n.innerHTML = v;
    });
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    langListeners.forEach(function (fn) { fn(lang); });
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      store(lang);
      setLang(lang);
    });
  });

  var initial = stored() || ((navigator.language || "").toLowerCase().indexOf("it") === 0 ? "it" : "en");
  var REDUCE = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function mmss(s) { s = Math.max(0, Math.floor(s)); var m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; }
  function put(el, text) { if (el && el.textContent !== text) el.textContent = text; }
  function t(key) { var v = (currentLang === "it" ? IT : EN)[key]; return v === undefined ? EN[key] || "" : v; }
  function restartClass(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  // Calls on(true/false) when el enters/leaves the screen or the tab is hidden/shown.
  function whileVisible(el, threshold, on) {
    var inView = false, active = false;
    function update() {
      var want = inView && !document.hidden;
      if (want !== active) { active = want; on(want); }
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { inView = e[0].isIntersecting; update(); }, { threshold: threshold }).observe(el);
    } else { inView = true; update(); }
    document.addEventListener("visibilitychange", update);
  }

  // Demo clips: c is the look of the program monitor, len the real length in seconds.
  var CLIPS = [{ c: 1, len: 4 }, { c: 2, len: 6 }, { c: 3, len: 5 }, { c: 4, len: 4 }];
  function clipTitle(i) { return t("clip." + (i + 1)); }

  createDeck(document.getElementById("hero-stage"), { auto: true });
  var demo = createDeck(document.getElementById("demo-stage"), { interactive: true });
  initModes(demo);
  initMiss();
  initHub();
  initDownload();
  if (initial === "it") setLang("it");

  // A dock and its program monitor, following the end-of-clip rules of the plugin:
  // next, loop, loadnext (hold, then load paused once off air), stop, shuffle (bag), repeat.
  function createDeck(root, opts) {
    if (!root) return null;
    function q(sel) { return root.querySelector(sel); }
    var mon = q("[data-mon]"), monTag = q("[data-mon-tag]"), monKicker = q("[data-mon-kicker]"), monTitle = q("[data-mon-title]");
    var npTitle = q("[data-np-title]"), npLen = q("[data-np-len]"), npFill = q("[data-np-fill]");
    var npTime = q("[data-np-time]"), npLeft = q("[data-np-left]"), npNext = q("[data-np-next]");
    var rowsEl = q("[data-rows]"), statusEl = q("[data-deck-status]");
    var n = CLIPS.length;
    // phase: idle | playing | paused | held | staged | ended | stopped
    var s = { mode: root.getAttribute("data-start-mode") || "next", index: 0, pos: 0, phase: "idle", onAir: true, bag: [] };
    var listeners = [], monKey = "", raf = 0, last = 0;

    var rows = CLIPS.map(function (c, i) {
      var li = document.createElement("li");
      var el = document.createElement(opts.interactive ? "button" : "div");
      el.className = "row";
      if (opts.interactive) { el.type = "button"; el.addEventListener("click", function () { playAt(i); }); }
      el.innerHTML = '<span class="row-n">' + (i + 1) + '</span><span class="row-t"></span><span class="row-d">' + mmss(c.len) + "</span>";
      li.appendChild(el); rowsEl.appendChild(li);
      return el;
    });

    function refillBag() {
      var b = [];
      for (var i = 0; i < n; i++) if (i !== s.index) b.push(i);
      for (var j = b.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), x = b[j]; b[j] = b[k]; b[k] = x; }
      s.bag = b;
    }
    function upNext() {
      switch (s.mode) {
        case "loop": return (s.index + 1) % n;
        case "repeat": return s.index;
        case "stop": return -1;
        case "shuffle": if (!s.bag.length) refillBag(); return s.bag[0];
        default: return s.index < n - 1 ? s.index + 1 : -1; // next, loadnext
      }
    }
    function start(i) {
      s.index = i; s.pos = 0; s.phase = "playing";
      if (s.mode === "shuffle") s.bag = s.bag.filter(function (x) { return x !== i; });
      render(); kick();
    }
    function onEnd() {
      switch (s.mode) {
        case "loop": start((s.index + 1) % n); return;
        case "repeat": start(s.index); return;
        case "stop": s.phase = "stopped"; break;
        case "shuffle": if (!s.bag.length) refillBag(); start(s.bag.shift()); return;
        case "loadnext":
          if (s.index >= n - 1) { s.phase = "ended"; break; }
          s.phase = "held";
          if (!s.onAir) stage();
          break;
        default:
          if (s.index < n - 1) { start(s.index + 1); return; }
          s.phase = "ended";
      }
      render();
    }
    // Load next (paused): the next clip is loaded only once the source is off air.
    function stage() {
      if (s.phase !== "held") return;
      s.index += 1; s.pos = 0; s.phase = "staged";
    }
    function playPause() {
      switch (s.phase) {
        case "playing": s.phase = "paused"; break;
        case "paused": case "staged": s.phase = "playing"; kick(); break;
        case "idle": start(s.index); return;
        case "ended": start(0); return;
        case "stopped": start((s.index + 1) % n); return;
        default: restartClass(statusEl, "pop"); return; // held: waits for the cut, never goes live early
      }
      render();
    }
    function playAt(i) { s.onAir = true; start(i); }
    function setMode(m) {
      s.mode = m; s.index = 0; s.pos = 0; s.phase = "idle"; s.onAir = true; s.bag = [];
      render();
    }
    function toggleAir() {
      s.onAir = !s.onAir;
      if (!s.onAir) stage();
      render();
    }

    function frame(now) {
      raf = 0;
      if (s.phase !== "playing") return;
      var dt = Math.min(0.25, (now - last) / 1000); last = now;
      s.pos += dt;
      if (s.pos >= CLIPS[s.index].len) { s.pos = CLIPS[s.index].len; onEnd(); } else render();
      if (s.phase === "playing" && active) raf = requestAnimationFrame(frame);
    }
    var active = !opts.auto && !("IntersectionObserver" in window);
    function kick() { if (active && !raf && s.phase === "playing") { last = performance.now(); raf = requestAnimationFrame(frame); } }

    function render() {
      var c = CLIPS[s.index];
      // Program monitor
      var key = s.onAir ? "c" + s.index : "cam";
      if (key !== monKey) { monKey = key; mon.setAttribute("data-clip", s.onAir ? String(c.c) : "cam"); restartClass(mon, "is-swap"); }
      put(monKicker, s.onAir ? "0" + (s.index + 1) : "CAM");
      put(monTitle, s.onAir ? clipTitle(s.index) : t("mon.cam"));
      mon.classList.toggle("is-playing", s.phase === "playing" && s.onAir);
      var tag = "", tagCls = "";
      if (s.onAir) {
        if (s.phase === "held") { tag = t("tag.held"); }
        else if (s.phase === "staged") { tag = t("tag.staged"); tagCls = "is-ok"; }
        else if (s.phase === "ended" || s.phase === "stopped") { tag = t("tag.end"); tagCls = "is-dim"; }
      }
      monTag.hidden = !tag; put(monTag, tag);
      monTag.classList.toggle("is-ok", tagCls === "is-ok");
      monTag.classList.toggle("is-dim", tagCls === "is-dim");
      // Now-playing card
      put(npTitle, clipTitle(s.index));
      put(npLen, mmss(c.len));
      npFill.style.width = (s.pos / c.len * 100).toFixed(2) + "%";
      put(npTime, mmss(s.pos) + " / " + mmss(c.len));
      put(npLeft, "-" + mmss(Math.ceil(c.len - s.pos - 1e-6)));
      var nx = s.phase === "held" ? s.index + 1 : upNext();
      put(npNext, nx >= 0 && s.phase !== "ended" && s.phase !== "stopped" ? t("np.then") + " " + clipTitle(nx) : "");
      // List
      rows.forEach(function (r, i) {
        put(r.querySelector(".row-t"), clipTitle(i));
        r.classList.toggle("is-current", i === s.index && s.phase !== "idle");
        r.classList.toggle("is-staged", i === s.index && s.phase === "staged");
      });
      // Status line
      var msg, cls = "";
      switch (s.phase) {
        case "playing": msg = t("st.playing") + " " + clipTitle(s.index); break;
        case "paused": msg = t("st.paused") + " " + clipTitle(s.index); cls = "is-muted"; break;
        case "staged": msg = t("st.staged") + " " + clipTitle(s.index); cls = "is-warn"; break;
        case "held": msg = t("st.held"); cls = "is-warn"; break;
        case "ended": msg = t("st.end"); cls = "is-muted"; break;
        case "stopped": msg = t("st.stopped"); cls = "is-muted"; break;
        default: msg = t("st.idle"); cls = "is-muted";
      }
      put(statusEl, msg);
      statusEl.classList.toggle("is-warn", cls === "is-warn");
      statusEl.classList.toggle("is-muted", cls === "is-muted");
      listeners.forEach(function (fn) { fn(s); });
    }

    langListeners.push(render);
    if (opts.auto) {
      if (REDUCE) { s.index = 1; s.pos = 2; s.phase = "playing"; render(); }
      else {
        whileVisible(root, 0.3, function (on) {
          active = on;
          if (on) { if (s.phase === "idle") start(0); else kick(); }
        });
        render();
      }
    } else {
      whileVisible(root, 0.1, function (on) { active = on; if (on) kick(); });
      render();
    }

    return {
      state: s, playPause: playPause, setMode: setMode, toggleAir: toggleAir,
      onRender: function (fn) { listeners.push(fn); fn(s); }
    };
  }

  // End-of-clip picker and the controls under the demo.
  function initModes(deck) {
    var play = document.getElementById("play");
    if (!play || !deck) return;
    var spec = play.querySelector("[data-spec]");
    var runBtn = play.querySelector("[data-run]");
    var cutBtn = play.querySelector("[data-cut]");
    function sync(s) {
      put(spec, t("md." + s.mode + ".d"));
      put(runBtn.firstElementChild, t(s.phase === "playing" ? "btn.pause" : "btn.play"));
      runBtn.classList.toggle("is-running", s.phase === "playing");
      cutBtn.hidden = s.mode !== "loadnext";
      put(cutBtn.firstElementChild, t(s.onAir ? "btn.cut" : "btn.back"));
      cutBtn.classList.toggle("is-on", !s.onAir);
      cutBtn.setAttribute("aria-pressed", String(!s.onAir));
    }
    deck.onRender(sync);
    runBtn.addEventListener("click", function () { deck.playPause(); });
    cutBtn.addEventListener("click", function () { deck.toggleAir(); });
    play.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-mode");
        play.querySelectorAll("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        deck.setMode(m);
      });
    });
  }

  // The problem: a pinned Properties window; scrolling walks through the four manual steps.
  function initMiss() {
    var miss = document.querySelector(".miss");
    if (!miss) return;
    var steps = miss.querySelectorAll("[data-steps] li");
    var path = miss.querySelector("[data-path]");
    var FROM = "D:\\Show\\opening-titles.mp4", TO = "D:\\Show\\sponsor-reel.mp4";
    function show(step) {
      miss.setAttribute("data-step", String(step));
      steps.forEach(function (li, i) { li.classList.toggle("is-on", i < step); });
      put(path, step >= 4 ? TO : FROM);
    }
    if (REDUCE) { miss.classList.add("is-static", "is-done"); show(4); return; }
    var lastStep = -1, queued = false;
    function onScroll() {
      queued = false;
      var r = miss.getBoundingClientRect();
      var span = r.height - window.innerHeight;
      var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
      var step = p < 0.12 ? 0 : p < 0.27 ? 1 : p < 0.42 ? 2 : p < 0.57 ? 3 : 4;
      if (step !== lastStep) {
        var done = step === 4;
        if (done && lastStep < 4) restartClass(miss, "is-shake");
        lastStep = step;
        show(step);
        miss.classList.toggle("is-done", done);
      }
    }
    window.addEventListener("scroll", function () {
      if (!queued) { queued = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }

  // One key, every surface: Next on the Stream Deck, and OBS, the dock and a script follow.
  function initHub() {
    var hub = document.getElementById("hub");
    if (!hub) return;
    var idx = 1, timer = null;
    var mon = hub.querySelector("[data-hub-mon]");
    var keyTitle = hub.querySelector("[data-hub-title]");
    function paint(withKey) {
      mon.setAttribute("data-clip", String(CLIPS[idx].c));
      hub.querySelectorAll("[data-hub-s]").forEach(function (e) { put(e, clipTitle(idx)); });
      put(hub.querySelector("[data-hub-n]"), String(idx + 1));
      put(hub.querySelector("[data-hub-q]"), "\"" + clipTitle(idx) + "\"");
      if (withKey) put(keyTitle, clipTitle(idx));
    }
    langListeners.push(function () { paint(true); });

    // Draw the wires in real pixels so the dash of the pulse is not stretched by a distorted
    // viewBox. Wide screens: from the Next key to the middle of each surface, left to right.
    // Narrow screens (--wires: down): from below the Stream Deck to each surface below.
    var svg = hub.querySelector(".wires");
    var targets = hub.querySelectorAll(".node > :last-child");
    var nextKey = hub.querySelector(".sdk-next");
    var sdk = hub.querySelector(".sdk");
    function layoutWires() {
      var box = svg.getBoundingClientRect();
      if (!box.width || !box.height) return;
      var w = Math.round(box.width), h = Math.round(box.height);
      var down = getComputedStyle(hub).getPropertyValue("--wires").trim() === "down";
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      var k = nextKey.getBoundingClientRect(), d = sdk.getBoundingClientRect();
      var ds = Array.prototype.map.call(targets, function (el) {
        var r = el.getBoundingClientRect();
        if (down) {
          var x0 = Math.round(d.left + d.width / 2 - box.left), x = Math.round(r.left + r.width / 2 - box.left);
          return "M" + x0 + ",0 C" + x0 + "," + h / 2 + " " + x + "," + h / 2 + " " + x + "," + h;
        }
        var y0 = Math.round(k.top + k.height / 2 - box.top), y = Math.round(r.top + r.height / 2 - box.top);
        return "M0," + y0 + " C" + w / 2 + "," + y0 + " " + w / 2 + "," + y + " " + w + "," + y;
      });
      ["wire-base", "wire-pulse"].forEach(function (cls) {
        svg.querySelectorAll("." + cls + " path").forEach(function (p, i) { if (ds[i]) p.setAttribute("d", ds[i]); });
      });
    }
    layoutWires();
    if ("ResizeObserver" in window) new ResizeObserver(layoutWires).observe(hub);
    else window.addEventListener("resize", layoutWires);
    window.addEventListener("load", layoutWires);
    if (REDUCE) return;
    function fire() {
      idx = (idx + 1) % CLIPS.length;
      restartClass(hub, "fire");
      setTimeout(function () { put(keyTitle, clipTitle(idx)); }, 150);
      setTimeout(function () {
        paint(false);
        hub.querySelectorAll(".node > :last-child").forEach(function (e) { restartClass(e, "pop"); });
      }, 640);
    }
    whileVisible(hub, 0.4, function (on) {
      clearInterval(timer);
      if (on) { setTimeout(fire, 600); timer = setInterval(fire, 3200); }
    });
  }

  // Download: every download button names the visitor's system and, once GitHub answers,
  // points straight at that system's file in the latest release (the release page otherwise).
  function initDownload() {
    var get = document.getElementById("get");
    var buttons = document.querySelectorAll("[data-dl]");
    if (!buttons.length) return;
    var NAMES = { win: "Windows", mac: "macOS", linux: "Linux" };
    var ASSET = { win: /-windows-setup\.exe$/, mac: /-macos-universal\.tar\.gz$/, linux: /-ubuntu-26\.04-x86_64\.tar\.gz$/, sd: /-streamdeck\.zip$/ };
    var RELEASES = buttons[0].getAttribute("href");
    var urls = {}, version = "", checked = false;
    var pkg = get && get.querySelector("[data-dl-pkg]");
    var others = get && get.querySelector("[data-dl-others]");
    var sdRow = document.querySelector(".sd-row");
    var ua = (navigator.userAgent || "").toLowerCase();
    var plat = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "").toLowerCase();
    var os = /mac|iphone|ipad/.test(plat + ua) ? "mac" : (/linux/.test(plat + ua) && !/android/.test(ua)) ? "linux" : "win";

    function render() {
      buttons.forEach(function (b) {
        put(b.querySelector("[data-dl-label]"), t("dl.for") + " " + NAMES[os]);
        b.setAttribute("href", urls[os] || RELEASES);
      });
      if (pkg) put(pkg, t("dl." + os) + (version ? " · " + version : ""));
      if (sdRow) {
        // "Coming soon" only when GitHub answered and the latest release has no plugin file;
        // otherwise the row downloads it (or opens the release page if GitHub did not answer).
        var missing = checked && !urls.sd;
        if (missing) sdRow.removeAttribute("href"); else sdRow.setAttribute("href", urls.sd || RELEASES);
        sdRow.querySelector("[data-sd-soon]").hidden = !missing;
        sdRow.querySelector("[data-sd-ready]").hidden = missing;
      }
      if (!others) return;
      others.textContent = "";
      var pre = document.createElement("span");
      pre.textContent = t("dl.other"); pre.className = "get-also";
      others.appendChild(pre);
      Object.keys(NAMES).forEach(function (k) {
        if (k === os) return;
        var a = document.createElement("a");
        a.href = urls[k] || RELEASES; a.textContent = NAMES[k];
        a.addEventListener("click", function (e) { e.preventDefault(); os = k; render(); });
        others.appendChild(a);
      });
    }
    langListeners.push(render);
    render();

    if (!window.fetch) return;
    fetch("https://api.github.com/repos/angeloruggieridj/obs-playlist-deck/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rel) {
        if (!rel || !rel.assets) return;
        version = rel.tag_name || "";
        checked = true;
        rel.assets.forEach(function (as) {
          Object.keys(ASSET).forEach(function (k) { if (!urls[k] && ASSET[k].test(as.name)) urls[k] = as.browser_download_url; });
        });
        render();
      })
      .catch(function () { /* offline or rate-limited: the release page still works */ });
  }
})();

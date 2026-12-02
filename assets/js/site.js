/* Ernst Vranckx · Nocturne */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const IMG = "assets/img/";
  const ICON_PLAY = '<svg class="i-play" viewBox="0 0 16 18" aria-hidden="true"><path d="M2 1l13 8-13 8z"/></svg>';
  const ICON_PAUSE = '<svg class="i-pause" viewBox="0 0 16 18" aria-hidden="true"><rect x="2" y="1" width="4" height="16" rx="1"/><rect x="10" y="1" width="4" height="16" rx="1"/></svg>';

  /* ------------------------------------------------------------------ data */

  /* Career timeline, oldest first. k = kind (see KIND), m = small print under the text. */
  const CAREER = [
    { y: 1966, k: "mijlpaal", t: "Geboren in Leuven", d: "Ernst Vranckx komt op 3 april 1966 ter wereld in Leuven." },
    { y: 1990, k: "opleiding", t: "Afgestudeerd aan de Jazzstudio", d: "Rondt de Jazzstudio in Antwerpen af in de klas van Erik Vermeulen, met de hoogste onderscheiding.", m: "Summa cum laude" },
    { y: 1992, k: "opleiding", t: "Afgestudeerd aan het Conservatorium van Brussel", d: "Behaalt zijn diploma aan het Koninklijk Conservatorium Brussel, bij Eric Legnini.", m: "Magna cum laude" },
    { y: 1992, k: "prijs", t: "Special Citation for Outstanding Musicianship", d: "De International Association of Jazz Education bekroont hem in Maastricht voor uitzonderlijk muzikantschap.", m: "IAJE · Maastricht" },
    { y: 1992, k: "onderwijs", t: "Docent aan de Jazzstudio", d: "Terug naar de Jazzstudio in Antwerpen, nu voor de klas: jazzpiano, combo en notenleer." },
    { y: 1993, k: "onderwijs", t: "Docent in Antwerpen", d: "Geeft jazzpiano aan het Koninklijk Conservatorium Antwerpen." },
    { y: 1993, k: "onderwijs", t: "Docent in Gent", d: "Doceert jazzpiano, muziektheorie en combo aan het Koninklijk Conservatorium Gent." },
    { y: 1994, k: "prijs", t: "Prix Nicolas Dor", d: "Wint de prijs samen met fluitist Stefan Bracaval." },
    { y: 1997, k: "album", t: "Aquarelle", d: "Album van het Ernst Vranckx Quintet, met fluitist Stefan Bracaval.", m: "Lyrae", cover: "cover-aquarelle.webp" },
    { y: 1997, k: "tournee", t: "Met Chris Joris door Scandinavië", d: "The Chris Joris Experience toert door Denemarken en Zweden." },
    { y: 1998, k: "album", t: "Live at the Jazz Middelheim and Stockholm 1997", d: "The Chris Joris Experience bundelt de concertopnames van het jaar ervoor. Ernst schrijft mee aan de composities en arrangementen.", m: "W.E.R.F. Records" },
    { y: 1998, k: "album", t: "A Child’s Blessing", d: "Het Ernst Vranckx Quartet, met de Canadees-Britse trompettist Kenny Wheeler als gast.", m: "W.E.R.F. Records", cover: "cover-a-childs-blessing.webp" },
    { y: 1998, k: "tournee", t: "Met Chris Joris door Frankrijk en Duitsland", d: "Een tweede tournee met The Chris Joris Experience." },
    { y: 2000, k: "tournee", t: "Het kwintet in China", d: "Concertreeks van het Ernst Vranckx Quintet in China, met steun van W.E.R.F. Records en het Vlaamse departement Cultuur." },
    { y: 2001, k: "album", t: "Songs and Dances", d: "Kwintetalbum, opgenomen kort na de terugkeer uit China.", m: "W.E.R.F. Records", cover: "cover-songs-dances.webp" },
    { y: 2008, k: "onderwijs", t: "Docent aan ART Tienen", d: "Geeft er jazzpiano en combo." },
    { y: 2011, k: "tournee", t: "East West Connection Big Band", d: "Met de bigband op tournee door Duitsland en Polen." },
    { y: 2012, k: "tournee", t: "The Leather Jackets", d: "Concerten met The Leather Jackets in Duitsland." },
    { y: 2013, k: "tournee", t: "Met Shishani Vranckx op tournee", d: "Ernst en Shishani Vranckx spelen samen in Nederland, Polen en Griekenland." },
    { y: 2013, k: "prijs", t: "Prijs Mooie Noten", d: "Samen met Shishani Vranckx wint hij de Mooie Noten-prijs in Amsterdam.", m: "Amsterdam 2013" },
    { y: 2013, k: "album", t: "Sessions in Poland", d: "Album van Ernst en Shishani Vranckx.", m: "Datamax Benelux" },
    { y: 2014, k: "onderwijs", t: "Docent aan de Academie van Zaventem", d: "Doceert jazzpiano, muziektheorie en combo." },
    { y: 2014, k: "tournee", t: "Van Malawi tot Nederland", d: "Met The Dub Colours en Shishani Vranckx op tournee in Malawi, Namibië, Griekenland en Nederland." },
    { y: 2014, k: "samenwerking", t: "In de studio met Ralf Kemper", d: "Begin van de samenwerking met producer Ralf Kemper in Düsseldorf." },
    { y: 2016, k: "prijs", t: "International Big Band Competition", d: "Wint de wedstrijd met de Jazzisfaction Big Band." },
    { y: 2018, k: "festival", t: "Jazzfestival Tienen", d: "Richt het Jazzfestival Tienen op en blijft het als promotor dragen." },
    { y: 2020, k: "album", t: "Things As They Are", d: "Het Ernst Vranckx Trio, met Paul G. Ulrich op bas en Kris Duerinckx op drums.", m: "Eden River Records", cover: "cover-things-as-they-are.webp" },
    { y: 2024, k: "album", t: "Black Is The Colour", d: "Het trio met de Nieuw-Zeelandse saxofonist Hayden Chisholm als gast en crooner.", m: "Eden River Records", cover: "cover-black-is-the-colour.webp" }
  ];
  const KIND = { mijlpaal: "Mijlpaal", opleiding: "Opleiding", prijs: "Prijs", onderwijs: "Lesgeven", album: "Album", tournee: "Tournee", samenwerking: "Samenwerking", festival: "Festival" };
  const TL_FILTERS = [["all", "Alles"], ["album", "Albums"], ["prijs", "Prijzen"], ["tournee", "Tournees"], ["onderwijs", "Lesgeven"]];

  /* The Dutch bio is here so it shows at once; FR/DE/EN and the press archive load from content.json.
     All of it is word for word from the previous ernstvranckx.be. */
  const NL_BIO = [
    "Ernst Vranckx, geboren te Leuven 3 april 1966, begint zijn muzikale carrière eind jaren ‘80. In 1994 wint hij de Prix Nicolas Dor met fluitist Stefan Bracaval. Samen nemen ze het album “Aquarelle” op.",
    "Hierop volgt zijn werk met de Chris Joris Experience waar hij een deel van de composities en arrangementen voor zijn rekening neemt. Hun album “Live” kent veel succes.",
    "De muziek van Ernst Vranckx wordt omschreven als European Cool met Etnische en Klassieke invloeden. Deze blend vindt ook weerklank ver buiten de grenzen. Zo wordt zijn song “The Miner’s Tale” opgepikt in de States en Canada (David Lewis CFMU).",
    "Nadien volgt er een samenwerking met trompettist Kenny Wheeler. Dit resulteert in het album “ A Child’s Blessing” voor WERF. Hetzelfde label brengt zijn kwintet album “Songs & Dances” uit.",
    "Doorheen de jaren speelde Ernst Vranckx concerten, festivals, radio- en TV sessies in heel Europa, Zuidelijk Afrika en China.",
    "De afgelopen jaren werkt hij samen met de Duitse producer Ralf Kemper (Alan Broadbent, Arturo Sandoval, Jimmy Scott …). Voor diens label, Eden River Records, neemt hij met contrabassist Paul G. Ulrich en drummer Kris Duerinckx “Things as they Are” op. In 2022 volgt het project met de Nieuw-Zeelandse saxofonist Hayden Chisholm. Met hem, begeleid door contrabassist David Helm en opnieuw Kris Duerinckx aan de drums, is er vervolgens de release van “Black is the Colour”."
  ];

  const ALBUMS = [
    { title: "Black Is The Colour", year: "2024", cat: "Eden River Records ERR-CD-25", band: "Ernst Vranckx Trio featuring Hayden Chisholm", cover: "cover-black-is-the-colour.webp",
      credits: ["Ernst Vranckx / piano", "David Helm / bas", "Kris Duerinckx / drums", "Hayden Chisholm / sax & vocals"],
      listen: "https://music.apple.com/be/album/black-is-the-colour/1735852999",
      buy: "https://www.paypal.com/cgi-bin/webscr?business=ernst.vranckx%40hotmail.com&cmd=_xclick&amount=22.00&item_name=Ernst%20Vranckx%20Trio%20-%20Black%20Is%20The%20Colour%20(CD)&currency_code=EUR&add=1", price: "22" },
    { title: "Things As They Are", year: "2020", cat: "Eden River Records ERR-DD-06", band: "Ernst Vranckx Trio", cover: "cover-things-as-they-are.webp",
      credits: ["Ernst Vranckx / piano", "Paul G. Ulrich / bas", "Kris Duerinckx / drums"],
      listen: "https://music.apple.com/be/album/things-as-they-are-feat-paul-g-ulrich/1790845880",
      buy: "https://www.paypal.com/cgi-bin/webscr?business=ernst.vranckx%40hotmail.com&cmd=_xclick&amount=18&item_name=Ernst+Vranckx+Trio+-+Things+As+They+Are+(CD)&currency_code=EUR", price: "18" },
    { title: "Songs & Dances", year: "2001", cat: "W.E.R.F. 023", band: "Ernst Vranckx Quintet", cover: "cover-songs-dances.webp",
      credits: ["Laurent Blondiau / trompet", "Bart Defoort / saxen", "Ernst Vranckx / piano & compositie", "Stefan Lievestro / bas", "Herman Pardon / drums"],
      listen: "https://music.apple.com/be/album/songs-dances/1512898739" },
    { title: "A Child’s Blessing", year: "1998", cat: "W.E.R.F. 013", band: "Ernst Vranckx Quartet feat. Kenny Wheeler", cover: "cover-a-childs-blessing.webp",
      credits: ["Kenny Wheeler / flugelhorn", "Bart Defoort / saxen", "Ernst Vranckx / piano & compositie", "Stefan Lievestro / bas", "Hans Van Oosterhout / drums"],
      listen: "https://music.apple.com/be/album/a-childs-blessing/1513079355" },
    { title: "Aquarelle", year: "1996", cat: "Lyrae 9609006", band: "Ernst Vranckx & Stefan Bracaval", cover: "cover-aquarelle.webp",
      credits: ["Stefan Bracaval / fluit & compositie", "Ernst Vranckx / piano & compositie", "Stefan Lievestro / bas", "Herman Pardon / drums", "Gasten: Bert Joris / flugelhorn, John Ruocco / basclarinet, Chris Joris / percussie"],
      buy: "https://www.paypal.com/cgi-bin/webscr?business=ernst.vranckx%40hotmail.com&cmd=_xclick&amount=15.00&item_name=Ernst+Vranckx+&currency_code=EUR", price: "15" }
  ];

  /* Albums on Apple Music. Their 30-second previews are looked up from Apple's catalogue on first play. */
  const PLAYLIST = [
    { album: "Black Is The Colour", artist: "Ernst Vranckx Trio ft. Hayden Chisholm", id: 1735852999, url: "https://music.apple.com/be/album/black-is-the-colour/1735852999",
      tracks: [["Black Is The Colour", 267], ["Basil’s Hopscotch", 277], ["Sketches of Pain", 374], ["Gorgeous Tree", 299], ["The Nearness of You", 483], ["Aeolian Five", 305], ["A Child’s Blessing", 263], ["Gallantry", 348], ["Aura Lee", 345]] },
    { album: "Things As They Are", artist: "Ernst Vranckx Trio", id: 1790845880, url: "https://music.apple.com/be/album/things-as-they-are-feat-paul-g-ulrich/1790845880",
      tracks: [["Things As They Are", 397], ["Stay Away and Meet Me", 315], ["In Love in Vain", 299], ["Nymphony", 513], ["Lullaby", 346], ["Rousing", 313], ["Song for Baba", 425], ["Frail", 260], ["Canción", 332], ["Danny Boy", 431]] },
    { album: "Songs & Dances", artist: "Ernst Vranckx Quintet", id: 1512898739, url: "https://music.apple.com/be/album/songs-dances/1512898739",
      tracks: [["Song for An", 558], ["Cancion", 487], ["Nymphony", 672], ["August 13", 556], ["Waltz", 631], ["Perpetuum", 481]] },
    { album: "A Child’s Blessing", artist: "Ernst Vranckx Quartet feat. Kenny Wheeler", id: 1513079355, url: "https://music.apple.com/be/album/a-childs-blessing/1513079355",
      tracks: [["A Child’s Blessing", 634], ["Triangle", 492], ["The Miner’s Tale", 480], ["Two Women, One Heart", 558], ["Aeoleo", 454], ["Exodus", 590]] }
  ];
  const CLIP = 30;
  const mmss = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

  /* Voicing separators: a two-octave keyboard (C3–B4) playing rootless jazz voicings while you scroll past. */
  const WHITE_MIDI = [48, 50, 52, 53, 55, 57, 59, 60, 62, 64, 65, 67, 69, 71];
  const BLACK_KEYS = [[0, 49], [1, 51], [3, 54], [4, 56], [5, 58], [7, 61], [8, 63], [10, 66], [11, 68], [12, 70]];
  const V = {
    Dm9: [53, 57, 60, 64],   /* F A C E */
    G13: [53, 59, 64, 69],   /* F B E A */
    Em7: [55, 59, 62, 64],   /* G B D E */
    A7b9: [55, 58, 61, 64],  /* G B♭ C♯ E */
    Cmaj9: [52, 55, 59, 62]  /* E G B D */
  };
  const SEPS = [[V.Dm9, V.G13], [V.Em7, V.A7b9], [V.Dm9, V.G13, V.Cmaj9]];

  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

  /* ------------------------------------------------------- floating notes */

  $("#notes").innerHTML = Array.from({ length: 22 }, (_, i) =>
    '<svg class="fn" viewBox="0 0 24 32" style="left:' + (rnd(i) * 96).toFixed(1) + "%;top:" + (8 + rnd(i + 40) * 90).toFixed(1) + "%;width:" + (14 + rnd(i + 80) * 26).toFixed(0) +
    "px;opacity:" + (0.14 + rnd(i + 120) * 0.3).toFixed(2) + ";--sp:" + (0.12 + rnd(i + 160) * 0.45).toFixed(2) + ";--ph:" + (rnd(i + 200) * 6.28).toFixed(2) +
    ";--amp:" + (10 + rnd(i + 240) * 30).toFixed(0) + "px;--rot:" + (-20 + rnd(i + 280) * 40).toFixed(0) + 'deg">' +
    '<ellipse cx="8" cy="26" rx="6.5" ry="4.6" transform="rotate(-22 8 26)"/><rect x="12.6" y="3" width="2" height="23"/><path d="M14.6 3c0 6 7.5 7 7.5 14.5-1.2-4.4-4.4-6.3-7.5-6.3z"/></svg>'
  ).join("");

  /* ------------------------------------------------------ bio + languages */

  let content = { bios: { nl: NL_BIO }, press: [] };
  let lang = "nl";
  const bioEl = $("#bio-text");
  function renderBio() {
    const paras = content.bios[lang] || NL_BIO;
    bioEl.lang = content.bios[lang] ? lang : "nl";
    bioEl.innerHTML = paras.map((t) => "<p>" + esc(t) + "</p>").join("");
    $$("#langs a").forEach((a) => a.classList.toggle("on", a.dataset.lang === lang));
  }
  $$("#langs a").forEach((a) => a.addEventListener("click", () => { lang = a.dataset.lang; renderBio(); }));
  renderBio();

  fetch("assets/data/content.json").then((r) => r.json()).then((data) => {
    content = { bios: Object.assign({ nl: NL_BIO }, data.bios || {}), press: data.press || [] };
    renderBio();
    if (!$("#archive").hidden) renderPress();
  }).catch(() => {});

  /* ---------------------------------------------------------------- press */

  function renderPress() {
    $("#archive").innerHTML = content.press.map((g) =>
      '<section class="arch-group"><h3>' + esc(g.album) + "</h3><div>" +
      g.items.map((it) =>
        '<article class="arch-item"><div class="arch-meta"><b>' + esc(it.source) + "</b><span>" + esc(it.date || "") + "</span></div>" +
        (it.headline ? "<h4>" + esc(it.headline) + "</h4>" : "") +
        it.text.map((t) => "<p>" + esc(t) + "</p>").join("") + "</article>"
      ).join("") + "</div></section>"
    ).join("");
  }
  $("#press-toggle").addEventListener("click", (ev) => {
    const arch = $("#archive"), open = arch.hidden;
    arch.hidden = !open;
    ev.currentTarget.setAttribute("aria-expanded", String(open));
    ev.currentTarget.textContent = open ? "Minder persberichten" : "Alle persberichten";
    if (open) renderPress();
  });

  /* ------------------------------------------------------------- timeline */

  /* A vertical staff: one notehead per moment, a bar line per year. The line fills up as you scroll
     and every note it passes lights up. */
  const years = [];
  CAREER.forEach((e) => { const last = years[years.length - 1]; if (last && last.y === e.y) last.evs.push(e); else years.push({ y: e.y, evs: [e] }); });
  $("#tl-list").innerHTML = years.map((g) =>
    '<li class="tl-yr"><h3 class="tl-y">' + g.y + '</h3><ul class="tl-evs">' +
    g.evs.map((e) =>
      '<li class="tl-ev k-' + e.k + '" data-k="' + e.k + '"><span class="tl-hd" aria-hidden="true"></span><div>' +
      '<span class="tl-type">' + KIND[e.k] + "</span><h4>" + esc(e.t) + "</h4><p>" + esc(e.d) + "</p>" +
      (e.m ? '<span class="tl-meta">' + esc(e.m) + "</span>" : "") + "</div>" +
      (e.cover ? '<img src="' + IMG + e.cover + '" alt="Hoes ' + esc(e.t) + '" width="96" height="96" loading="lazy">' : "") + "</li>"
    ).join("") + "</ul></li>"
  ).join("");
  $("#tl-filter").innerHTML = TL_FILTERS.map(([k, label]) =>
    '<button type="button" data-k="' + k + '" aria-pressed="' + (k === "all") + '">' + label +
    "<small>" + (k === "all" ? CAREER.length : CAREER.filter((e) => e.k === k).length) + "</small></button>").join("");

  const tlTrack = $("#tl-track"), tlFill = $(".tl-fill", tlTrack), tlEvs = $$(".tl-ev", tlTrack), tlYrs = $$(".tl-yr", tlTrack);
  let tlTops = [];
  const tlLit = [];
  function measureTimeline() {
    /* offsetTop ignores the reveal transform, so these are the resting positions of the noteheads */
    tlTops = tlEvs.map((ev) => ev.hidden ? Infinity : ev.parentNode.parentNode.offsetTop + ev.offsetTop + 14);
  }
  function scrollTimeline(H) {
    const r = tlTrack.getBoundingClientRect();
    if (r.bottom < -H || r.top > 2 * H) return;
    const line = H * 0.6 - r.top;
    tlFill.style.transform = "scaleY(" + Math.min(1, Math.max(0, line / r.height)).toFixed(4) + ")";
    tlEvs.forEach((ev, i) => { const on = tlTops[i] <= line; if (tlLit[i] !== on) { tlLit[i] = on; ev.classList.toggle("lit", on); } });
  }
  $("#tl-filter").addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    const k = b.dataset.k;
    $$("#tl-filter button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    tlEvs.forEach((e) => { e.hidden = k !== "all" && e.dataset.k !== k; });
    tlYrs.forEach((y) => { y.hidden = $$(".tl-ev", y).every((e) => e.hidden); });
    measureTimeline();
    onScroll();
  });
  if ("IntersectionObserver" in window && !reduce) {
    tlTrack.classList.add("tl-anim");
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    tlEvs.forEach((ev) => io.observe(ev));
  }
  measureTimeline();
  window.addEventListener("resize", measureTimeline);
  window.addEventListener("load", () => { measureTimeline(); onScroll(); });
  if (document.fonts) document.fonts.ready.then(() => { measureTimeline(); onScroll(); });

  /* ------------------------------------------------- voicing separators */

  const seps = $$(".kbd[data-sep]").map((kbd) => {
    kbd.innerHTML = WHITE_MIDI.map((m) => '<span class="w" data-m="' + m + '"></span>').join("") +
      BLACK_KEYS.map(([j, m]) => '<span class="k" data-m="' + m + '" style="left:' + ((j + 1) / 14 * 100).toFixed(3) + '%"></span>').join("");
    return { el: kbd.parentElement, keys: $$("[data-m]", kbd), seq: SEPS[+kbd.dataset.sep], at: -1 };
  });
  function setVoicing(sep, idx) {
    if (sep.at === idx) return;
    sep.at = idx;
    const notesOn = sep.seq[idx];
    sep.keys.forEach((k) => k.classList.toggle("on", notesOn.includes(+k.dataset.m)));
  }
  seps.forEach((s) => setVoicing(s, 0));

  /* --------------------------------------------------------- discography */

  $("#albums").innerHTML = ALBUMS.map((a) => {
    const pl = PLAYLIST.findIndex((p) => p.album === a.title);
    return '<article class="album"><div class="cover-wrap"><img src="' + IMG + a.cover + '" alt="Hoes ' + esc(a.title) + '" loading="lazy" width="500" height="500">' +
      (pl >= 0 ? '<button class="cover-play" type="button" data-album="' + pl + '" aria-label="Speel fragmenten van ' + esc(a.title) + '">' + ICON_PLAY + ICON_PAUSE + "</button>" : "") +
      '</div><div class="y">' + a.year + " · " + esc(a.cat) + "</div><h3>" + esc(a.title) + "</h3><p>" + esc(a.band) + "</p>" +
      '<ul class="credits-list">' + a.credits.map((c) => "<li>" + esc(c) + "</li>").join("") + "</ul>" +
      '<div class="album-links">' + (a.listen ? '<a href="' + esc(a.listen) + '">Beluister</a>' : "") +
      (a.buy ? '<a href="' + esc(a.buy) + '">Koop cd · € ' + a.price + "</a>" : "") + "</div></article>";
  }).join("");

  /* -------------------------------------------------------------- player */

  const audio = new Audio();
  audio.preload = "none";
  const previews = {};          /* album index -> [previewUrl by track number] */
  let pAlbum = 0, pTrack = 0, playerVisible = true;
  const player = $("#player"), mini = $("#mini"), wave = $("#wave");

  wave.innerHTML = Array.from({ length: 44 }, (_, i) =>
    '<i style="height:' + (18 + Math.abs(Math.sin(i * 0.55) * 60 + Math.sin(i * 1.7) * 22)).toFixed(0) + "%;animation-delay:" + ((i * 47) % 900) + 'ms"></i>').join("");
  const bars = $$("i", wave);

  /* Apple's public catalogue lookup (JSONP, so it works from any static host). */
  function lookup(a) {
    if (previews[a]) return Promise.resolve(previews[a]);
    return new Promise((resolve, reject) => {
      const cb = "ev_lookup_" + a + "_" + Date.now();
      const s = document.createElement("script");
      const done = () => { delete window[cb]; s.remove(); };
      window[cb] = (data) => {
        done();
        const list = [];
        (data.results || []).forEach((r) => { if (r.wrapperType === "track" && r.previewUrl) list[r.trackNumber - 1] = r.previewUrl; });
        previews[a] = list;
        resolve(list);
      };
      s.onerror = () => { done(); reject(new Error("lookup failed")); };
      s.src = "https://itunes.apple.com/lookup?id=" + PLAYLIST[a].id + "&entity=song&country=be&callback=" + cb;
      document.head.appendChild(s);
    });
  }

  function renderTracks() {
    const al = PLAYLIST[pAlbum];
    $("#tracks").innerHTML = al.tracks.map(([title, sec], i) =>
      '<li><button type="button" data-track="' + i + '"><span class="n">' + (i + 1) + '</span><span class="tt">' + esc(title) + '</span><span class="d">' + mmss(sec) + "</span></button></li>").join("");
  }
  function updatePlayer() {
    const al = PLAYLIST[pAlbum], playing = !audio.paused && !!audio.src;
    $$("[data-now-title]").forEach((el) => { el.textContent = al.tracks[pTrack][0]; });
    $$("[data-now-album]").forEach((el) => { el.textContent = al.album + " · " + al.artist; });
    $$("[data-apple]").forEach((el) => { el.href = al.url; });
    $$("#tracks button").forEach((b, i) => { b.classList.toggle("on", i === pTrack); if (i === pTrack) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    player.classList.toggle("is-playing", playing);
    mini.classList.toggle("is-playing", playing);
    $$("[data-act=toggle]").forEach((b) => b.setAttribute("aria-label", playing ? "Pauzeer" : "Speel fragment"));
    $$(".cover-play").forEach((b) => {
      const on = playing && +b.dataset.album === pAlbum;
      b.classList.toggle("is-playing", on);
      b.setAttribute("aria-label", (on ? "Pauzeer " : "Speel fragmenten van ") + PLAYLIST[+b.dataset.album].album);
    });
    mini.hidden = !(playing && !playerVisible);
  }
  function updateProgress() {
    const dur = audio.duration && isFinite(audio.duration) ? audio.duration : CLIP;
    const f = audio.src ? Math.min(1, audio.currentTime / dur) : 0;
    $("#time-now").textContent = mmss(audio.currentTime || 0);
    bars.forEach((b, i) => b.classList.toggle("on", f > 0 && (i + 0.5) / bars.length <= f));
    $("#mini-bar").style.width = (f * 100).toFixed(1) + "%";
  }

  async function playTrack(a, i, seekTo) {
    const albumChanged = a !== pAlbum;
    pAlbum = a; pTrack = i;
    if (albumChanged) renderTracks();
    updatePlayer();
    try {
      const list = await lookup(a);
      const url = list[i];
      if (!url) throw new Error("no preview");
      if (audio.src !== url) audio.src = url;
      if (seekTo != null) audio.addEventListener("loadedmetadata", () => { audio.currentTime = seekTo * audio.duration; }, { once: true });
      await audio.play();
    } catch (e) {
      window.open(PLAYLIST[a].url, "_blank", "noopener");   /* no preview available: open the album on Apple Music */
    }
    updatePlayer();
  }
  function toggle() {
    if (audio.src && !audio.paused) audio.pause();
    else if (audio.src) audio.play();
    else playTrack(pAlbum, pTrack);
  }
  const step = (d) => { const n = PLAYLIST[pAlbum].tracks.length; playTrack(pAlbum, (pTrack + d + n) % n); };

  document.addEventListener("click", (ev) => {
    const t = ev.target.closest("[data-act], [data-track], .cover-play");
    if (!t) return;
    if (t.dataset.act === "toggle") toggle();
    else if (t.dataset.act === "prev") step(-1);
    else if (t.dataset.act === "next") step(1);
    else if (t.dataset.track != null) playTrack(pAlbum, +t.dataset.track);
    else if (t.classList.contains("cover-play")) {
      const a = +t.dataset.album;
      if (a === pAlbum && audio.src) toggle(); else playTrack(a, 0);
    }
  });
  wave.addEventListener("click", (ev) => {
    const r = wave.getBoundingClientRect(), f = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
    if (audio.src && audio.duration) { audio.currentTime = f * audio.duration; if (audio.paused) audio.play(); }
    else playTrack(pAlbum, pTrack, f);
  });
  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("play", updatePlayer);
  audio.addEventListener("pause", updatePlayer);
  audio.addEventListener("ended", () => step(1));

  renderTracks();
  updatePlayer();
  updateProgress();

  /* --------------------------------------------------------- scroll effects */

  const page = $(".page"), cover = $(".cover"), rootStyle = document.documentElement.style;
  let ticking = false;
  function frame() {
    ticking = false;
    const H = window.innerHeight, sy = Math.max(0, -page.getBoundingClientRect().top);
    const prog = (el) => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (H - r.top) / (H + r.height))); };
    if (!reduce) {
      rootStyle.setProperty("--sy", sy.toFixed(1));
      rootStyle.setProperty("--pc", prog(cover).toFixed(3));
      /* each voicing separator moves to its next chord as it passes the middle of the screen */
      seps.forEach((s) => { const n = s.seq.length; setVoicing(s, Math.min(n - 1, Math.max(0, Math.floor((prog(s.el) - 0.25) / 0.5 * n)))); });
    }
    scrollTimeline(H);
    const r = player.getBoundingClientRect(), vis = r.bottom > 0 && r.top < H;
    if (vis !== playerVisible) { playerVisible = vis; updatePlayer(); }
    document.documentElement.toggleAttribute("data-scrolled", sy > 60);
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  frame();
})();

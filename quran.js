const Q = {
  open: false,
  track: null,
  c: 1,
  v: 1,
  tab: 0,
  catalog: null,
  search: "",
  times: 1,
  readers: {},
  revision: 0,
  favorites: JSON.parse(
    localStorage.getItem("reciterFavorites") || '["Mohamed Fakih"]',
  ),
};
const qName = (c) =>
  lang === "ar" ? QBooks[c - 1].name : QBooks[c - 1].transliteration;
const qVoice = (n = Q.rec) => QReciters[n][lang === "ar" ? "arabic" : "en"];
const qCount = (c) => QBooks[c - 1].total_verses;
const qVerse = () => t("Verse", "Verset", "آية");
const qSourcesTitle = () =>
  t("Sources & credits", "Sources et crédits", "المصادر");
const repeatTitle = () => t("Repeat", "Répéter", "تكرار");
const qLanguages = {
  en: "English",
  fr: "Français",
  ur: "اردو",
  ms: "Melayu",
  tr: "Türkçe",
  id: "Indonesia",
  ar: "العربية",
};
const qEsc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function qInit() {
  if (Q.marks) return;
  Q.rec = read("qrVoice", 0);
  Q.tr = read("qrTranslation", lang);
  Q.marks = read("qrMarks", []);
  Q.paper = read("qrPageView",false);
}
function openQ(c, v) {
  qInit();
  if (!c) [c, v] = Q.track ? [Q.track.c, Q.track.v] : read("qrLast", [1, 1]);
  let path = "#quran/" + c + "/" + v;
  if (!Q.open) history.pushState(null, "", path);
  else history.replaceState(null, "", path);
  qRoute();
}
function qRoute() {
  if (X.open) closeDiscover(false);
  if (L.open) closeLib(false);
  if (D.open) closeDaily(false);
  if (P.open) closePrayer(false);
  qInit();
  let [, c, v] = location.hash.split("/").map(Number);
  Q.c = Number.isInteger(c) && QBooks[c - 1] ? c : 1;
  Q.v = Number.isInteger(v) && v >= 1 && v <= qCount(Q.c) ? v : 1;
  Q.open = true;
  Q.search = "";
  Q.drawer = false;
  Q.times = Q.track?.c === Q.c && !Q.track.done ? Q.track.times : 1;
  $("main").hidden = true;
  $("#library").hidden = false;
  store("qrLast", [Q.c, Q.v]);
  render();
}
function closeQ(clear = true) {
  Q.open = false;
  $("#library").hidden = true;
  $("main").hidden = false;
  if (clear)
    history.replaceState(null, "", location.pathname + location.search);
  document.title = "UmmahWave · Islamic Radio";
}
function qLoad(code) {
  if (QTexts[code]) return Promise.resolve();
  return (Q.readers[code] ??= new Promise((resolve, reject) => {
    let el = document.createElement("script");
    el.src = "verses-" + code + ".js";
    el.onload = () => (QTexts[code] ? resolve() : reject());
    el.onerror = () => {
      delete Q.readers[code];
      reject();
    };
    document.head.append(el);
  }));
}
function qLabel(c) {
  let b = QBooks[c - 1];
  return (
    (b.type === "meccan"
      ? t("Meccan", "Mecquoise", "مكية")
      : t("Medinan", "Médinoise", "مدنية")) +
    " · " +
    b.total_verses +
    " " +
    t("verses", "versets", "آيات")
  );
}
const qTabs = () => [
  t("Surahs", "Sourates", "السور"),
  t("Reciters", "Récitateurs", "القراء"),
  t("Saved", "Signets", "المحفوظات"),
];
function qDrawer(set) {
  Q.drawer = set;
  $("#library").classList.toggle("drawer", set);
}
function qTab(i) {
  Q.tab = i;
  Q.catalog = null;
  Q.search = "";
  qSide();
  $("#qlist").scrollTop = 0;
}
function qBrowse(i) {
  Q.catalog = i;
  Q.search = "";
  qSide();
  $("#qlist").scrollTop = 0;
}

const qChannelVideos = {
  "Omar Hisham Al-Arabi": {
    2: ["1aDXh6yELHQ", 8957],
    3: ["Wm8v3qytyoM", 3958],
    5: ["zCq60_RN9Oo", 2873],
    6: ["FpSvOtVJDmk", 3100],
    7: ["j9F8ruNHT_g", 3211],
    8: ["Sw8iARA2WKw", 2020],
    13: ["NS-pDhYYzX4", 1260],
    14: ["hut4cO0fBEw", 1291],
    15: ["z4riptWsrGU", 806],
    19: ["K-X0YrHhgq0", 1140],
    21: ["gTF6RUYXtO4", 1195],
    23: ["PV7HofmlvZk", 1456],
    26: ["OslbK5osJj4", 1891],
    27: ["ymK7Uqu2hbo", 1186],
    30: ["CGCzgyf3t6o", 1065],
    31: ["-dv8cEan4Wo", 740],
    34: ["xmy7lwF3gxY", 872],
    37: ["3hKGmZjxAwI", 1387],
    38: ["0fPevHa24wo", 1160],
    39: ["xG4QhjsTrN4", 1289],
    41: ["_D_X_SOdXqc", 888],
    42: ["uyW1RIJLb8I", 1175],
    43: ["ASEGjbDroCg", 873],
    47: ["u8EEQdR-A0A", 775],
    48: ["NTLSD54BQNc", 625],
    57: ["C9m5JqCsLXg", 634],
    65: ["xW4zIgcAdpI", 344],
    74: ["WWgeHEH3xvg", 435],
    83: ["FC-U6Q9iSEg", 251],
    84: ["fZrn_1rIRnA", 153],
  },
  "Abdulaziz Al-Sheim": { 36: ["_NZ7FMo-OJ0", 1048], 93: ["tZZXV9Vur6U", 183] },
};
function qVideo(rec, c) {
  return qChannelVideos[QReciters[rec]?.en]?.[c]?.[0];
}
function qWatch(c, rec = Q.catalog) {
  const id = qVideo(rec, c);
  if (!id) return;
  dismissPlayer();
  const d = document.createElement("dialog");
  d.className = "qWatch";
  d.setAttribute("aria-labelledby", "qVideoTitle");
  d.innerHTML =
    '<div class="flex space"><strong id="qVideoTitle"></strong>' +
    btn(
      "x",
      t("Close", "Fermer", "إغلاق"),
      "this.closest('dialog').close()",
      "circle",
    ) +
    "</div>";
  const title = qVoice(rec) + " · " + qName(c);
  d.querySelector("strong").textContent = title;
  const frame = document.createElement("iframe");
  frame.title = title;
  frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.src =
    "https://www.youtube.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0";
  d.append(frame);
  d.onclose = () => d.remove();
  d.onclick = (e) => {
    if (e.target === d) d.close();
  };
  document.body.append(d);
  d.showModal();
}
function qAvailable(rec, c) {
  return !QReciters[rec].chapters || QReciters[rec].chapters.includes(c);
}
function qWhole(rec, c = Q.c) {
  let v = QReciters[rec];
  return !!v.extra?.[c] || (!!v.provider && !v.read);
}
function qTotal(i = Q.catalog) {
  let v = QReciters[i],
    n = v.chapters?.length || 114;
  return (
    n +
    " " +
    t("Surahs", "sourates", "سورة") +
    (qChannelVideos[v.en]
      ? " + " +
        Object.keys(qChannelVideos[v.en]).length +
        t(" videos", " vidéos", " فيديو")
      : "") +
    (qWhole(i, 0) && !qChannelVideos[v.en]
      ? " · " + t("Surah audio", "Sourates audio", "صوت السورة")
      : "") +
    (v.edition?.includes("Warsh")
      ? " · " + t("Warsh", "Warch", "ورش")
      : v.edition?.includes("Aldori")
        ? " · " + t("Al-Duri", "Ad-Douri", "الدوري")
        : "")
  );
}
function qMissing() {
  toast(
    t(
      "This reciter has no recording for this Surah.",
      "Cette sourate est indisponible pour ce récitateur.",
      "لا يتوفر تسجيل لهذه السورة بصوت هذا القارئ.",
    ),
  );
}
function qNoTiming() {
  toast(
    t(
      "Only full Surah playback is available for this recording.",
      "Seule la lecture de la sourate entière est disponible.",
      "يتوفر تشغيل السورة كاملة فقط لهذا التسجيل.",
    ),
  );
}
async function qFetchTiming(v, c) {
  let url =
    "https://www.mp3quran.net/api/v3/ayat_timing?surah=" +
    c +
    "&read=" +
    v.read;
  let data = await (
    await fetch(url, { signal: AbortSignal.timeout(8500) })
  ).json();
  let rows = data.filter((x) => +x.ayah > 0);
  if (
    rows.length !== qCount(c) ||
    rows.some(
      (x, i) =>
        +x.ayah !== i + 1 ||
        !(+x.end_time > +x.start_time) ||
        (i && +x.start_time <= +rows[i - 1].start_time),
    )
  )
    throw Error("Incomplete verse timing");
  v.timings ??= [];
  return (v.timings[c - 1] = rows.map((x) => [+x.start_time, +x.end_time]));
}
function qCatalogOpen(c, play) {
  const same = Q.track?.rec === Q.catalog && Q.track.c === c && !Q.track.done;
  if (play && same && (!audio.paused || busy)) return qToggle();
  Q.rec = Q.catalog;
  store("qrVoice", Q.rec);
  openQ(c, same ? Q.track.v : 1);
  if (play) same ? qToggle() : qBegin(c, 1, qCount(c), 1);
}
function qCatalogControls() {
  if (Q.catalog === null) return;
  for (const control of document.querySelectorAll(".qchapter [data-surah]")) {
    const c = Number(control.dataset.surah);
    const active =
      Q.track?.rec === Q.catalog && Q.track.c === c && (busy || !audio.paused);
    const icon = active ? "pause" : "play";
    if (control.dataset.icon === icon) continue;
    control.dataset.icon = icon;
    control.innerHTML = ico(icon);
    control.title =
      (active
        ? t("Pause", "Pause", "إيقاف مؤقت")
        : t("Play", "Écouter", "تشغيل")) +
      " " +
      qName(c) +
      " · " +
      qVoice(Q.catalog);
    control.setAttribute("aria-label", control.title);
  }
}
function qSide() {
  $("#qside").innerHTML =
    '<div class="flex space"><h1>' +
    t("Quran library", "Le Coran", "مكتبة القرآن") +
    "</h1>" +
    btn("x", "Close", "qDrawer(false)", "mobileOnly") +
    '</div><div class="qtabs">' +
    qTabs()
      .map((x, i) =>
        btn("", x, "qTab(" + i + ")", Q.tab === i ? "selected" : "", x),
      )
      .join("") +
    "</div>" +
    (Q.catalog === null
      ? ""
      : '<div class="qprofile flex">' +
        btn("arrow-left", qTabs()[1], "qTab(1)", "circle") +
        '<span class="copy"><strong>' +
        qVoice(Q.catalog) +
        "</strong><small>" +
        qTotal() +
        "</small></span>" +
        qHeart(Q.catalog) +
        "</div>") +
    '<label class="search">' +
    ico("search") +
    '<input type="search" oninput="Q.search=this.value;qList()" placeholder="' +
    (Q.tab === 1 && Q.catalog === null
      ? t("Search reciters", "Rechercher un récitateur", "ابحث عن قارئ")
      : t(
          "Surah name or number",
          "Nom ou numéro de sourate",
          "اسم السورة أو رقمها",
        )) +
    '"></label><div id="qlist"></div>';
  $("#qside input").value = Q.search;
  qList();
  $("#qlist .active")?.scrollIntoView({ block: "nearest" });
}
function qNorm(s) {
  return String(s)
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f\u064b-\u065f\s’'\-]/g, "")
    .replace(/([aiueo])\1/g, "$1")
    .replace(/ah$/, "a");
}
function qList() {
  let search = qNorm(Q.search),
    html = "";
  if (Q.tab === 1 && Q.catalog === null) html = qRecRows(search, true);
  else
    for (let key of Q.tab === 2 ? Q.marks : QBooks.map((b) => b.id + ":1")) {
      let [c, v] = key.split(":").map(Number),
        b = QBooks[c - 1];
      const video = Q.catalog !== null && qVideo(Q.catalog, c);
      if (Q.catalog !== null && !video && !qAvailable(Q.catalog, c)) continue;
      if (
        ![b.name, b.transliteration, b.translation, c, key].some((s) =>
          qNorm(s).includes(search),
        )
      )
        continue;
      if (video) {
        html +=
          '<div class="qchapter flex"><button type="button" class="qrow" onclick="qWatch(' +
          c +
          ')"><span class="qnum">' +
          c +
          '</span><span class="copy"><strong>' +
          b.transliteration +
          "</strong><small>" +
          t("Video", "Vidéo", "فيديو") +
          ' · YouTube</small></span><span lang="ar" class="arab">' +
          b.name +
          "</span></button>" +
          btn(
            "play",
            t("Watch", "Regarder", "مشاهدة") + " " + qName(c),
            "qWatch(" + c + ")",
            "circle solid",
          ) +
          "</div>";
        continue;
      }
      const selected =
        c === Q.c &&
        (Q.catalog === null ? !Q.tab || Q.v === v : Q.catalog === Q.rec);
      if (Q.catalog !== null)
        html +=
          '<div class="qchapter flex ' + (selected ? "active" : "") + '">';
      html +=
        '<button class="qrow ' +
        (selected ? "active" : "") +
        (Q.catalog === null
          ? '" onclick="openQ('
          : '" onclick="qCatalogOpen(') +
        c +
        "," +
        (Q.catalog === null ? v : "false") +
        ')"><span class="qnum">' +
        c +
        '</span><span class="copy"><strong>' +
        b.transliteration +
        "</strong><small>" +
        (Q.tab === 2
          ? qVerse() + " " + v
          : qLabel(c) +
            (Q.catalog !== null && QReciters[Q.catalog].extra?.[c]
              ? " · " + t("Surah audio", "Sourate audio", "صوت السورة")
              : "")) +
        '</small></span><span lang="ar" class="arab">' +
        b.name +
        "</span></button>";
      if (Q.catalog !== null)
        html +=
          '<button class="circle solid" data-surah="' +
          c +
          '" onclick="qCatalogOpen(' +
          c +
          ',true)"></button></div>';
    }
  $("#qlist").innerHTML =
    html ||
    '<div class="empty">' +
      (Q.tab === 2 && !Q.marks.length
        ? t(
            "Bookmark a verse to save it here.",
            "Ajoutez un signet à un verset.",
            "احفظ آية لتظهر هنا.",
          )
        : t("No results", "Aucun résultat", "لا نتائج")) +
      "</div>";
  qCatalogControls();
}
function qRecRows(search = "", browse = false) {
  return QReciters.map((r, i) =>
    qNorm(r.en + r.arabic + (r.alias || "")).includes(search)
      ? '<div class="recRow flex">' +
        btn(
          i === Q.rec ? "check" : "mic",
          qVoice(i),
          (browse ? "qBrowse(" : "qSetVoice(") + i + ")",
          "qrow " + (i === Q.rec ? "active" : ""),
          browse
            ? '<span class="copy"><strong>' +
                qVoice(i) +
                "</strong><small>" +
                qTotal(i) +
                "</small></span>" +
                ico("chevron-right")
            : qVoice(i) + " · " + qTotal(i),
        ) +
        qHeart(i) +
        "</div>"
      : "",
  ).join("");
}
function qSetVoice(i) {
  if (!qAvailable(i, Q.c)) {
    if (qVideo(i, Q.c)) {
      modal.close();
      return qWatch(Q.c, i);
    }
    modal.close();
    qTab(1);
    qBrowse(i);
    qDrawer(true);
    return qMissing();
  }
  cancelRun();
  modal.close();
  Q.rec = i;
  store("qrVoice", i);
  qDrawer(false);
  if (Q.catalog !== null) qBrowse(i);
  else qList();
  qTools();
  if (Q.track) {
    let a = { ...Q.track, rec: i };
    if (qWhole(i) || qWhole(i, a.c) || !qAvailable(i, a.c))
      Object.assign(a, {
        c: Q.c,
        v: 1,
        start: 1,
        end: qCount(Q.c),
        whole: qWhole(i),
      });
    Q.track = a;
    if (!audio.paused || busy) qPlay(a);
    else {
      ++attempt;
      releaseLive();
      player();
    }
  } else player();
}
function qPickVoice() {
  show(qTabs()[1], qRecRows());
}
function qTools() {
  $("#library").classList.toggle("surahOnly", qWhole(Q.rec));
  $("#library").classList.toggle("noRecitation", !qAvailable(Q.rec, Q.c));
  let c = Q.c,
    go = t("Go to verse", "Aller au verset", "انتقل إلى آية");
  $("#qtools").innerHTML =
    btn("list", qTabs()[0], "qDrawer(true)", "btn mobileOnly") +
    btn(
      "mic",
      qTabs()[1],
      "qPickVoice()",
      "btn qvoice",
      "<span>" + qVoice() + "</span>" + ico("chevron-down"),
    ) +
    '<label class="btn qselect">' +
    ico("languages") +
    '<select aria-label="Translation" onchange="Q.tr=this.value;store(\'qrTranslation\',Q.tr);qText()">' +
    Object.entries(qLanguages)
      .map(
        ([k, n]) =>
          '<option value="' +
          k +
          '" ' +
          (Q.tr === k ? "selected" : "") +
          ">" +
          (k === "ar" ? t("Arabic only", "Arabe seul", "العربية فقط") : n) +
          "</option>",
      )
      .join("") +
    "</select></label>" +
    btn(
      "repeat",
      repeatTitle(),
      "qRepeat()",
      "btn " + (Q.times !== 1 ? "active" : ""),
      "<span>" +
        repeatTitle() +
        "</span>" +
        (Q.times === 1 ? "" : Q.times === 0 ? "∞" : Q.times + "×"),
    ) +
    '<label class="btn qselect jump"><select id="qjump" aria-label="' +
    go +
    '" onchange="openQ(' +
    c +
    ',+this.value)">' +
    Array.from(
      { length: qCount(c) },
      (_, i) =>
        '<option value="' +
        (i + 1) +
        '" ' +
        (Q.v === i + 1 ? "selected" : "") +
        ">" +
        qVerse() +
        " " +
        (i + 1) +
        "</option>",
    ).join("") +
    "</select></label>";
}
function renderQ() {
  let b = QBooks[Q.c - 1];
  document.title = b.transliteration + " · UmmahWave";
  $("#library").innerHTML =
    '<section id="qside"></section><div class="reader"><div id="qtools"></div><div id="qrModes"></div><div id="qscroll"><div class="qinner"><div class="qbanner"><div class="arab" lang="ar">' +
    b.name +
    "</div><h2>" +
    b.id +
    ". " +
    b.transliteration +
    "</h2><div>" +
    qLabel(Q.c) +
    '</div><div id="qstart"></div></div><div id="qverses"></div></div></div></div>';
  qViewBar();
  qDrawer(Q.drawer);
  qSide();
  qTools();
  qText();
  syncQ();
}
async function qText() {
  const rev = ++Q.revision,
    el = $("#qverses");
  el.innerHTML = '<div class="empty">…</div>';
  try {
    await Promise.all([qLoad("ar"), qLoad(Q.paper?"ar":Q.tr)]);
  } catch {
    el.innerHTML = btn("refresh-cw", "Retry", "qText()", "btn", "Retry");
    return;
  }
  if (rev !== Q.revision || !Q.open) return;
  if(Q.paper)return qPaperText();
  let c = Q.c,
    e = QEditions[Q.tr],
    tr = e ? QTexts[Q.tr][c - 1].verses : null;
  el.innerHTML =
    '<div class="qcredit flex space"><span><a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil</a>' +
    (e
      ? ' · <a href="' +
        e.source +
        '" target="_blank" rel="noopener">QuranEnc · ' +
        qEsc(e.author.split(" - ").pop()) +
        " v" +
        e.version +
        "</a>"
      : "") +
    "</span>" +
    btn("more-horizontal", qSourcesTitle(), "qSources()") +
    "</div>" +
    QTexts.ar[c - 1].verses
      .map(({ id: v, text }) => {
        let m = tr?.[v - 1];
        return (
          '<article id="verse' +
          v +
          '"><div class="vactions"><b dir="ltr">' +
          c +
          ":" +
          v +
          '</b><button aria-label="Play ' +
          c +
          ":" +
          v +
          '" onclick="qClick(' +
          v +
          ')" class="circle solid">' +
          ico("play") +
          "</button>" +
          btn(
            "bookmark",
            qTabs()[2],
            "qMark(" + v + ")",
            "mark " + (Q.marks.includes(c + ":" + v) ? "liked" : ""),
          ) +
          btn("repeat", repeatTitle(), "qRepeat(" + v + ")") +
          memoryButton(c, v) +
          '</div><div class="vtext">' + studyVerse(c,v,text,m) + (m && studyMode!==2 ? '<p dir="' +
              e.direction +
              '" lang="' +
              Q.tr +
              '">' +
              qEsc(m.translation) +
              "</p>" +
              (m.footnotes
                ? "<details><summary>" +
                  t("Notes", "Notes", "ملاحظات") +
                  '</summary><p dir="' +
                  e.direction +
                  '">' +
                  qEsc(m.footnotes) +
                  "</p></details>"
                : "")
            : "") +
          "</div></article>"
        );
      })
      .join("") +
    '<div class="flex space qend">' +
    (c > 1
      ? btn(
          "chevron-left",
          qName(c - 1),
          "openQ(" + (c - 1) + ",1)",
          "btn",
          qName(c - 1),
        )
      : "<span></span>") +
    (c < 114
      ? btn(
          "chevron-right",
          qName(c + 1),
          "openQ(" + (c + 1) + ",1)",
          "btn",
          qName(c + 1),
        )
      : "") +
    "</div>";
  syncQ();
  qReveal(true);
}
function qReveal(force = false) {
  if (!Q.open) return;
  if(Q.paper)return qPaperReveal(force);
  const sc = $("#qscroll"),
    v = $("#verse" + Q.v);
  if (!v) return;
  if (Q.v === 1 && force) sc.scrollTop = 0;
  else {
    const d = v.getBoundingClientRect().top - sc.getBoundingClientRect().top;
    if (force || d < 0 || d + Math.min(v.offsetHeight, 220) > sc.clientHeight)
      sc.scrollTop += d - 8;
  }
}
function qMark(v) {
  const key = Q.c + ":" + v;
  Q.marks = Q.marks.includes(key)
    ? Q.marks.filter((x) => x !== key)
    : [key, ...Q.marks];
  store("qrMarks", Q.marks);
  $("#verse" + v + " .mark").classList.toggle("liked", Q.marks.includes(key));
  if (Q.tab === 2) qList();
}
function qSources() {
  const e = QEditions[Q.tr];
  show(
    qSourcesTitle(),
    '<a class="accent" href="https://tanzil.net" target="_blank">Tanzil Project ↗</a><p>' +
      QTexts.ar[0].notice +
      "</p>" +
      (e
        ? '<a class="accent" href="' +
          e.source +
          '" target="_blank">QuranEnc.com ↗</a><p>' +
          qEsc(e.author) +
          " · " +
          e.edition +
          " v" +
          e.version +
          "</p>"
        : "") +
      '<a class="accent" href="https://quran-json.risanb.com/" target="_blank">Quran JSON ↗</a><p>' +
      (QReciters[Q.rec].extra?.[Q.c]
        ? xLink(
            QReciters[Q.rec].extra[Q.c].url,
            QReciters[Q.rec].extra[Q.c].label,
          ) + " · © "
        : QReciters[Q.rec].provider
          ? qEsc(QReciters[Q.rec].provider) + " · © "
          : QReciters[Q.rec].timings
            ? '<a href="https://www.mp3quran.net/eng/api" target="_blank">MP3Quran ↗</a> · © '
            : '<a href="https://alquran.cloud/terms-and-conditions" target="_blank">AlQuran Cloud · Islamic Network ↗</a> · © ') +
      qVoice() +
      "</p>",
  );
}
function qRepeat(v) {
  if (qWhole(Q.rec)) return qNoTiming();
  let a = Q.track,
    c = v ? Q.c : Q.open ? Q.c : a.c,
    from = v || (a?.c === c ? a.v : Q.v),
    times = a?.c === c ? a.times : Q.times;
  show(
    repeatTitle() + " · " + qName(c),
    '<form id="qloop"><div class="flex"><label>' +
      t("First verse", "Début", "من الآية") +
      '<input name="start" type="number" required min="1" max="' +
      qCount(c) +
      '" value="' +
      from +
      '"></label><label>' +
      t("Last verse", "Fin", "إلى الآية") +
      '<input name="end" type="number" required min="1" max="' +
      qCount(c) +
      '" value="' +
      from +
      '"></label></div><p>' +
      t("Play the selection", "Nombre de lectures", "عدد مرات التشغيل") +
      '</p><div class="qtimes">' +
      [1, 3, 5, 10, 0]
        .map(
          (n) =>
            '<label><input type="radio" name="times" value="' +
            n +
            '" ' +
            (n === (times === 1 ? 3 : times) ? "checked" : "") +
            "><span>" +
            (n === 0 ? "∞" : n + "×") +
            "</span></label>",
        )
        .join("") +
      '</div><button class="btn primary">' +
      ico("play") +
      t("Play selection", "Lire la sélection", "تشغيل المقطع") +
      "</button></form>" +
      btn(
        "list-music",
        "Continue",
        "qContinue(" + c + "," + from + ")",
        "btn",
        t(
          "Continue without repeating",
          "Continuer sans répétition",
          "متابعة دون تكرار",
        ),
      ),
  );
  let f = $("#qloop");
  f.onsubmit = (ev) => {
    ev.preventDefault();
    let data = new FormData(f),
      start = +data.get("start"),
      end = +data.get("end");
    if (end < start) {
      f.elements.end.min = start;
      f.reportValidity();
      f.elements.end.min = 1;
      return;
    }
    modal.close();
    qBegin(c, start, end, +data.get("times"));
  };
}
function qContinue(c, v) {
  modal.close();
  let a = Q.track;
  if (a?.c === c && a.v === v && !audio.paused) {
    Object.assign(a, { start: v, end: qCount(c), times: 1, round: 1 });
    Q.times = 1;
    player();
    return;
  }
  qBegin(c, v, qCount(c), 1);
}
function qClick(v) {
  if (qWhole(Q.rec) && v !== 1) return qNoTiming();
  if (
    !Q.track?.done &&
    Q.track?.c === Q.c &&
    Q.track.rec === Q.rec &&
    Q.track.v === v
  )
    return qToggle();
  qBegin(Q.c, v, qCount(Q.c), 1);
}
function qBegin(c, start, end, times) {
  const rec = Q.rec;
  cancelRun();
  Q.rec = rec;
  Q.times = times;
  qPlay({ c, v: start, start, end, times, round: 1, rec: Q.rec });
}
async function qPlay(a, source = 0) {
  if (!qAvailable(a.rec, a.c)) {
    if (L.run) cancelRun();
    return qMissing();
  }
  const voice = QReciters[a.rec];
  if (qWhole(a.rec, a.c) && (a.v !== 1 || a.end !== qCount(a.c))) {
    if (L.run) cancelRun();
    return qNoTiming();
  }
  xLeave();
  let token = ++attempt;
  busy = true;
  failed = false;
  releaseLive();
  Q.track = a;
  a.source = source;
  a.done = false;
  let timing = voice.timings?.[a.c - 1];
  if (voice.read && !voice.extra?.[a.c] && !timing) {
    player();
    try {
      timing = await qFetchTiming(voice, a.c);
    } catch {
      if (token !== attempt) return;
      if (a.v !== 1 || a.end !== qCount(a.c)) {
        busy = false;
        failed = true;
        player();
        return qNoTiming();
      }
    }
    if (token !== attempt || Q.track !== a || !busy) return;
  }
  a.whole = !!voice.provider && !timing;
  if (a.whole)
    audio.src =
      voice.extra?.[a.c]?.path ||
      directSurahs[voice.urls[0]+"-"+String(a.c).padStart(3,"0")] || voice.urls[0].replace("{surah}", String(a.c).padStart(3, "0"));
  else if (timing) {
    if (
      !voice.provider &&
      a.c === 37 &&
      ([159, 160].includes(a.v) || [158, 159].includes(a.end))
    ) {
      if (a.v === 159 || a.v === 160) a.v = a.start = 158;
      if (a.end === 158 || a.end === 159) a.end = 160;
      toast(
        t(
          "Verses 158–160 share one audio segment.",
          "Les versets 158 à 160 sont regroupés.",
          "الآيات 158 إلى 160 في مقطع واحد.",
        ),
      );
    }
    const start = a.v === 1 ? 0 : timing[a.v - 1][0] / 1000;
    audio.src =
      QReciters[a.rec].urls[source].replace(
        "{surah}",
        String(a.c).padStart(3, "0"),
      ) + (start ? "#t=" + start : "");
    Q.ticker = setInterval(() => qTimedTick(a, timing), 65);
  } else
    audio.src = QReciters[a.rec].urls[source].replace(
      "{ayah}",
      QBooks[a.c - 1].offset + a.v,
    );
  player();
  rows();
  audio.play().catch(() => {
    if (token === attempt && !failed) qError();
  });
}
function qError() {
  let a = Q.track;
  if (!a || failed) return;
  if (QReciters[a.rec].urls[a.source + 1]) return qPlay(a, a.source + 1);
  busy = false;
  failed = true;
  player();
  toast(
    t(
      "Could not load this verse. Retry or choose a different reciter.",
      "Lecture impossible. Réessayez ou changez de récitateur.",
      "تعذر تشغيل الآية. أعد المحاولة أو اختر قارئاً آخر.",
    ),
  );
}
function qStarted() {
  const a = Q.track;
  store("qrLast", [a.c, a.v]);
  if (Q.open && Q.c === a.c && Q.rec === a.rec) {
    Q.v = a.v;
    history.replaceState(null, "", "#quran/" + a.c + "/" + a.v);
    qReveal();
  }
  if ("mediaSession" in navigator)
    navigator.mediaSession.metadata = new MediaMetadata({
      title: qName(a.c) + " · " + a.v,
      artist: qVoice(a.rec),
      album: "UmmahWave",
    });
  player();
}
function qToggle() {
  if (!Q.track) return qClick(qWhole(Q.rec) ? 1 : Q.v);
  let a = Q.track;
  if (busy && !audio.getAttribute("src")) {
    ++attempt;
    busy = false;
    player();
    return;
  }
  if (a.done) return qPlay({ ...a, round: 1, v: a.start });
  if (failed || !audio.getAttribute("src")) return qPlay(a);
  let token = ++attempt;
  if (!audio.paused || busy) {
    busy = false;
    audio.pause();
    player();
  } else {
    busy = true;
    player();
    audio.play().catch(() => {
      if (attempt === token) qError();
    });
  }
}
function qEnded() {
  let a = Q.track;
  if (a.whole || QReciters[a.rec].timings) {
    clearInterval(Q.ticker);
    a.v = a.end;
  }
  if (a.v < a.end) return qPlay({ ...a, v: a.v + 1 });
  if (!a.times || a.round < a.times)
    return qPlay({ ...a, v: a.start, round: a.round + 1 });
  a.done = true;
  if (L.run) return runMove(1);
  audio.pause();
  busy = false;
  Q.times = 1;
  player();
}
function qStep(d) {
  let { c, v } = Q.track || Q;
  const rec = Q.track?.rec ?? Q.rec;
  if (qWhole(rec, c) || Q.track?.whole) {
    let chapters = QBooks.map((b) => b.id).filter((id) => qAvailable(rec, id));
    Q.rec = rec;
    let next =
      chapters[(chapters.indexOf(c) + d + chapters.length) % chapters.length];
    if (Q.open) openQ(next, 1);
    return qBegin(next, 1, qCount(next), 1);
  }
  v += d;
  if (v < 1) {
    if (c === 1) v = 1;
    else v = qCount(--c);
  }
  if (v > qCount(c)) {
    if (c === 114) return;
    c++;
    v = 1;
  }
  if (qWhole(rec, c)) v = 1;
  if (Q.open && Q.c !== c) openQ(c, v);
  qBegin(c, v, qCount(c), 1);
}
function qMode() {
  if (X.track) return false;
  if (L.run && !Q.track) return false;
  return !!Q.track || (Q.open && audio.paused && !busy);
}
function qFooter() {
  const a = Q.track || { c: Q.c, v: Q.v, rec: Q.rec, times: 1 },
    active = !audio.paused || busy;
  return (
    '<button class="mainlink" onclick="openQ(' +
    a.c +
    "," +
    a.v +
    ')"><span class="qcover">' +
    ico("book-open") +
    '</span><span class="copy"><strong>' +
    qName(a.c) +
    (a.whole || qWhole(a.rec, a.c) ? "" : " · " + a.v) +
    (a.times !== 1 ? " · " + a.round + "/" + (a.times || "∞") : "") +
    "</strong><small>" +
    qVoice(a.rec) +
    '</small></span></button></div><div class="flex transport">' +
    btn(
      "skip-back",
      qWhole(a.rec, a.c) ? "Previous Surah" : "Previous verse",
      "step(-1)",
    ) +
    btn(
      failed && Q.track ? "refresh-cw" : active ? "pause" : "play",
      active ? "Pause" : "Play",
      "qToggle()",
      "circle primary",
    )
  );
}
function syncQ() {
  if (!Q.open) return;
  qCatalogControls();
  let a = Q.track,
    here = a?.c === Q.c && a.rec === Q.rec,
    active = here && (busy || !audio.paused);
  if (qVideo(Q.rec, Q.c)) {
    let label = t("Watch on this page", "Voir ici", "شاهد هنا");
    $("#qstart").innerHTML = btn(
      "play",
      label,
      "qWatch(Q.c,Q.rec)",
      "btn primary solid",
      label,
    );
    qTools();
    return;
  }
  if (!qAvailable(Q.rec, Q.c)) {
    let label = t(
      "Choose another reciter",
      "Changer de récitateur",
      "اختر قارئًا آخر",
    );
    $("#qstart").innerHTML = btn(
      "mic",
      label,
      "qPickVoice()",
      "btn primary solid",
      label,
    );
    qTools();
    return;
  }
  let title = active
    ? "Pause"
    : here && !a.done
      ? t("Resume", "Reprendre", "متابعة")
      : Q.v > 1 && !qWhole(Q.rec)
        ? t("Play from verse ", "Lire à partir du verset ", "تشغيل من الآية ") +
          Q.v
        : t("Play Surah", "Lire la sourate", "تشغيل السورة");
  $("#qstart").innerHTML = btn(
    active ? "pause" : "play",
    title,
    here && !a.done
      ? "qToggle()"
      : "qBegin(Q.c,qWhole(Q.rec)?1:Q.v,qCount(Q.c),1)",
    "btn primary solid",
    title,
  );
  if(Q.paper){qTools();return;}
  let old = $("#qverses article.now");
  if (old) {
    old.classList.remove("now");
    old.querySelector("button").innerHTML = ico("play");
  }
  let verse = $("#verse" + (here ? a.v : Q.v));
  if (verse && !a?.whole && !qWhole(Q.rec)) {
    verse.classList.add("now");
    verse.querySelector("button").innerHTML = ico(active ? "pause" : "play");
  }
  qTools();
}
function qHeart(i) {
  const liked = Q.favorites.includes(QReciters[i].en);
  const label =
    (liked
      ? t("Remove from favorites", "Retirer des favoris", "إزالة من المفضلة")
      : t("Add to favorites", "Ajouter aux favoris", "إضافة إلى المفضلة")) +
    " · " +
    qVoice(i);
  return (
    '<span data-favorite="' +
    i +
    '">' +
    btn("heart", label, "qLove(" + i + ")", liked ? "liked" : "heart") +
    "</span>"
  );
}
function qLove(i) {
  const name = QReciters[i].en;
  Q.favorites = Q.favorites.includes(name)
    ? Q.favorites.filter((x) => x !== name)
    : [name, ...Q.favorites];
  store("reciterFavorites", Q.favorites);
  document
    .querySelectorAll('[data-favorite="' + i + '"]')
    .forEach((el) => (el.outerHTML = qHeart(i)));
  if (!Q.open && page === 1) rows();
}
function qFavSummary() {
  return (
    qTabs()[1] +
    " · " +
    Q.favorites.length +
    "   /   " +
    t("Stations", "Radios", "الإذاعات") +
    " · " +
    fav.length
  );
}
function qFavorites() {
  const saved = Q.favorites
    .map((name) => QReciters.findIndex((r) => r.en === name))
    .filter(
      (i) =>
        i >= 0 &&
        qNorm(
          QReciters[i].en + QReciters[i].arabic + (QReciters[i].alias || ""),
        ).includes(qNorm(query)),
    );
  return (
    (saved
      .map(
        (i) =>
          '<div class="recRow flex">' +
          btn(
            "mic",
            qVoice(i),
            "qFromFavorites(" + i + ")",
            "qrow",
            '<span class="copy"><strong>' +
              qVoice(i) +
              "</strong><small>" +
              qTotal(i) +
              "</small></span>" +
              ico("chevron-right"),
          ) +
          qHeart(i) +
          "</div>",
      )
      .join("") ||
      "<small>" +
        t("No matching reciters", "Aucun récitateur", "لا يوجد قراء") +
        "</small>") +
    '<h2 class="radioHeading">' +
    t("Radio stations", "Radios", "الإذاعات") +
    "</h2>"
  );
}
function qFromFavorites(i = null) {
  qInit();
  Q.tab = 1;
  Q.catalog = i;
  if (i !== null) {
    Q.rec = i;
    store("qrVoice", i);
  }
  openQ();
  qDrawer(true);
  $("#qlist").scrollTop = 0;
}
function qTimedTick(a, timing) {
  if (Q.track !== a || audio.paused || audio.seeking || busy || failed) return;
  let ms = audio.currentTime * 1000;
  if (a.end < timing.length && ms >= timing[a.end - 1][1]) {
    clearInterval(Q.ticker);
    qEnded();
    return;
  }
  let v = a.v;
  while (v < a.end && ms >= timing[v][0]) v++;
  if (v !== a.v) {
    a.v = v;
    qStarted();
  }
}
// Reader views extension
const qrStarts=[[1,1],[2,1],[2,6],[2,17],[2,25],[2,30],[2,38],[2,49],[2,58],[2,62],[2,70],[2,77],[2,84],[2,89],[2,94],[2,102],[2,106],[2,113],[2,120],[2,127],[2,135],[2,142],[2,146],[2,154],[2,164],[2,170],[2,177],[2,182],[2,187],[2,191],[2,197],[2,203],[2,211],[2,216],[2,220],[2,225],[2,231],[2,234],[2,238],[2,246],[2,249],[2,253],[2,257],[2,260],[2,265],[2,270],[2,275],[2,282],[2,283],[3,1],[3,10],[3,16],[3,23],[3,30],[3,38],[3,46],[3,53],[3,62],[3,71],[3,78],[3,84],[3,92],[3,101],[3,109],[3,116],[3,122],[3,133],[3,141],[3,149],[3,154],[3,158],[3,166],[3,174],[3,181],[3,187],[3,195],[4,1],[4,7],[4,12],[4,15],[4,20],[4,24],[4,27],[4,34],[4,38],[4,45],[4,52],[4,60],[4,66],[4,75],[4,80],[4,87],[4,92],[4,95],[4,102],[4,106],[4,114],[4,122],[4,128],[4,135],[4,141],[4,148],[4,155],[4,163],[4,171],[4,176],[5,3],[5,6],[5,10],[5,14],[5,18],[5,24],[5,32],[5,37],[5,42],[5,46],[5,51],[5,58],[5,65],[5,71],[5,77],[5,83],[5,90],[5,96],[5,104],[5,109],[5,114],[6,1],[6,9],[6,19],[6,28],[6,36],[6,45],[6,53],[6,60],[6,69],[6,74],[6,82],[6,91],[6,95],[6,102],[6,111],[6,119],[6,125],[6,132],[6,138],[6,143],[6,147],[6,152],[6,158],[7,1],[7,12],[7,23],[7,31],[7,38],[7,44],[7,52],[7,58],[7,68],[7,74],[7,82],[7,88],[7,96],[7,105],[7,121],[7,131],[7,138],[7,144],[7,150],[7,156],[7,160],[7,164],[7,171],[7,179],[7,188],[7,196],[8,1],[8,9],[8,17],[8,26],[8,34],[8,41],[8,46],[8,53],[8,62],[8,70],[9,1],[9,7],[9,14],[9,21],[9,27],[9,32],[9,37],[9,41],[9,48],[9,55],[9,62],[9,69],[9,73],[9,80],[9,87],[9,94],[9,100],[9,107],[9,112],[9,118],[9,123],[10,1],[10,7],[10,15],[10,21],[10,26],[10,34],[10,43],[10,54],[10,62],[10,71],[10,79],[10,89],[10,98],[10,107],[11,6],[11,13],[11,20],[11,29],[11,38],[11,46],[11,54],[11,63],[11,72],[11,82],[11,89],[11,98],[11,109],[11,118],[12,5],[12,15],[12,23],[12,31],[12,38],[12,44],[12,53],[12,64],[12,70],[12,79],[12,87],[12,96],[12,104],[13,1],[13,6],[13,14],[13,19],[13,29],[13,35],[13,43],[14,6],[14,11],[14,19],[14,25],[14,34],[14,43],[15,1],[15,16],[15,32],[15,52],[15,71],[15,91],[16,7],[16,15],[16,27],[16,35],[16,43],[16,55],[16,65],[16,73],[16,80],[16,88],[16,94],[16,103],[16,111],[16,119],[17,1],[17,8],[17,18],[17,28],[17,39],[17,50],[17,59],[17,67],[17,76],[17,87],[17,97],[17,105],[18,5],[18,16],[18,21],[18,28],[18,35],[18,46],[18,54],[18,62],[18,75],[18,84],[18,98],[19,1],[19,12],[19,26],[19,39],[19,52],[19,65],[19,77],[19,96],[20,13],[20,38],[20,52],[20,65],[20,77],[20,88],[20,99],[20,114],[20,126],[21,1],[21,11],[21,25],[21,36],[21,45],[21,58],[21,73],[21,82],[21,91],[21,102],[22,1],[22,6],[22,16],[22,24],[22,31],[22,39],[22,47],[22,56],[22,65],[22,73],[23,1],[23,18],[23,28],[23,43],[23,60],[23,75],[23,90],[23,105],[24,1],[24,11],[24,21],[24,28],[24,32],[24,37],[24,44],[24,54],[24,59],[24,62],[25,3],[25,12],[25,21],[25,33],[25,44],[25,56],[25,68],[26,1],[26,20],[26,40],[26,61],[26,84],[26,112],[26,137],[26,160],[26,184],[26,207],[27,1],[27,14],[27,23],[27,36],[27,45],[27,56],[27,64],[27,77],[27,89],[28,6],[28,14],[28,22],[28,29],[28,36],[28,44],[28,51],[28,60],[28,71],[28,78],[28,85],[29,7],[29,15],[29,24],[29,31],[29,39],[29,46],[29,53],[29,64],[30,6],[30,16],[30,25],[30,33],[30,42],[30,51],[31,1],[31,12],[31,20],[31,29],[32,1],[32,12],[32,21],[33,1],[33,7],[33,16],[33,23],[33,31],[33,36],[33,44],[33,51],[33,55],[33,63],[34,1],[34,8],[34,15],[34,23],[34,32],[34,40],[34,49],[35,4],[35,12],[35,19],[35,31],[35,39],[35,45],[36,13],[36,28],[36,41],[36,55],[36,71],[37,1],[37,25],[37,52],[37,77],[37,103],[37,127],[37,154],[38,1],[38,17],[38,27],[38,43],[38,62],[38,84],[39,6],[39,11],[39,22],[39,32],[39,41],[39,48],[39,57],[39,68],[39,75],[40,8],[40,17],[40,26],[40,34],[40,41],[40,50],[40,59],[40,67],[40,78],[41,1],[41,12],[41,21],[41,30],[41,39],[41,47],[42,1],[42,11],[42,16],[42,23],[42,32],[42,45],[42,52],[43,11],[43,23],[43,34],[43,48],[43,61],[43,74],[44,1],[44,19],[44,40],[45,1],[45,14],[45,23],[45,33],[46,6],[46,15],[46,21],[46,29],[47,1],[47,12],[47,20],[47,30],[48,1],[48,10],[48,16],[48,24],[48,29],[49,5],[49,12],[50,1],[50,16],[50,36],[51,7],[51,31],[51,52],[52,15],[52,32],[53,1],[53,27],[53,45],[54,7],[54,28],[54,50],[55,17],[55,41],[55,68],[56,17],[56,51],[56,77],[57,4],[57,12],[57,19],[57,25],[58,1],[58,7],[58,12],[58,22],[59,4],[59,10],[59,17],[60,1],[60,6],[60,12],[61,6],[62,1],[62,9],[63,5],[64,1],[64,10],[65,1],[65,6],[66,1],[66,8],[67,1],[67,13],[67,27],[68,16],[68,43],[69,9],[69,35],[70,11],[70,40],[71,11],[72,1],[72,14],[73,1],[73,20],[74,18],[74,48],[75,20],[76,6],[76,26],[77,20],[78,1],[78,31],[79,16],[80,1],[81,1],[82,1],[83,7],[83,35],[85,1],[86,1],[87,16],[89,1],[89,24],[91,1],[92,15],[95,1],[97,1],[98,8],[100,10],[103,1],[106,1],[109,1],[112,1]];
function qrPage(c,v){
  return qrStarts.findLastIndex(([s,a])=>s<c||s===c&&a<=v)+1;
}
function qViewBar(){
  const pg=qrPage(Q.c,Q.v);
  $("#library").classList.toggle("paperMode",Q.paper);
  $("#qrModes").innerHTML='<div class="qrSwitch">'+
    [t("Verses","Versets","الآيات"),t("Full page","Page entière","صفحة كاملة")].map((name,i)=>
      '<button aria-pressed="'+(!!i===Q.paper)+'" onclick="qSwitchView('+!!i+')">'+name+'</button>').join("")+
    '</div>'+(Q.paper?'<div class="qrFlip" dir="ltr"><button '+(pg>=604?'disabled':'')+' onclick="openQ(...qrStarts['+pg+'])" aria-label="'+t("Next page","Page suivante","الصفحة التالية")+'">←</button>'+
    '<select aria-label="'+t("Page","Page","الصفحة")+'" onchange="openQ(...qrStarts[this.selectedIndex])">'+qrStarts.map((_,i)=>'<option '+(i+1===pg?'selected':'')+'>'+ (i+1)+' / 604</option>').join("")+'</select>'+
    '<button '+(pg===1?'disabled':'')+' onclick="openQ(...qrStarts['+(pg-2)+'])" aria-label="'+t("Previous page","Page précédente","الصفحة السابقة")+'">→</button></div>':"");
  studyBar();
}
function qSwitchView(paper){
  if(Q.paper===paper)return;
  let c=Q.c,v=Q.v;
  const sc=$("#qscroll").getBoundingClientRect(), nodes=[...document.querySelectorAll(Q.paper?".qrAyah":"#qverses article")];
  const visible=nodes.filter(n=>{const b=n.getBoundingClientRect();return b.bottom>sc.top+8&&b.top<sc.bottom});
  const current=Q.paper?$("#qa-"+c+"-"+v):$("#verse"+v);
  if(visible.length&&!visible.includes(current)){
    if(Q.paper)[c,v]=visible[0].dataset.ref.split(":").map(Number);
    else v=+visible[0].id.slice(5);
  }
  store("qrPageView",Q.paper=paper);openQ(c,v);
}
function qPaperText(){
  const pg=qrPage(Q.c,Q.v),[c,v]=qrStarts[pg-1], [end,stop]=qrStarts[pg]||[115,1];
  Q.paperNumber=pg;
  let html='<div class="qrSheet arab" lang="ar" dir="rtl">';
  for(let s=c;s<=Math.min(end,114);s++){
    const last=s===end?stop-1:qCount(s);
    if(!last)break;
    html+='<h3>'+QBooks[s-1].name+'</h3><div>';
    for(let n=s===c?v:1;n<=last;n++){
      const number=String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
      html+='<span role="button" tabindex="0" class="qrAyah" id="qa-'+s+'-'+n+'" data-ref="'+s+':'+n+'" onclick="qChooseAyah('+s+','+n+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click()}">'+qEsc(QTexts.ar[s-1].verses[n-1].text)+' <b>﴿'+number+'﴾</b></span> ';
    }
    html+='</div>';
  }
  $("#qverses").innerHTML=html+'</div><div class="qcredit">Tanzil · '+t("Page","Page","صفحة")+' '+pg+' / 604</div>';
  qViewBar();syncQ();qPaperReveal(true);
}
function qChooseAyah(c,v){
  if(c!==Q.c){openQ(c,v);return;}
  Q.v=v;store("qrLast",[c,v]);history.replaceState(null,"","#quran/"+c+"/"+v);
  syncQ();qPaperReveal(false);
  $("#qa-"+c+"-"+v)?.classList.add("picked");
}
function qPaperReveal(force){
  if(qrPage(Q.c,Q.v)!==Q.paperNumber)return qPaperText();
  const sc=$("#qscroll"),el=$("#qa-"+Q.c+"-"+Q.v);
  if(!el)return;
  $("#qverses .picked")?.classList.remove("picked");
  if(Q.track?.c===Q.c&&Q.track.v===Q.v&&!Q.track.done)el.classList.add("picked");
  const top=el.getBoundingClientRect().top-sc.getBoundingClientRect().top;
  if(force&&el===$(".qrAyah"))sc.scrollTop=0;
  else if(force||top<0||top>sc.clientHeight-45)sc.scrollTop+=top-12;
}
const qrStyle=document.createElement("style");
qrStyle.textContent=`
#qrModes,.qrSwitch,.qrFlip{display:flex;align-items:center;gap:4px}
#qrModes{justify-content:space-between;flex-wrap:wrap;padding:6px 3.6%;border-bottom:1px solid var(--line)}
.qrSwitch{background:var(--card);padding:3px;border-radius:12px}
#qrModes button,.qrFlip select{font:inherit;font-size:14px;color:var(--dim);padding:8px 14px;border-radius:9px;white-space:nowrap}
#qrModes button[aria-pressed=true]{background:var(--mint);color:#06201c;font-weight:700}
#qrModes .qrFlip button{font-size:21px;padding:4px 9px;color:var(--mint)}
#qrModes button:disabled{opacity:.3}
.qrFlip select{background:var(--card);border:0;padding:7px;color:inherit}
.paperMode .qbanner>*:not(#qstart),.paperMode #qtools .qselect:not(.jump){display:none}
#library.paperMode .qbanner{min-height:0;height:auto;background:none;padding:0;margin:0 0 12px}
#library.paperMode #qstart{margin:0}
.paperMode .qinner{max-width:840px;padding-top:12px}
.qrSheet{padding:clamp(14px,4vw,40px);background:#fffaf0;color:#16293a;border:4px double #ba9450;border-radius:15px;font-size:clamp(25px,3.2vw,35px);line-height:2.05;text-align:justify;text-align-last:center}
.qrSheet h3{text-align:center;font:inherit;color:#12635d;background:#ecebd9;border-block:1px solid #cfa863;margin:10px 0}
.qrAyah{cursor:pointer;border-radius:6px}
.qrAyah.picked,.qrAyah:focus-visible{background:#ccece1}
.qrAyah b{font-weight:400;color:#12635d;font-size:.78em;white-space:nowrap}
@media(max-width:540px){#qrModes{padding:5px}#qrModes button,.qrFlip select{font-size:12px;padding:8px}#qrModes .qrFlip button{padding:4px}.paperMode .qinner{width:96%}}
`;
document.head.append(qrStyle);


// Study tools
const studyRoot="https://raw.githubusercontent.com/qazasaz/quranwbw/2bd267409c2a1bd6e1efc68c6215e82471f5ae6a/surahs/data/",studyLabels={"Khatmah":["Khatmah","Khatma","ختمة","Jatma","Khatma","Khatma"],"Days":["Days","Jours","أيام","Días","Tage","Giorni"],"Day":["Day","Jour","اليوم","Día","Tag","Giorno"],"Pages":["Pages","Pages","الصفحات","Páginas","Seiten","Pagine"],"Start":["Start","Commencer","ابدأ","Empezar","Starten","Inizia"],"Read":["Read","Lire","اقرأ","Leer","Lesen","Leggi"],"Mark complete":["Mark complete","Valider","تمت القراءة","Marcar como leído","Abschließen","Completa"],"Undo":["Undo","Annuler","تراجع","Deshacer","Rückgängig","Annulla"],"Restart":["Restart","Recommencer","إعادة البدء","Reiniciar","Neu starten","Ricomincia"],"Reset progress?":["Reset progress?","Réinitialiser la progression ?","حذف التقدم؟","¿Borrar el progreso?","Fortschritt zurücksetzen?","Azzerare i progressi?"],"Completed":["Completed","Terminé","مكتمل","Completado","Abgeschlossen","Completato"],"Word by word":["Word by word","Mot à mot","كلمة بكلمة","Palabra por palabra","Wort für Wort","Parola per parola"],"Memorize":["Memorize","Mémoriser","حفظ","Memorizar","Auswendig lernen","Memorizza"],"Reveal":["Reveal","Afficher","إظهار","Mostrar","Anzeigen","Mostra"],"Hide":["Hide","Masquer","إخفاء","Ocultar","Ausblenden","Nascondi"],"Ramadan":["Ramadan","Ramadan","رمضان","Ramadán","Ramadan","Ramadan"],"Suhoor ends":["Suhoor ends","Fin du souhour","نهاية السحور","Fin del suhur","Suhur endet","Fine suhur"],"Iftar":["Iftar","Iftar","الإفطار","Iftar","Iftar","Iftar"],"Preview":["Preview","Aperçu","معاينة","Vista previa","Vorschau","Anteprima"],"Nearby mosques":["Nearby mosques","Mosquées proches","المساجد القريبة","Mezquitas cercanas","Moscheen in der Nähe","Moschee vicine"],"Search 5 km":["Search 5 km","Rechercher à 5 km","بحث ضمن ٥ كم","Buscar en 5 km","Im Umkreis von 5 km suchen","Cerca entro 5 km"],"Search shares the approximate prayer location with Overpass. Distances are straight-line estimates.":["Search shares the approximate prayer location with Overpass. Distances are straight-line estimates.","La recherche transmet la position approximative à Overpass. Distances à vol d’oiseau.","يشارك البحث الموقع التقريبي مع Overpass. المسافات بخط مستقيم.","Se enviará la ubicación aproximada a Overpass. Distancias en línea recta.","Ungefährer Gebetsort wird an Overpass gesendet. Entfernungen in Luftlinie.","La ricerca invia la posizione approssimativa a Overpass. Distanze in linea d’aria."],"Mosque":["Mosque","Mosquée","مسجد","Mezquita","Moschee","Moschea"],"No mapped mosques found":["No mapped mosques found","Aucune mosquée cartographiée","لم نجد مساجد على الخريطة","Sin mezquitas registradas","Keine erfassten Moscheen","Nessuna moschea trovata"],"Loading…":["Loading…","Chargement…","جار التحميل…","Cargando…","Laden…","Caricamento…"],"Unavailable · Try again":["Unavailable · Try again","Indisponible · Réessayer","غير متاح · حاول مجدداً","No disponible · Reintentar","Nicht verfügbar · Erneut versuchen","Non disponibile · Riprova"],"Choose your city":["Choose your city","Choisissez votre ville","اختر مدينتك","Elige tu ciudad","Stadt auswählen","Scegli la città"],"Normal":["Normal","Normal","عادي","Normal","Normal","Normale"],"Today":["Today","Aujourd’hui","اليوم","Hoy","Heute","Oggi"],"Next":["Next","Suivant","التالي","Siguiente","Weiter","Avanti"],"Close":["Close","Fermer","إغلاق","Cerrar","Schließen","Chiudi"],"Select a verse":["Select a verse","Choisir un verset","اختر آية","Elegir aleya","Vers wählen","Scegli un versetto"],"Upcoming":["Upcoming","À venir","القادم","Próximo","Bevorstehend","In arrivo"],"Choose a word":["Choose a word","Choisir un mot","اختر كلمة","Elige una palabra","Wort wählen","Scegli una parola"]};
const studyName=k=>studyLabels[k]?.[["en","fr","ar","es","de","it"].indexOf(lang)]||k;
let studyMode="",studyWords=new Map();
function studyButton(label,action,active=false){
 return '<button type="button" class="studyBtn" aria-pressed="'+active+'" onclick="'+action+'">'+studyName(label)+'</button>';
}
function studyDialog(title,html){
 document.querySelector("#studyDialog")?.remove();
 const d=document.createElement("dialog");d.id="studyDialog";
 d.innerHTML='<header><strong>'+studyName(title)+'</strong><button aria-label="'+studyName("Close")+'" onclick="this.closest(\'dialog\').close()">✕</button></header><section>'+html+'</section>';
 document.body.append(d);d.onclose=()=>d.remove();d.showModal();return d;
}
function studyDay(){const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function studyRange(i,n){return [1+Math.floor(i*604/n),Math.floor((i+1)*604/n)]}
function studyPlan(n){
 if(n)store("khatmah",{n,start:studyDay(),done:0});
 const p=read("khatmah",null),s=studyName;
 if(!p)return studyDialog("Khatmah",'<p>604 '+s("Pages")+'</p>'+[7,15,30,60].map(i=>studyButton(i+" "+s("Days"),"studyPlan("+i+")")).join(""));
 let today=Math.max(0,studyDay()-p.start);
 let html='<p>'+p.done+' / '+p.n+' '+s("Days")+' · '+Math.floor(p.done*604/p.n)+' / 604 '+s("Pages")+'</p><progress max="'+p.n+'" value="'+p.done+'"></progress>';
 if(p.done===p.n)html+='<h3>✓ '+s("Completed")+'</h3>';
 for(let i=0;i<p.n;i++){
 const [a,b]=studyRange(i,p.n);
 html+='<div class="studyLine"><div><b>'+(i<p.done?"✓ ":"")+s("Day")+" "+(i+1)+(i===today?" · "+s("Today"):"")+'</b><small>'+new Date((p.start+i)*86400000).toLocaleDateString(lang,{month:"short",day:"numeric",timeZone:"UTC"})+' · '+s("Pages")+' '+a+'–'+b+'</small></div>'+
 studyButton("Read","studyRead("+a+")")+(i===p.done?studyButton("Mark complete","studyDone(1)",true):i===p.done-1?studyButton("Undo","studyDone(-1)"):"")+'</div>';
 }
 const d=studyDialog("Khatmah",html+studyButton("Restart","studyReset()"));
 if(p.done>2&&p.done<p.n)d.querySelectorAll(".studyLine")[p.done].scrollIntoView({block:"center"});
}
function studyReset(){if(confirm(studyName("Reset progress?"))){localStorage.removeItem("khatmah");studyPlan()}}
function studyDone(delta){const p=read("khatmah",null);p.done=Math.min(p.n,Math.max(0,p.done+delta));store("khatmah",p);studyPlan()}
function studyRead(a){$("#studyDialog").close();studyMode="";store("qrPageView",Q.paper=true);openQ(...qrStarts[a-1])}
function studyBar(){
 $("#qrModes").insertAdjacentHTML("beforeend",'<div class="studyBar">'+studyButton("Khatmah","studyPlan()")+
 ["Word by word","Memorize"].map((k,i)=>studyButton(k,"studySet("+(i+1)+")",studyMode===i+1&&!Q.paper)).join("")+"</div>");
}
function studySet(mode){
 studyMode=studyMode===mode&&!Q.paper?"":mode;
 if(Q.paper)qSwitchView(false);else {qViewBar();qText()}
}
function studyVerse(c,v,text,translation){
 if(studyMode===2)return '<button class="studyBtn" aria-expanded="false" onclick="studyReveal(this)">'+studyName("Reveal")+' · '+c+':'+v+'</button><div hidden><div class="arab" lang="ar" dir="rtl">'+text+'</div>'+(translation?'<p dir="auto">'+qEsc(translation.translation)+'</p>':'')+'</div>';
 return '<div class="arab" lang="ar" dir="rtl">'+text+'</div>'+(studyMode===1?'<div class="wbw">'+studyButton("Word by word","studyLoad(this,"+c+','+v+")")+'</div>':'');
}
function studyReveal(b){const el=b.nextElementSibling;el.hidden=!el.hidden;b.setAttribute("aria-expanded",!el.hidden);b.textContent=studyName(el.hidden?"Reveal":"Hide")}
async function studyFetch(url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),22000);
 try{let r=await fetch(url,{signal:controller.signal,credentials:"omit"});if(!r.ok)throw Error();return await r.json()}finally{clearTimeout(timer)}
}
async function studyLoad(btn,c,v){
 const box=btn.parentElement;btn.disabled=true;btn.textContent=studyName("Loading…");
 try{
 if(!studyWords.has(c))studyWords.set(c,studyFetch(studyRoot+c+".json"));
 const words=(await studyWords.get(c))[v].w;
 box.innerHTML='<div dir="rtl"></div><p dir="ltr"></p><small>QuranWBW · English</small>';
 const out=box.querySelector("p");out.textContent=studyName("Choose a word");
 words.forEach(w=>{const b=document.createElement("button");b.className="studyBtn";b.lang="ar";b.textContent=w.c;
 b.onclick=()=>{for(let a of box.querySelectorAll("button"))a.setAttribute("aria-pressed",a===b);out.textContent=w.d+" · "+w.e};box.firstChild.append(b)})
 }catch(e){studyWords.delete(c);btn.disabled=false;btn.textContent=studyName("Unavailable · Try again")}
}
function studyPrayer(){
 const on=read("ramadanMode",false);
 $("#prayer .phero").insertAdjacentHTML("afterend",'<div class="studyBar">'+studyButton("Ramadan","studyRamadan()",on)+studyButton("Nearby mosques","studyMosques()")+studyButton("Khatmah","studyPlan()")+'</div><div id="fastTimes"></div>');
}
function studyRamadan(){store("ramadanMode",!read("ramadanMode",false));renderPrayer()}
function studyFast(today,now){
 const box=$("#fastTimes");if(!box||!read("ramadanMode",false))return;
 if(P.settings.example){box.textContent=studyName("Choose your city");return}
 const times=pCalc(today),a=times[0],b=times[4],isFajr=now<a||now>=b;
 let end=now<a?a:now<b?b:pCalc(today+DAY)[0],h=hijri(today);
 let sec=Math.ceil((end-now)/1000);
 let clock=[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(x=>String(x).padStart(2,"0")).join(":");
 box.innerHTML='<div class="studyLine"><div><b>'+studyName("Ramadan")+' · '+(h[1]===9?studyName("Day")+" "+h[2]:studyName("Preview"))+'</b><small>'+studyName("Suhoor ends")+' · '+pTime(a)+' &nbsp; '+studyName("Iftar")+' · '+pTime(b)+'</small></div><b>'+studyName(isFajr?"Suhoor ends":"Iftar")+' · '+([a,b,end].every(Number.isFinite)?clock:"—")+'</b></div>'
}
const mosqueCache=new Map();
function studyMosques(){
 if(P.settings.example)return pChoose();
 const [, ,lat,lon]=P.settings.place;
 const a=+Number(lat).toFixed(2),b=+Number(lon).toFixed(2);
 const d=studyDialog("Nearby mosques",'<b>'+qEsc(pLocation())+'</b><p>'+studyName("Search shares the approximate prayer location with Overpass. Distances are straight-line estimates.")+'</p>'+studyButton("Search 5 km","studySearch(this,"+a+','+b+")")+'<small>© OpenStreetMap contributors · ODbL</small><div id="nearResults"></div>');
}
function studyPoints(data,a,b){
 if(data.remark)throw Error(data.remark);
 const rad=Math.PI/180;
 return data.elements.map(o=>{
 const {lat,lon}=o.center||o,t=o.tags||{},y=(lat-a)*111.195,x=(lon-b)*111.195*Math.cos(a*rad);
 return {lat,lon,x,y,d:Math.hypot(x,y),name:t["name:"+lang]||t.name||t["name:en"]||studyName("Mosque"),addr:[t["addr:housenumber"],t["addr:street"]].filter(Boolean).join(" ")};
 }).filter(o=>o.d<=5).sort((u,v)=>u.d-v.d).slice(0,25)
}
async function studySearch(button,a,b){
 const list=$("#nearResults");button.disabled=true;list.textContent=studyName("Loading…");
 const key=a+","+b,query='[out:json][timeout:15];nwr(around:5000,'+key+')["amenity"="place_of_worship"]["religion"="muslim"];out center 150;';
 try{
 let data=mosqueCache.get(key)||await studyFetch("https://overpass-api.de/api/interpreter?data="+encodeURIComponent(query));
 let points=studyPoints(data,a,b);mosqueCache.set(key,data);
 if(!points.length){list.textContent=studyName("No mapped mosques found");return}
 list.innerHTML='<div class="nearChart" dir="ltr"><b>N</b><strong>+</strong></div><div class="nearList"></div>';
 const chart=list.firstChild;
 points.forEach(({name,addr,x,y,d,lat,lon},i)=>{
 const pin=document.createElement("button"),row=document.createElement("button");
 pin.textContent=i+1;pin.title=name;pin.style.left=50+9*x+"%";pin.style.top=50-9*y+"%";
 row.innerHTML='<b dir="auto">'+(i+1)+'. '+qEsc(name)+'</b><small>'+qEsc(addr)+' · '+d.toFixed(2)+' km · '+Math.round((Math.atan2(x,y)*180/Math.PI+360)%360)+'°</small><small dir="ltr">'+lat.toFixed(5)+', '+lon.toFixed(5)+'</small>';
 const select=()=>{for(let el of list.querySelectorAll("button"))el.classList.toggle("selected",el===row||el===pin)};
 pin.onclick=()=>{select();row.scrollIntoView({block:"nearest"})};row.onclick=()=>{select();chart.scrollIntoView({block:"nearest"})};
 chart.append(pin);list.lastChild.append(row)
 })
 }catch(e){list.textContent=studyName("Unavailable · Try again")}finally{button.disabled=false}
}
const studyStyle=document.createElement("style");
studyStyle.textContent=`
.studyBar,.studyLine{display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:6px 0}
.studyLine{padding:13px 0;border-bottom:1px solid var(--line)}
.studyLine>div{flex:1;min-width:140px}
.studyBtn,#qrModes .studyBtn,#studyDialog button{background:var(--card);color:inherit;border:1px solid var(--line);border-radius:12px;padding:9px 12px;cursor:pointer;font:inherit;font-size:14px}
.studyBtn[aria-pressed=true],#qrModes .studyBtn[aria-pressed=true],#studyDialog button[aria-pressed=true],#studyDialog .selected{background:var(--mint);color:#07221e;z-index:2}
#studyDialog{width:min(510px,94vw);max-height:85dvh;margin:auto;background:var(--panel);color:inherit;border:1px solid var(--line);padding:0;border-radius:20px}
#studyDialog::backdrop{background:#020911ab}
#studyDialog header{position:sticky;top:0;background:var(--panel);display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid var(--line);z-index:3}
#studyDialog section{padding:18px;line-height:1.6}
#studyDialog progress{width:100%;accent-color:var(--mint)}
#studyDialog small,#fastTimes small,.wbw small{display:block;opacity:.8}
#studyDialog button,.wbw button{margin:2px}
.wbw .studyBtn[lang=ar]{font-size:24px;line-height:1.7}
.wbw p{color:var(--mint)}
#studyDialog .nearChart{position:relative;margin:18px auto;width:min(100%,330px);aspect-ratio:1;background:radial-gradient(circle,transparent 34%,var(--line) 35%,transparent 36%);border:1px solid var(--line);border-radius:50%;text-align:center}
#studyDialog .nearChart button,.nearChart strong{position:absolute;transform:translate(-50%,-50%);margin:0;padding:0;width:26px;height:26px;left:50%;top:50%;border-radius:50%}
.nearChart strong{color:var(--mint)}
#studyDialog .nearList button{width:100%;text-align:start}
`;
document.head.append(studyStyle);
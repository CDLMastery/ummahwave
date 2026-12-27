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
    '<section id="qside"></section><div class="reader"><div id="qtools"></div><div id="qscroll"><div class="qinner"><div class="qbanner"><div class="arab" lang="ar">' +
    b.name +
    "</div><h2>" +
    b.id +
    ". " +
    b.transliteration +
    "</h2><div>" +
    qLabel(Q.c) +
    '</div><div id="qstart"></div></div><div id="qverses"></div></div></div></div>';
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
    await Promise.all([qLoad("ar"), qLoad(Q.tr)]);
  } catch {
    el.innerHTML = btn("refresh-cw", "Retry", "qText()", "btn", "Retry");
    return;
  }
  if (rev !== Q.revision || !Q.open) return;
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
          '</div><div class="vtext"><div class="arab" lang="ar" dir="rtl">' +
          text +
          "</div>" +
          (m
            ? '<p dir="' +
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

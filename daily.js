Object.assign(icons, {
  sparkles:
    '\n  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />\n  <path d="M20 2v4" />\n  <path d="M22 4h-4" />\n  <circle cx="4" cy="20" r="2" />\n',
  "rotate-ccw":
    '\n  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n',
  "undo-2":
    '\n  <path d="M9 14 4 9l5-5" />\n  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />\n',
  "hand-heart":
    '\n  <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />\n  <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />\n  <path d="m2 15 6 6" />\n  <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />\n',
  "circle-dot":
    '\n  <circle cx="12" cy="12" r="1" />\n  <circle cx="12" cy="12" r="10" />\n',
  "flower-2":
    '\n  <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />\n  <circle cx="12" cy="8" r="2" />\n  <path d="M12 10v12" />\n  <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5" />\n  <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5" />\n',
  "list-checks":
    '\n  <path d="M13 5h8" />\n  <path d="M13 12h8" />\n  <path d="M13 19h8" />\n  <path d="m3 17 2 2 4-4" />\n  <path d="m3 7 2 2 4-4" />\n',
  plus: '\n  <path d="M5 12h14" />\n  <path d="M12 5v14" />\n',
  "check-check":
    '\n  <path d="M18 6 7 17l-5-5" />\n  <path d="m22 10-7.5 7.5L13 16" />\n',
});
const D = {
  open: false,
  tab: 0,
  period: null,
  category: 0,
  search: "",
  rev: 0,
};
const dailyName = () => t("Daily", "Quotidien", "يومي");
const dailyTabs = () => [
  t("Daily dhikr", "Dhikr du jour", "الأذكار"),
  t("Dua library", "Invocations", "الأدعية"),
  t("Tasbih", "Tasbih", "التسبيح"),
];
const dailyVerses =
  "2:152 94:6 13:28 3:8 55:60 2:186 23:118 20:46 39:53 2:153 57:4 93:5 16:97 2:201 3:139 53:39 17:24 42:19 2:45 14:7 65:3 40:60 25:74 2:172 3:173 29:69 7:56 94:5 33:41 28:24 64:11 3:134 16:90 59:22 18:10 2:110 27:19 35:34 11:90 73:8 14:40 3:200 6:162 23:109 31:18 8:46 17:53 2:177 21:107 39:10 9:51 67:2 57:20 14:41 3:92 41:34 24:22 7:199 6:54 89:28".split(
    " ",
  );
const duaCats = () => [
  t("All", "Toutes", "الكل"),
  t("Family", "Famille", "الأسرة"),
  t("Guidance", "Orientation", "الهداية"),
  t("Forgiveness", "Pardon", "المغفرة"),
  t("Hardship", "Épreuves", "الشدة"),
  t("Protection", "Protection", "الحماية"),
  t("Gratitude", "Gratitude", "الشكر"),
];
const duas = [
  [
    1,
    17,
    24,
    "Mercy for parents",
    "Miséricorde pour ses parents",
    "الرحمة للوالدين",
  ],
  [
    1,
    25,
    74,
    "Peace in the family",
    "Sérénité en famille",
    "قرة العين في الأهل",
  ],
  [1, 14, 40, "Keeping up prayer", "Assiduité dans la prière", "إقامة الصلاة"],
  [1, 3, 38, "Righteous offspring", "Une bonne descendance", "الذرية الطيبة"],
  [1, 21, 89, "Longing for a child", "Désir d’enfant", "طلب الولد"],
  [2, 3, 8, "A steadfast heart", "Un cœur ferme", "ثبات القلب"],
  [2, 20, 114, "Growing in knowledge", "Accroître son savoir", "طلب العلم"],
  [
    2,
    26,
    83,
    "Wisdom and good company",
    "Sagesse et bonne compagnie",
    "الحكمة والصحبة الصالحة",
  ],
  [
    2,
    18,
    10,
    "Finding the right path",
    "Trouver la bonne voie",
    "الرشد والرحمة",
  ],
  [
    3,
    23,
    118,
    "Mercy and forgiveness",
    "Miséricorde et pardon",
    "المغفرة والرحمة",
  ],
  [3, 7, 23, "After a mistake", "Après une faute", "بعد الخطأ"],
  [
    3,
    14,
    41,
    "For parents and believers",
    "Pour les parents et les croyants",
    "للوالدين والمؤمنين",
  ],
  [
    3,
    59,
    10,
    "Forgiveness and a pure heart",
    "Pardon et pureté du cœur",
    "المغفرة وسلامة القلب",
  ],
  [4, 28, 24, "In times of need", "Dans le besoin", "عند الحاجة"],
  [4, 21, 87, "In distress", "Dans la détresse", "عند الكرب"],
  [
    4,
    2,
    250,
    "Patience under pressure",
    "Patience dans l’épreuve",
    "الصبر والثبات",
  ],
  [4, 20, 25, "Before speaking", "Avant de parler", "قبل الكلام", 28],
  [
    5,
    23,
    97,
    "Refuge from evil",
    "Protection contre le mal",
    "الاستعاذة من الشياطين",
    98,
  ],
  [
    5,
    3,
    16,
    "Protection from the Fire",
    "Protection contre le Feu",
    "الوقاية من النار",
  ],
  [
    5,
    2,
    201,
    "Good in both worlds",
    "Le bien dans les deux mondes",
    "خير الدنيا والآخرة",
  ],
  [
    6,
    27,
    19,
    "Gratitude for blessings",
    "Reconnaître les bienfaits",
    "شكر النعم",
  ],
  [
    6,
    46,
    15,
    "Gratitude and good deeds",
    "Gratitude et bonnes œuvres",
    "الشكر والعمل الصالح",
  ],
];
const tasPhrases = [
  ["سُبْحَانَ اللَّهِ", "SubhanAllah"],
  ["الْحَمْدُ لِلَّهِ", "Alhamdulillah"],
  ["اللَّهُ أَكْبَرُ", "Allahu Akbar"],
  ["أَسْتَغْفِرُ اللَّهَ", "Astaghfirullah"],
  ["لَا إِلَهَ إِلَّا اللَّهُ", "La ilaha illa Allah"],
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", "SubhanAllahi wa bihamdihi"],
];
function dailyDay() {
  const d = new Date();
  return P.settings.example
    ? Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12)
    : pToday();
}
function dailyInit() {
  qInit();
  D.day = dailyDay();
  D.verse = dailyVerses[Math.floor(D.day / DAY) % dailyVerses.length]
    .split(":")
    .map(Number);
  D.tr = read("dailyTranslation", lang === "ar" ? "ar" : lang);
  D.log = read("dailyDhikr", {});
  if (D.log.day !== D.day) D.log = { day: D.day, am: [], pm: [] };
  D.tas = read("tasbih", { which: 0, values: {}, target: 33 });
  D.saved = read("duaSaved", []);
  const hour = +new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    hourCycle: "h23",
    timeZone: P.settings.example ? undefined : P.settings.place[4],
  }).format(new Date());
  D.period = hour >= 15 || hour < 4 ? "pm" : "am";
}
function openDaily() {
  if (X.open) closeDiscover(false);
  if (L.open) closeLib(false);
  if (Q.open) closeQ(false);
  if (P.open) closePrayer(false);
  if (location.hash !== "#daily") history.pushState(null, "", "#daily");
  D.open = true;
  dailyInit();
  $("main").hidden = true;
  $("#daily").hidden = false;
  render();
  $("#daily").scrollTop = 0;
}
function closeDaily(clear) {
  D.open = false;
  $("#daily").hidden = true;
  $("main").hidden = false;
  if (clear)
    history.replaceState(null, "", location.pathname + location.search);
  document.title = "UmmahWave · Islamic Radio";
}
function dailyRollover() {
  if (D.open && D.day !== dailyDay()) {
    dailyInit();
    renderDaily();
  }
}
setInterval(dailyRollover, 15000);
document.addEventListener("visibilitychange", dailyRollover);
function dailySources() {
  let e = QEditions[D.tr];
  show(
    qSourcesTitle(),
    '<a class="accent" target="_blank" href="https://tanzil.net">Tanzil Project ↗</a><p>' +
      qEsc(QTexts.ar?.[0].notice || "Tanzil Quran Text") +
      "</p>" +
      (e
        ? '<a class="accent" target="_blank" href="' +
          e.source +
          '">QuranEnc.com ↗</a><p>' +
          qEsc(e.author) +
          " · " +
          e.version +
          "</p>"
        : "") +
      '<a class="accent" href="https://quran-json.risanb.com/" target="_blank">Quran JSON ↗</a><p>' +
      qVoice() +
      " · " +
      (QReciters[Q.rec].timings ? "MP3Quran" : "AlQuran Cloud") +
      "</p>" +
      ["muslim:2723b", "muslim:2692", "abudawud:5082", "abudawud:5088"]
        .map((x) => dhRef(x))
        .join(" · "),
  );
}
function dRef(c, v, end = v) {
  return (
    qName(c) + " <bdi>" + c + ":" + v + (end > v ? "–" + end : "") + "</bdi>"
  );
}
function dText(c, v, end = v) {
  const e = QEditions[D.tr];
  let text = "",
    translation = "",
    notes = "";
  for (let n = v; n <= end; n++) {
    text += qEsc(QTexts.ar[c - 1].verses[n - 1].text) + (n < end ? " ۝ " : "");
    if (e) {
      let a = QTexts[D.tr][c - 1].verses[n - 1];
      translation += qEsc(a.translation) + " ";
      if (a.footnotes) notes += qEsc(a.footnotes) + "\n";
    }
  }
  return (
    '<div class="arab" dir="rtl" lang="ar">' +
    text +
    "</div>" +
    (e
      ? '<p class="dtranslation" dir="' +
        e.direction +
        '" lang="' +
        D.tr +
        '">' +
        translation +
        "</p>"
      : "") +
    (notes
      ? "<details><summary>" +
        t("Notes", "Notes", "ملاحظات") +
        '</summary><p dir="' +
        e.direction +
        '">' +
        notes +
        "</p></details>"
      : "")
  );
}
function dAudio(c, v, end = v) {
  return (
    '<button class="btn dplay solid" data-clip="' +
    [c, v, end].join("-") +
    '" onclick="dListen(' +
    [c, v, end].join(",") +
    ')"></button>'
  );
}
function dListen(c, v, end) {
  const a = Q.track;
  if (a && a.c === c && a.start === v && a.end === end && a.rec === Q.rec)
    return qToggle();
  qBegin(c, v, end, 1);
}
function dailySync() {
  const a = Q.track;
  for (let el of document.querySelectorAll(".dplay")) {
    let match =
      a &&
      [a.c, a.start, a.end].join("-") === el.dataset.clip &&
      a.rec === Q.rec;
    let active = match && (busy || !audio.paused);
    el.innerHTML =
      ico(active ? "pause" : "play") +
      (active ? t("Pause", "Pause", "إيقاف") : t("Listen", "Écouter", "استمع"));
  }
}
function dBookmark() {
  const key = D.verse.join(":");
  Q.marks = Q.marks.includes(key)
    ? Q.marks.filter((x) => x !== key)
    : [key, ...Q.marks];
  store("qrMarks", Q.marks);
  $("#dmark").classList.toggle("liked", Q.marks.includes(key));
}
async function renderDaily() {
  const rev = ++D.rev;
  document.title = dailyName() + " · UmmahWave";
  let [c, v] = D.verse;
  const e = QEditions[D.tr];
  const tabs = dailyTabs();
  $("#daily").innerHTML =
    '<div class="dwrap"><div class="dtop flex space"><div><h1>' +
    dailyName() +
    "</h1><small>" +
    pDate(D.day, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }) +
    " · " +
    hLabel(D.day) +
    '</small></div><label class="btn qselect">' +
    ico("languages") +
    '<select aria-label="Translation" onchange="D.tr=this.value;store(\'dailyTranslation\',D.tr);renderDaily()">' +
    Object.entries(qLanguages)
      .map(
        ([k, n]) =>
          '<option value="' +
          k +
          '" ' +
          (D.tr === k ? "selected" : "") +
          ">" +
          n +
          "</option>",
      )
      .join("") +
    '</select></label></div><div id="dhero">…</div><div class="dgrid"><section class="dmain"><div class="dtabs">' +
    tabs
      .map((x, i) =>
        btn(
          ["sunrise", "book-open", "circle-dot"][i],
          x,
          "dTab(" + i + ")",
          "",
          x,
        ),
      )
      .join("") +
    '</div><div id="dcontent"></div></section><section id="tas"></section></div><div class="dcredit flex space"><span><a href="https://tanzil.net" target="_blank">Tanzil</a>' +
    (e
      ? ' · <a href="' +
        e.source +
        '" target="_blank">QuranEnc · ' +
        qEsc(e.author.split(" - ").pop()) +
        " v" +
        e.version +
        "</a>"
      : "") +
    "</span>" +
    btn("", qSourcesTitle(), "dailySources()", "", qSourcesTitle()) +
    "</div></div>";
  renderTas();
  try {
    await Promise.all([qLoad("ar"), qLoad(D.tr)]);
  } catch {
    if (D.open && D.rev === rev)
      $("#dhero").innerHTML = btn(
        "refresh-cw",
        "Retry",
        "renderDaily()",
        "btn",
        t("Retry", "Réessayer", "إعادة المحاولة"),
      );
    return;
  }
  if (!D.open || D.rev !== rev) return;
  $("#dhero").innerHTML =
    '<div class="flex space"><strong class="dlabel">' +
    ico("sparkles") +
    t("Verse of the day", "Verset du jour", "آية اليوم") +
    '</strong><button id="dmark" class="' +
    (Q.marks.includes(c + ":" + v) ? "liked" : "") +
    '" title="' +
    qTabs()[2] +
    '" onclick="dBookmark()">' +
    ico("bookmark") +
    "</button></div>" +
    dText(c, v) +
    '<div class="dactions flex space"><button onclick="openQ(' +
    c +
    "," +
    v +
    ')">' +
    dRef(c, v) +
    ico("arrow-up-right") +
    '</button><div class="flex"><small>' +
    qVoice() +
    "</small>" +
    dAudio(c, v) +
    "</div></div>";
  dTab(D.tab);
  dailySync();
}
function dTab(tab) {
  D.tab = tab;
  document
    .querySelectorAll(".dtabs button")
    .forEach((b, i) => b.classList.toggle("selected", i === tab));
  if (tab !== 2) $(".dgrid").append($("#tas"));
  if (tab === 0) renderDhikr();
  if (tab === 1) renderDuas();
  if (tab === 2) {
    $("#dcontent").replaceChildren($("#tas"));
    renderTas();
  }
}
function dhRef(id) {
  let [book, num] = id.split(":");
  return (
    '<a class="dsource" href="https://sunnah.com/' +
    id +
    '" target="_blank" rel="noopener">' +
    (book === "muslim"
      ? t("Sahih Muslim", "Sahih Muslim", "صحيح مسلم")
      : t("Abu Dawud", "Abou Dawoud", "أبو داود")) +
    " " +
    num +
    " ↗</a>"
  );
}
function dhItems() {
  const am = D.period === "am";
  return [
    [
      am
        ? t("Morning praise", "Louange du matin", "حمد الصباح")
        : t("Evening praise", "Louange du soir", "حمد المساء"),
      1,
      "muslim:2723b",
      (am ? "أَصْبَحْنَا وَأَصْبَحَ" : "أَمْسَيْنَا وَأَمْسَى") +
        " الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
      am
        ? t(
            "Morning has come. All dominion and praise belong to Allah. He alone is worthy of worship and has no partner.",
            "Le matin est venu. À Allah appartiennent la royauté et la louange. Lui seul mérite notre adoration, sans associé.",
            "",
          )
        : t(
            "Evening has come. All dominion and praise belong to Allah. He alone is worthy of worship and has no partner.",
            "Le soir est venu. À Allah appartiennent la royauté et la louange. Lui seul mérite notre adoration, sans associé.",
            "",
          ),
    ],
    [
      t("Seeking protection", "Demander protection", "طلب الحفظ"),
      3,
      "abudawud:5088",
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      t(
        "In the name of Allah, with whose name nothing on earth or in heaven can harm. He hears all and knows all.",
        "Au nom d’Allah, avec le nom duquel rien ne peut nuire sur terre ni au ciel. Il entend tout et sait tout.",
        "",
      ),
    ],
    ...[112, 113, 114].map((c) => [qName(c), 3, "abudawud:5082", c]),
    [
      t("Glorification", "Glorification", "التسبيح"),
      100,
      "muslim:2692",
      tasPhrases[5][0],
      t("Glory and praise belong to Allah.", "Gloire et louange à Allah.", ""),
    ],
  ];
}
function renderDhikr() {
  $("#dcontent").innerHTML =
    '<div class="dbar flex space"><div class="dperiod flex">' +
    ["am", "pm"]
      .map((k, i) =>
        btn(
          i ? "moon" : "sun",
          k,
          "D.period='" + k + "';renderDhikr()",
          D.period === k ? "on" : "",
          i ? t("Evening", "Soir", "المساء") : t("Morning", "Matin", "الصباح"),
        ),
      )
      .join("") +
    '</div><small id="dhprogress"></small></div><div id="dhlist">' +
    dhItems()
      .map(
        ([title, n, ref, body, meaning], i) =>
          '<article class="dhitem"><div class="flex space"><strong>' +
          title +
          "</strong>" +
          dhRef(ref) +
          "</div>" +
          (typeof body === "number"
            ? dText(body, 1, qCount(body))
            : '<div class="arab" lang="ar" dir="rtl">' +
              body +
              "</div>" +
              (meaning ? "<p>" + meaning + "</p>" : "")) +
          '<div class="flex space dhbuttons">' +
          (typeof body === "number"
            ? dAudio(body, 1, qCount(body))
            : "<small>" +
              (i === 0
                ? t("Opening words", "Début de l’invocation", "بداية الذكر")
                : n + "×") +
              "</small>") +
          '<div class="flex">' +
          btn(
            "undo-2",
            t("Undo", "Annuler", "تراجع"),
            "dhCount(" + i + ",-1)",
            "dhundo",
          ) +
          btn("plus", title, "dhCount(" + i + ",1)", "btn dhplus") +
          "</div></div></article>",
      )
      .join("") +
    "</div>";
  dhSync();
  dailySync();
}
function dhCount(i, delta) {
  if (D.day !== dailyDay()) return dailyRollover();
  let counts = D.log[D.period];
  counts[i] = Math.max(0, Math.min(dhItems()[i][1], (counts[i] || 0) + delta));
  store("dailyDhikr", D.log);
  dhSync();
}
function dhSync() {
  let done = 0;
  dhItems().forEach((item, i) => {
    let value = D.log[D.period][i] || 0,
      goal = item[1],
      row = document.querySelectorAll(".dhitem")[i],
      b = row.querySelector(".dhplus");
    b.setAttribute("aria-label", item[0] + " · " + value + " / " + goal);
    b.disabled = value === goal;
    row.querySelector(".dhundo").disabled = !value;
    if (b.disabled) done++;
    b.innerHTML =
      ico(b.disabled ? "check" : "plus") +
      "<bdi>" +
      value +
      " / " +
      goal +
      "</bdi>";
  });
  $("#dhprogress").textContent =
    done + " / 6 " + t("complete", "terminés", "مكتملة");
}
function renderDuas() {
  $("#dcontent").innerHTML =
    '<div class="duafilters flex"><label class="search">' +
    ico("search") +
    '<input type="search" oninput="D.search=this.value;duaList()" placeholder="' +
    t("Search duas", "Chercher une invocation", "البحث في الأدعية") +
    '"></label><label class="btn qselect"><select aria-label="Category" onchange="D.category=+this.value;duaList()">' +
    [...duaCats(), qTabs()[2]]
      .map(
        (n, i) =>
          '<option value="' +
          i +
          '" ' +
          (D.category === i ? "selected" : "") +
          ">" +
          n +
          "</option>",
      )
      .join("") +
    '</select></label></div><div id="dualist"></div>';
  $(".duafilters input").value = D.search;
  duaList();
}
function duaList() {
  $("#dualist").innerHTML =
    duas
      .map(([cat, c, v, en, fr, ar, end = v], i) => {
        const key = c + ":" + v,
          saved = D.saved.includes(key),
          name = t(en, fr, ar);
        if (D.category && (D.category === 7 ? !saved : cat !== D.category))
          return "";
        if (
          !qNorm(
            [
              en,
              fr,
              ar,
              key,
              duaCats()[cat],
              QBooks[c - 1].transliteration,
              QBooks[c - 1].name,
              QTexts.ar[c - 1].verses[v - 1].text,
            ].join(" "),
          ).includes(qNorm(D.search))
        )
          return "";
        return (
          '<details class="duaitem"><summary><span class="copy"><strong>' +
          name +
          "</strong><small>" +
          duaCats()[cat] +
          " · " +
          dRef(c, v, end) +
          "</small></span>" +
          ico("chevron-down") +
          "</summary>" +
          dText(c, v, end) +
          '<div class="flex space">' +
          dAudio(c, v, end) +
          btn(
            "book-open",
            qTabs()[0],
            "openQ(" + c + "," + v + ")",
            "accent",
            dRef(c, v, end),
          ) +
          btn(
            "bookmark",
            qTabs()[2],
            "dSave(" + i + ",this)",
            saved ? "liked" : "heart",
          ) +
          "</div></details>"
        );
      })
      .join("") ||
    '<div class="empty">' +
      t("No matching duas", "Aucune invocation", "لا توجد أدعية مطابقة") +
      "</div>";
  dailySync();
}
function dSave(i, el) {
  let [, c, v] = duas[i],
    k = c + ":" + v;
  D.saved = D.saved.includes(k)
    ? D.saved.filter((x) => x !== k)
    : [k, ...D.saved];
  store("duaSaved", D.saved);
  if (D.category === 7) duaList();
  else el.classList.toggle("liked", D.saved.includes(k));
}
const tasTitle = () =>
  t("Digital Tasbih", "Tasbih numérique", "المسبحة الإلكترونية");
function renderTas() {
  const a = D.tas;
  $("#tas").innerHTML =
    '<div class="flex space tashead"><h2>' +
    tasTitle() +
    "</h2>" +
    btn("rotate-ccw", t("Reset", "Remettre à zéro", "تصفير"), "tasReset()") +
    '</div><div class="arab" lang="ar" dir="rtl">' +
    tasPhrases[a.which][0] +
    '</div><select id="tasphrase" aria-label="' +
    tasTitle() +
    '" onchange="D.tas.which=+this.value;store(\'tasbih\',D.tas);renderTas()">' +
    tasPhrases
      .map(
        (p, i) =>
          '<option value="' +
          i +
          '" ' +
          (a.which === i ? "selected" : "") +
          ">" +
          p[1] +
          "</option>",
      )
      .join("") +
    '</select><button id="tasTap" onclick="tasStep(1)" aria-label="' +
    t("Add one", "Ajouter un", "زيادة واحدة") +
    '"><span id="tasInner"><b aria-live="polite" id="tasNumber"></b><span id="tasHint"></span></span></button><div class="tasbottom flex">' +
    btn(
      "undo-2",
      t("Undo", "Annuler", "تراجع"),
      "tasStep(-1)",
      "btn",
      t("Undo", "Annuler", "تراجع"),
    ) +
    '<label class="btn qselect">' +
    t("Goal", "Objectif", "الهدف") +
    '<select id="tasgoal" onchange="D.tas.target=+this.value;store(\'tasbih\',D.tas);tasSync()">' +
    [33, 34, 99, 100, 0]
      .map(
        (n) =>
          '<option value="' +
          n +
          '" ' +
          (a.target === n ? "selected" : "") +
          ">" +
          (n || "∞") +
          "</option>",
      )
      .join("") +
    '</select></label></div><small id="tasNote"></small>';
  tasSync();
}
function tasStep(n) {
  let a = D.tas;
  a.values[a.which] = Math.max(0, (a.values[a.which] || 0) + n);
  store("tasbih", a);
  tasSync();
}
function tasSync() {
  let a = D.tas,
    n = a.values[a.which] || 0,
    goal = a.target,
    hit = goal && n >= goal;
  $("#tasTap").style.setProperty(
    "--progress",
    goal ? Math.min(n / goal, 1) * 360 + "deg" : "360deg",
  );
  $("#tasTap").setAttribute(
    "aria-label",
    tasPhrases[a.which][1] +
      " · " +
      n +
      " · " +
      t("Add one", "Ajouter un", "زيادة واحدة"),
  );
  $("#tasNumber").textContent = n;
  $("#tasNumber").style.fontSize = n > 99999 ? "30px" : n > 999 ? "42px" : "";
  $("#tasHint").textContent = t("Tap to count", "Appuyez ici", "اضغط للعد");
  $(".tasbottom button").disabled = !n;
  $("#tasNote").textContent = hit
    ? t("Goal reached", "Objectif atteint", "تم بلوغ الهدف")
    : goal
      ? goal - n + " " + t("remaining", "restants", "متبقية")
      : t("Unlimited", "Sans limite", "بلا حد");
}
function tasReset() {
  show(
    t(
      "Reset this counter?",
      "Réinitialiser ce compteur ?",
      "تصفير هذا العداد؟",
    ),
    "<p>" +
      tasPhrases[D.tas.which][1] +
      " · " +
      (D.tas.values[D.tas.which] || 0) +
      "</p>" +
      btn(
        "rotate-ccw",
        "Reset",
        "D.tas.values[D.tas.which]=0;tasStep(0);modal.close()",
        "btn primary",
        t("Reset", "Réinitialiser", "تصفير"),
      ) +
      btn(
        "",
        "Cancel",
        "modal.close()",
        "btn",
        t("Cancel", "Annuler", "إلغاء"),
      ),
  );
}

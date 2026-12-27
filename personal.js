Object.assign(icons, {
  "library-big":
    '\n  <rect width="8" height="18" x="3" y="3" rx="1" />\n  <path d="M7 3v18" />\n  <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />\n',
  "graduation-cap":
    '\n  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />\n  <path d="M22 10v6" />\n  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />\n',
  "circle-check":
    '\n  <circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />\n',
  eye: '\n  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />\n  <circle cx="12" cy="12" r="3" />\n',
  "eye-off":
    '\n  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />\n  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />\n  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />\n  <path d="m2 2 20 20" />\n',
  pencil:
    '\n  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />\n  <path d="m15 5 4 4" />\n',
  "trash-2":
    '\n  <path d="M10 11v6" />\n  <path d="M14 11v6" />\n  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />\n  <path d="M3 6h18" />\n  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />\n',
  "arrow-up": '\n  <path d="m5 12 7-7 7 7" />\n  <path d="M12 19V5" />\n',
  "arrow-down": '\n  <path d="M12 5v14" />\n  <path d="m19 12-7 7-7-7" />\n',
  "list-plus":
    '\n  <path d="M16 5H3" />\n  <path d="M11 12H3" />\n  <path d="M16 19H3" />\n  <path d="M18 9v6" />\n  <path d="M21 12h-6" />\n',
  square: '\n  <rect width="18" height="18" x="3" y="3" rx="2" />\n',
  "notebook-pen":
    '\n  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />\n  <path d="M2 6h4" />\n  <path d="M2 10h4" />\n  <path d="M2 14h4" />\n  <path d="M2 18h4" />\n  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />\n',
  layers:
    '\n  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />\n  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />\n  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />\n',
  "list-ordered":
    '\n  <path d="M11 5h10" />\n  <path d="M11 12h10" />\n  <path d="M11 19h10" />\n  <path d="M4 4h1v5" />\n  <path d="M4 9h2" />\n  <path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" />\n',
});
const L = {
  open: false,
  tab: 0,
  filter: 0,
  search: "",
  run: null,
  paths: ["memory", "bookmarks", "routines"],
};
const libName = () => t("Library", "Bibliothèque", "مكتبتي");
const libTabs = () => [
  t("Memorization", "Mémorisation", "الحفظ"),
  t("Bookmarks", "Signets", "الإشارات"),
  t("Routines", "Routines", "البرامج"),
];
const memLabels = () => [
  t("Not started", "À commencer", "لم يبدأ"),
  t("Learning", "En cours", "قيد الحفظ"),
  t("Memorized", "Mémorisé", "محفوظ"),
  t("Review", "À réviser", "للمراجعة"),
];
const libSave = () => t("Save", "Enregistrer", "حفظ");
const libRemove = () => t("Remove", "Retirer", "إزالة");
const libPlay = () => t("Play", "Écouter", "تشغيل");
function libInit() {
  if (L.mem) return;
  L.mem = read("memoryV1", {});
  L.notes = read("verseNotes", {});
  L.plans = read("listeningV1", []);
}
function openLib(path) {
  if (X.open) closeDiscover(false);
  if (D.open) closeDaily(false);
  if (P.open) closePrayer(false);
  if (Q.open) closeQ(false);
  qInit();
  libInit();
  L.open = true;
  L.tab = Math.max(0, L.paths.indexOf(path));
  L.filter = 0;
  L.search = "";
  if (!location.hash.startsWith("#library"))
    history.pushState(null, "", "#library");
  $("main").hidden = true;
  $("#personal").hidden = false;
  render();
  $("#personal").scrollTop = 0;
}
function closeLib(clear) {
  L.open = false;
  $("#personal").hidden = true;
  $("main").hidden = false;
  if (clear)
    history.replaceState(null, "", location.pathname + location.search);
  document.title = "UmmahWave · Islamic Radio";
}
function libTab(i) {
  L.tab = i;
  L.search = "";
  L.filter = 0;
  history.replaceState(null, "", "#library/" + L.paths[i]);
  renderLib();
  $("#personal").scrollTop = 0;
}
function renderLib() {
  document.title = libName() + " · UmmahWave";
  $("#personal").innerHTML =
    '<div class="lwrap"><div class="flex space ltop"><h1>' +
    t("My library", "Ma bibliothèque", "مكتبتي") +
    "</h1>" +
    btn("history", pages()[2], "home(2)", "btn", pages()[2]) +
    '</div><div class="ltabs">' +
    libTabs()
      .map((n, i) =>
        btn(
          ["graduation-cap", "bookmark", "list-music"][i],
          n,
          "libTab(" + i + ")",
          i === L.tab ? "selected" : "",
          n,
        ),
      )
      .join("") +
    '</div><div id="lbody"></div></div>';
  if (L.tab === 0) memHome();
  if (L.tab === 1) bookHome();
  if (L.tab === 2) planHome();
}
function libSearch(filters, handler, placeholder) {
  return (
    '<div class="flex lfilters"><label class="search">' +
    ico("search") +
    '<input type="search" placeholder="' +
    placeholder +
    '" oninput="L.search=this.value;' +
    handler +
    '()"></label><label class="btn qselect">' +
    ico("sliders-horizontal") +
    '<select aria-label="' +
    filters[0] +
    '" onchange="L.filter=+this.value;' +
    handler +
    '()">' +
    filters
      .map(
        (f, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === L.filter ? "selected" : "") +
          ">" +
          f +
          "</option>",
      )
      .join("") +
    '</select></label></div><div id="lrows"></div>'
  );
}
function memStats(c) {
  let counts = [0, 0, 0, 0];
  for (let i = 1; i <= qCount(c); i++) counts[L.mem[c + ":" + i] || 0]++;
  return counts;
}
function memHome() {
  let stats = QBooks.map((b) => memStats(b.id)),
    learned = stats.reduce((s, a) => s + a[2], 0),
    finished = stats.filter((a, i) => a[2] === qCount(i + 1)).length;
  let next =
    stats.findIndex((a) => a[3]) + 1 ||
    stats.findIndex((a) => a[1]) + 1 ||
    read("qrLast", [1])[0];
  let progress = (learned / 6236) * 100;
  $("#lbody").innerHTML =
    '<div class="lhero"><div class="lring" style="--done:' +
    progress +
    '%"><strong dir="ltr">' +
    (progress > 0 && progress < 0.1 ? "<0.1" : +progress.toFixed(1)) +
    '%</strong></div><div class="lsummary"><small>' +
    t("Quran memorization", "Mémorisation du Coran", "حفظ القرآن") +
    "</small><h2>" +
    learned.toLocaleString(lang) +
    " / " +
    (6236).toLocaleString(lang) +
    " " +
    t("verses", "versets", "آية") +
    "</h2><span>" +
    finished +
    " / 114 " +
    t("Surahs complete", "sourates terminées", "سورة مكتملة") +
    "</span></div>" +
    btn(
      "book-open",
      qName(next),
      "memOpen(" + next + ")",
      "btn primary",
      t("Practice", "Réviser", "تدرّب") + " · " + qName(next),
    ) +
    "</div>" +
    libSearch(
      [
        t("All Surahs", "Toutes les sourates", "كل السور"),
        ...memLabels().slice(1),
        memLabels()[0],
      ],
      "memList",
      t(
        "Search Surahs by name or number",
        "Nom ou numéro de sourate",
        "اسم السورة أو رقمها",
      ),
    );
  $(".lfilters input").value = L.search;
  memList();
}
function memList() {
  $("#lrows").className = "memgrid";
  $("#lrows").innerHTML =
    QBooks.map((b) => {
      let c = b.id,
        s = memStats(c),
        n = b.total_verses;
      if (
        ![b.name, b.transliteration, c, b.translation].some((x) =>
          qNorm(x).includes(qNorm(L.search)),
        )
      )
        return "";
      if (
        L.filter === 4
          ? s[0] !== n
          : L.filter === 2
            ? s[2] !== n
            : L.filter === 1
              ? !(s[1] || (s[2] && s[2] < n))
              : L.filter && !s[L.filter]
      )
        return "";
      let status = s[3] ? 3 : s[2] === n ? 2 : s[1] || s[2] ? 1 : 0;
      return (
        '<button class="memcard" onclick="memOpen(' +
        c +
        ')"><span class="flex"><span class="qnum">' +
        c +
        "</span><strong>" +
        b.transliteration +
        '</strong><span class="arab" lang="ar">' +
        b.name +
        '</span></span><span class="mbar"><i style="width:' +
        (100 * s[2]) / n +
        '%"></i></span><span class="flex space"><small class="mstate' +
        status +
        '">' +
        memLabels()[status] +
        '</small><small dir="ltr">' +
        s[2] +
        " / " +
        n +
        "</small></span></button>"
      );
    }).join("") || libEmpty();
}
const libEmpty = () =>
  '<div class="empty">' +
  t("No matches", "Aucun résultat", "لا نتائج") +
  "</div>";
function memoryButton(c, v) {
  libInit();
  let n = L.mem[c + ":" + v] || 0;
  return btn(
    n === 2 ? "circle-check" : "graduation-cap",
    libTabs()[0] + " · " + memLabels()[n],
    "memOpen(" + c + "," + v + ")",
    "memory mstate" + n,
  );
}
function memOpen(c, v) {
  libInit();
  L.c = c;
  let states = Array.from(
    { length: qCount(c) },
    (_, i) => L.mem[c + ":" + (i + 1)] || 0,
  );
  L.undo = null;
  L.v =
    v ||
    states.indexOf(3) + 1 ||
    states.indexOf(1) + 1 ||
    states.indexOf(0) + 1 ||
    1;
  L.hide = false;
  memDraw();
}
function memPick(v) {
  L.v = v;
  memDraw();
}
async function memDraw() {
  let c = L.c,
    v = L.v,
    n = qCount(c),
    chosen = L.mem[c + ":" + v] || 0,
    stats = memStats(c);
  let pos = $(".memnums")?.scrollTop || 0;
  show(
    qName(c),
    '<div class="memdialog"><div class="flex space"><small>' +
      stats[2] +
      " / " +
      n +
      " · " +
      memLabels()[2] +
      "</small>" +
      btn(
        "book-open",
        qVerse(),
        "modal.close();openQ(" + c + "," + v + ")",
        "accent",
        qVerse() + " " + v,
      ) +
      '</div><div class="memnums">' +
      Array.from(
        { length: n },
        (_, j) =>
          '<button class="mstate' +
          (L.mem[c + ":" + (j + 1)] || 0) +
          (v === j + 1 ? " current" : "") +
          '" onclick="memPick(' +
          (j + 1) +
          ')">' +
          (j + 1) +
          "</button>",
      ).join("") +
      '</div><div class="mempractice"><div class="arab" dir="rtl" lang="ar" id="memtext">…</div><div class="flex space">' +
      btn(
        "chevron-left",
        "Previous",
        "memPick(" + Math.max(1, v - 1) + ")",
        "circle",
      ) +
      btn(
        L.hide ? "eye" : "eye-off",
        "Recall",
        "L.hide=!L.hide;memDraw()",
        "btn",
        L.hide
          ? t("Reveal", "Afficher", "إظهار")
          : t("Hide", "Masquer", "إخفاء"),
      ) +
      btn("play", libPlay(), "memListen()", "btn solid", libPlay()) +
      btn(
        "chevron-right",
        "Next",
        "memPick(" + Math.min(n, v + 1) + ")",
        "circle",
      ) +
      '</div></div><div class="memchoose">' +
      memLabels()
        .map((x, i) =>
          btn(
            i === chosen ? "check" : "",
            x,
            "memSet(" + i + ")",
            "btn mstate" + i + (i === chosen ? " active" : ""),
            x,
          ),
        )
        .join("") +
      "</div>" +
      (L.undo
        ? btn(
            "undo-2",
            t("Undo", "Annuler", "تراجع"),
            "undoMemory()",
            "btn",
            t(
              "Undo last update",
              "Annuler la modification",
              "تراجع عن التحديث",
            ),
          )
        : "") +
      btn(
        "list-checks",
        t("Update range", "Modifier un passage", "تعديل مقطع"),
        "memRange()",
        "btn",
        t(
          "Update a range or whole Surah",
          "Modifier un passage ou la sourate",
          "تعديل مقطع أو السورة كاملة",
        ),
      ) +
      "</div>",
  );
  let grid = $(".memnums");
  grid.scrollTop = pos;
  grid.querySelector(".current").scrollIntoView({ block: "nearest" });
  const el = $("#memtext");
  if (L.hide) {
    el.innerHTML = ico("eye-off");
    return;
  }
  try {
    await qLoad("ar");
    el.textContent = QTexts.ar[c - 1].verses[v - 1].text;
  } catch {
    el.textContent = t(
      "Text unavailable",
      "Texte indisponible",
      "النص غير متاح",
    );
  }
}
function memListen() {
  const a = Q.track;
  if (a && a.start === L.v && a.end === L.v && a.c === L.c) return qToggle();
  qBegin(L.c, L.v, L.v, 1);
}
function undoMemory() {
  const u = L.undo;
  L.undo = null;
  memSet(null, u.start, u.end, u.values);
}
function memSet(state, start = L.v, end = start, restore = null) {
  if (!restore)
    L.undo = {
      start,
      end,
      values: Array.from(
        { length: end - start + 1 },
        (_, j) => L.mem[L.c + ":" + (start + j)] || 0,
      ),
    };
  for (let v = start; v <= end; v++) {
    let k = L.c + ":" + v;
    let value = restore ? restore[v - start] : state;
    if (value) L.mem[k] = value;
    else delete L.mem[k];
    let old = $("#verse" + v + " .memory");
    if (Q.open && Q.c === L.c && old) old.outerHTML = memoryButton(L.c, v);
  }
  store("memoryV1", L.mem);
  if (L.open && L.tab === 0) memHome();
  memDraw();
}
function memRange() {
  let n = qCount(L.c);
  show(
    qName(L.c),
    '<form id="mrform" class="lform">' +
      rangeInputs(1, n, n) +
      lSelect("status", libTabs()[0], memLabels(), 2) +
      '<button class="btn primary">' +
      libSave() +
      "</button></form>",
  );
  $("#mrform").onsubmit = (e) => {
    e.preventDefault();
    let f = e.target;
    if (rangeOK(f))
      memSet(
        +f.elements.status.value,
        +f.elements.first.value,
        +f.elements.last.value,
      );
  };
}
function rangeInputs(a, b, n) {
  return (
    '<div class="flex"><label>' +
    t("First verse", "Début", "أول آية") +
    '<input name="first" type="number" min="1" max="' +
    n +
    '" value="' +
    a +
    '" required></label><label>' +
    t("Last verse", "Fin", "آخر آية") +
    '<input name="last" type="number" min="1" max="' +
    n +
    '" value="' +
    b +
    '" required></label></div>'
  );
}
function rangeOK(f) {
  const { first, last } = f.elements;
  if (+first.value <= +last.value) return true;
  last.min = first.value;
  f.reportValidity();
  last.min = 1;
  return false;
}
function lSelect(key, name, opts, selected = 0, change = "") {
  return (
    "<label>" +
    name +
    '<select name="' +
    key +
    '" onchange="' +
    change +
    '">' +
    opts
      .map(
        (x, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === selected ? "selected" : "") +
          ">" +
          qEsc(x) +
          "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function bookHome() {
  $("#lbody").innerHTML = libSearch(
    [
      t("All bookmarks", "Tous les signets", "كل الإشارات"),
      category("Quran"),
      dailyTabs()[1],
    ],
    "bookList",
    t(
      "Search bookmarks and notes",
      "Rechercher dans les signets",
      "البحث في الإشارات والملاحظات",
    ),
  );
  $(".lfilters input").value = L.search;
  bookList();
}
const bookKey = (b) => b.type + "-" + b.c + ":" + b.v;
function bookList() {
  let a = Q.marks.map((k) => {
    let [c, v] = k.split(":").map(Number);
    return { c, v, end: v, type: 1, title: qName(c) };
  });
  for (let k of read("duaSaved", [])) {
    const d = duas.find((x) => x[1] + ":" + x[2] === k);
    if (d)
      a.push({
        type: 2,
        c: d[1],
        v: d[2],
        end: d[6] || d[2],
        title: t(d[3], d[4], d[5]),
      });
  }
  L.books = a;
  $("#lrows").className = "booklist";
  $("#lrows").innerHTML =
    a
      .map((b, i) => {
        const note = L.notes[bookKey(b)] || "",
          ch = QBooks[b.c - 1];
        if (
          (L.filter && b.type !== L.filter) ||
          !qNorm(
            [b.title, ch.name, ch.transliteration, b.c + ":" + b.v, note].join(
              " ",
            ),
          ).includes(qNorm(L.search))
        )
          return "";
        return (
          '<div class="lrow"><button class="ltext" onclick="openQ(' +
          b.c +
          "," +
          b.v +
          ')">' +
          ico(b.type === 1 ? "book-open" : "hand-heart") +
          "<span><strong>" +
          b.title +
          "</strong><small>" +
          (b.type === 1 ? category("Quran") : dailyTabs()[1]) +
          " · " +
          dRef(b.c, b.v, b.end) +
          "</small>" +
          (note ? '<span class="lnote">' + qEsc(note) + "</span>" : "") +
          '</span></button><div class="flex">' +
          btn("play", libPlay(), "listenMark(" + i + ")", "circle solid") +
          btn(
            "notebook-pen",
            t("Note", "Note", "ملاحظة"),
            "libNote(" + i + ")",
          ) +
          btn("bookmark", libRemove(), "removeMark(" + i + ")", "liked") +
          "</div></div>"
        );
      })
      .join("") ||
    (a.length
      ? libEmpty()
      : '<div class="lempty">' +
        ico("bookmark") +
        "<h2>" +
        t(
          "Save a verse or dua",
          "Ajoutez un verset ou une invocation",
          "احفظ آية أو دعاء",
        ) +
        '</h2><div class="flex">' +
        btn(
          "book-open",
          category("Quran"),
          "openQ()",
          "btn",
          category("Quran"),
        ) +
        btn(
          "hand-heart",
          dailyTabs()[1],
          "D.tab=1;openDaily()",
          "btn",
          dailyTabs()[1],
        ) +
        "</div></div>");
}
function listenMark(i) {
  let b = L.books[i];
  dListen(b.c, b.v, b.end);
}
function libNote(i) {
  let b = L.books[i],
    key = bookKey(b);
  show(
    b.title,
    '<form id="noteform"><textarea maxlength="1500" aria-label="Note">' +
      qEsc(L.notes[key] || "") +
      '</textarea><button class="btn primary">' +
      libSave() +
      "</button></form>",
  );
  $("#noteform").onsubmit = (e) => {
    e.preventDefault();
    L.notes[key] = $("#noteform textarea").value.trim();
    store("verseNotes", L.notes);
    modal.close();
    bookList();
  };
}
function removeMark(i) {
  const b = L.books[i];
  show(
    t("Remove bookmark?", "Retirer le signet ?", "إزالة الإشارة؟"),
    "<p>" +
      b.title +
      " · " +
      dRef(b.c, b.v, b.end) +
      "</p>" +
      btn("trash-2", libRemove(), "confirmMark(" + i + ")", "btn", libRemove()),
  );
}
function confirmMark(i) {
  let b = L.books[i],
    key = b.c + ":" + b.v;
  if (b.type === 1) {
    Q.marks = Q.marks.filter((k) => k !== key);
    store("qrMarks", Q.marks);
  } else {
    D.saved = read("duaSaved", []).filter((k) => k !== key);
    store("duaSaved", D.saved);
  }
  delete L.notes[bookKey(b)];
  store("verseNotes", L.notes);
  modal.close();
  bookList();
}
const planTypes = () => [
  category("Quran"),
  t("Live radio", "Radio en direct", "البث المباشر"),
  dailyTabs()[1],
  t("Verse of the day", "Verset du jour", "آية اليوم"),
  libTabs()[1],
];
const planNew = () => t("New routine", "Nouvelle routine", "برنامج جديد");
const planAdd = () => t("Add step", "Ajouter une étape", "إضافة خطوة");
function itemText(x) {
  if (x.station)
    return qEsc(find(x.station)?.n || "—") + " · " + x.minutes + " min";
  return (
    (x.daily ? planTypes()[3] : dRef(x.c, x.start, x.end)) +
    " · " +
    qVoice(x.rec) +
    (x.times > 1 ? " · " + x.times + "×" : "")
  );
}
function planHome() {
  const morning = t("Morning listening", "Écoute du matin", "استماع الصباح");
  $("#lbody").innerHTML =
    '<div class="flex space planhead"><small>' +
    t(
      "Start a routine when you’re ready. Steps play in order.",
      "Lancez une routine pour écouter les étapes dans l’ordre.",
      "ابدأ البرنامج لتشغيل المقاطع بالترتيب.",
    ) +
    "</small>" +
    btn("plus", planNew(), "editPlan(-1)", "btn primary", planNew()) +
    '</div><div class="plans">' +
    L.plans
      .map(
        (p, i) =>
          '<article><div class="flex space"><h2>' +
          qEsc(p.name) +
          '</h2><div class="flex">' +
          btn("pencil", t("Edit", "Modifier", "تعديل"), "editPlan(" + i + ")") +
          btn("trash-2", libRemove(), "deletePlan(" + i + ")") +
          "</div></div><ol>" +
          p.items.map((x) => "<li>" + itemText(x) + "</li>").join("") +
          "</ol>" +
          btn("play", libPlay(), "runPlan(" + i + ")", "btn solid", libPlay()) +
          "</article>",
      )
      .join("") +
    "</div>" +
    (L.plans.length
      ? ""
      : '<div class="lempty">' +
        ico("list-music") +
        "<h2>" +
        morning +
        "</h2><p>" +
        t(
          "Try today’s verse, Al-Ikhlas and five minutes of morning adhkar.",
          "Essayez le verset du jour, Al-Ikhlas et cinq minutes de dhikr du matin.",
          "جرّب آية اليوم وسورة الإخلاص وخمس دقائق من أذكار الصباح.",
        ) +
        "</p>" +
        btn(
          "list-plus",
          morning,
          "editPlan(-2)",
          "btn",
          t("Use this example", "Utiliser cet exemple", "استخدم المثال"),
        ) +
        "</div>");
}
function editPlan(i) {
  L.edit = i;
  L.draft =
    i >= 0
      ? structuredClone(L.plans[i])
      : i === -2
        ? {
            name: t("Morning listening", "Écoute du matin", "استماع الصباح"),
            items: [
              { daily: true, rec: Q.rec, times: 1 },
              { c: 112, start: 1, end: 4, rec: Q.rec, times: 1 },
              { station: 10906, minutes: 5 },
            ],
          }
        : { name: "", items: [] };
  drawDraft();
}
function drawDraft() {
  let d = L.draft;
  show(
    libTabs()[2],
    '<form class="lform" id="planform"><label>' +
      t("Routine name", "Nom de la routine", "اسم البرنامج") +
      '<input id="planname" maxlength="65" required oninput="L.draft.name=this.value"></label><div id="steps">' +
      d.items
        .map(
          (x, i) =>
            '<div class="planstep"><button type="button" onclick="editItem(' +
            i +
            ')">' +
            (i + 1) +
            ". " +
            itemText(x) +
            '</button><div class="flex">' +
            (i
              ? stepBtn(
                  "arrow-up",
                  "moveItem(" + i + ",-1)",
                  t("Up", "Haut", "أعلى"),
                )
              : "") +
            (i < d.items.length - 1
              ? stepBtn(
                  "arrow-down",
                  "moveItem(" + i + ",1)",
                  t("Down", "Bas", "أسفل"),
                )
              : "") +
            stepBtn(
              "x",
              "L.draft.items.splice(" + i + ",1);drawDraft()",
              libRemove(),
            ) +
            "</div></div>",
        )
        .join("") +
      '</div><button type="button" class="btn" onclick="editItem(-1)">' +
      ico("plus") +
      planAdd() +
      '</button><button class="btn primary" ' +
      (!d.items.length ? "disabled" : "") +
      ">" +
      libSave() +
      "</button></form>",
  );
  $("#planname").value = d.name;
  $("#planform").onsubmit = (e) => {
    e.preventDefault();
    if (!d.items.length || !d.name.trim()) return $("#planname").focus();
    d.name = d.name.trim();
    if (L.edit < 0) L.plans.push(d);
    else L.plans[L.edit] = d;
    store("listeningV1", L.plans);
    modal.close();
    planHome();
  };
}
function stepBtn(icon, action, title) {
  return (
    '<button type="button" title="' +
    title +
    '" onclick="' +
    action +
    '">' +
    ico(icon) +
    "</button>"
  );
}
function moveItem(i, d) {
  let items = L.draft.items;
  [items[i], items[i + d]] = [items[i + d], items[i]];
  drawDraft();
}
function deletePlan(i) {
  show(
    t("Delete routine?", "Supprimer la routine ?", "حذف البرنامج؟"),
    "<p>" +
      qEsc(L.plans[i].name) +
      "</p>" +
      btn(
        "trash-2",
        libRemove(),
        "L.plans.splice(" +
          i +
          ",1);store('listeningV1',L.plans);modal.close();planHome()",
        "btn",
        libRemove(),
      ),
  );
}
function editItem(i) {
  L.item = i;
  let x = L.draft.items[i] || {};
  let type = x.station ? 1 : x.daily ? 3 : 0;
  show(
    planAdd(),
    '<form id="itemform" class="lform">' +
      lSelect(
        "kind",
        t("Audio", "Audio", "الصوت"),
        planTypes(),
        type,
        "itemFields(+this.value)",
      ) +
      '<div id="itemfields"></div><button class="btn primary">' +
      libSave() +
      '</button><button type="button" class="btn" onclick="drawDraft()">' +
      t("Back", "Retour", "رجوع") +
      "</button></form>",
  );
  itemFields(type, x);
  $("#itemform").onsubmit = (e) => {
    e.preventDefault();
    const f = e.target,
      z = f.elements,
      kind = +z.kind.value;
    if (kind === 0 && !rangeOK(f)) return;
    let entry;
    if (kind === 1)
      entry = {
        station: L.radio[+z.channel.value].id,
        minutes: +z.minutes.value,
      };
    else {
      entry = { rec: +z.voice.value, times: +z.reps.value };
      if (kind === 3) entry.daily = true;
      else if (kind === 0)
        Object.assign(entry, {
          c: +z.chapter.value + 1,
          start: +z.first.value,
          end: +z.last.value,
        });
      else Object.assign(entry, L.options[+z.passage.value].values);
    }
    if (i === -1) L.draft.items.push(entry);
    else L.draft.items[i] = entry;
    drawDraft();
  };
}
function itemFields(kind, x = {}) {
  const root = $("#itemfields");
  let content = "",
    ok = true;
  if (kind === 1) {
    L.radio = stations
      .filter((s) => s.url)
      .sort(
        (a, b) =>
          Number(fav.includes(b.id)) - Number(fav.includes(a.id)) ||
          a.n.localeCompare(b.n),
      );
    content =
      lSelect(
        "channel",
        planTypes()[1],
        L.radio.map((s) => s.n),
        L.radio.findIndex((s) => s.id === x.station),
      ) +
      "<label>" +
      t("Minutes", "Minutes", "دقائق") +
      '<input type="number" name="minutes" min="1" max="240" value="' +
      (x.minutes || 5) +
      '" required></label>';
  } else {
    if (kind === 0) {
      let c = x.c || Q.c;
      content =
        lSelect(
          "chapter",
          qTabs()[0],
          QBooks.map((b) => b.id + ". " + qName(b.id)),
          c - 1,
          "document.getElementById('itemrange').innerHTML=rangeInputs(1,qCount(+this.value+1),qCount(+this.value+1))",
        ) +
        '<div id="itemrange">' +
        rangeInputs(x.start || 1, x.end || qCount(c), qCount(c)) +
        "</div>";
    }
    if (kind === 2 || kind === 4) {
      const saved = read("duaSaved", []);
      L.options = duas
        .filter((d) => kind === 2 || saved.includes(d[1] + ":" + d[2]))
        .map((d) => ({
          name: t(d[3], d[4], d[5]),
          values: { c: d[1], start: d[2], end: d[6] || d[2] },
        }));
      if (kind === 4)
        L.options.unshift(
          ...Q.marks.map((k) => {
            let [c, v] = k.split(":").map(Number);
            return {
              name: qName(c) + " " + k,
              values: { c, start: v, end: v },
            };
          }),
        );
      ok = !!L.options.length;
      content = ok
        ? lSelect(
            "passage",
            planTypes()[kind],
            L.options.map((o) => o.name),
          )
        : "<p>" +
          t(
            "Save a verse or dua first.",
            "Ajoutez un signet pour commencer.",
            "احفظ آية أو دعاء أولاً.",
          ) +
          "</p>";
    }
    content +=
      lSelect(
        "voice",
        qTabs()[1],
        QReciters.map((_, j) => qVoice(j)),
        x.rec ?? Q.rec,
      ) +
      "<label>" +
      repeatTitle() +
      '<input name="reps" type="number" required min="1" max="100" value="' +
      (x.times || 1) +
      '"></label>';
  }
  root.innerHTML = content;
  $("#itemform .primary").disabled = !ok;
}
function runPlan(i) {
  cancelRun();
  L.run = { ...structuredClone(L.plans[i]), index: -1, previousVoice: Q.rec };
  runMove(1);
}
function cancelRun() {
  if (L.run) {
    Q.rec = L.run.previousVoice;
    Q.times = 1;
  }
  L.run = null;
  $("#queue").hidden = true;
  document.body.classList.remove("running");
}
function stopRun(complete = false) {
  cancelRun();
  ++attempt;
  busy = false;
  failed = false;
  releaseLive();
  Q.track = null;
  player();
  rows();
  if (complete)
    toast(t("Routine complete", "Routine terminée", "اكتمل البرنامج"));
}
function runMove(delta) {
  const r = L.run;
  if (!r) return;
  if (until && Date.now() >= until) {
    until = 0;
    return stopRun();
  }
  r.index = Math.max(0, r.index + delta);
  let x = r.items[r.index];
  if (!x) return stopRun(true);
  r.elapsed = 0;
  r.last = 0;
  if (x.station) {
    if (!find(x.station)?.url) {
      toast(
        t("Station unavailable", "Radio indisponible", "الإذاعة غير متاحة"),
      );
      return stopRun();
    }
    return tune(x.station, true, true);
  }
  let [c, start] = x.daily
    ? dailyVerses[Math.floor(dailyDay() / DAY) % dailyVerses.length]
        .split(":")
        .map(Number)
    : [x.c, x.start];
  Q.rec = x.rec;
  Q.times = x.times;
  qPlay({
    c,
    start,
    v: start,
    end: x.daily ? start : x.end,
    round: 1,
    times: x.times,
    rec: x.rec,
  });
}
function runPause() {
  const r = L.run;
  if (!r) return;
  if (Q.track) return qToggle();
  if (!audio.paused || busy) {
    ++attempt;
    busy = false;
    releaseLive();
    player();
    rows();
  } else tune(current.id, true, true);
}
function queueUI() {
  let r = L.run;
  if (!r) return;
  const el = $("#queue");
  el.hidden = false;
  document.body.classList.add("running");
  el.innerHTML =
    '<button class="queueName" onclick="openLib(\'routines\')">' +
    ico("list-music") +
    "<span>" +
    qEsc(r.name) +
    "</span></button><bdi>" +
    (r.index + 1) +
    " / " +
    r.items.length +
    '</bdi><span id="left"></span>' +
    btn("skip-forward", t("Skip", "Passer", "تخطي"), "runMove(1)") +
    btn("square", t("Stop routine", "Arrêter", "إيقاف البرنامج"), "stopRun()");
  runClock();
}
function runClock() {
  let r = L.run,
    x = r?.items[r.index];
  if (!x?.station) return;
  const now = performance.now();
  if (r.last && !audio.paused && !busy && audio.readyState >= 2)
    r.elapsed += now - r.last;
  r.last = audio.paused || busy ? 0 : now;
  let sec = Math.max(0, Math.ceil(x.minutes * 60 - r.elapsed / 1000));
  if ($("#left"))
    $("#left").textContent =
      Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  if (!sec) runMove(1);
}
setInterval(runClock, 300);

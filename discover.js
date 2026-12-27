Object.assign(icons, {
  podcast:
    '\n  <path d="M12 17v4" />\n  <path d="M18 11a6 6 0 0 0-3-5.197" />\n  <path d="M2 11a10 10 0 0 1 5-8.662" />\n  <path d="M22 11a10 10 0 0 0-5-8.662" />\n  <path d="M6 11a6 6 0 0 1 3-5.197" />\n  <path d="M9 21h6" />\n  <rect x="10" y="9" width="4" height="8" rx="2" />\n',
  headphones:
    '\n  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />\n',
  mic: '\n  <path d="M12 19v3" />\n  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />\n  <rect x="9" y="2" width="6" height="13" rx="3" />\n',
  "scroll-text":
    '\n  <path d="M15 12h-5" />\n  <path d="M15 8h-5" />\n  <path d="M19 17V5a2 2 0 0 0-2-2H4" />\n  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />\n',
  "calendar-days":
    '\n  <path d="M8 2v3" />\n  <path d="M16 2v3" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M8 13h.01" />\n  <path d="M12 13h.01" />\n  <path d="M16 13h.01" />\n  <path d="M8 17h.01" />\n  <path d="M12 17h.01" />\n  <path d="M16 17h.01" />\n',
  users:
    '\n  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />\n  <path d="M16 3.128a4 4 0 0 1 0 7.744" />\n  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />\n  <circle cx="9" cy="7" r="4" />\n',
  "book-marked":
    '\n  <path d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2" />\n  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />\n',
  bookmark:
    '\n  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />\n',
  "external-link":
    '\n  <path d="M15 3h6v6" />\n  <path d="M10 14 21 3" />\n  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />\n',
  radio:
    '\n  <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />\n  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />\n  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />\n  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />\n  <circle cx="12" cy="12" r="2" />\n',
  library:
    '\n  <path d="m16 6 4 14" />\n  <path d="M12 6v14" />\n  <path d="M8 8v12" />\n  <path d="M4 4v16" />\n',
  compass:
    '\n  <circle cx="12" cy="12" r="10" />\n  <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />\n',
  "audio-lines":
    '\n  <path d="M2 10v3" />\n  <path d="M6 6v11" />\n  <path d="M10 3v18" />\n  <path d="M14 8v7" />\n  <path d="M18 5v13" />\n  <path d="M22 10v3" />\n',
});
const X = {
  open: false,
  tab: 0,
  track: null,
  paths: [
    "podcasts",
    "lectures",
    "seerah",
    "tafsir",
    "hadith",
    "schedule",
    "community",
    "saved",
  ],
  icons: [
    "podcast",
    "mic",
    "scroll-text",
    "book-open",
    "library",
    "calendar-days",
    "users",
    "bookmark",
  ],
  day: -1,
  station: 0,
  book: -1,
  books: {},
  page: 0,
  filter: -1,
  surah: 0,
  tafsir: 4,
};
const xName = () => t("Discover", "Découvrir", "اكتشف"),
  xTabs = () => [
    t("Podcasts", "Podcasts", "بودكاست"),
    t("Lectures", "Conférences", "محاضرات"),
    t("Seerah", "Sîra", "السيرة"),
    t("Tafsir", "Tafsir", "التفسير"),
    t("Hadith", "Hadith", "الحديث"),
    t("Schedule", "Grille", "البرامج"),
    t("Community", "Communauté", "المجتمع"),
    t("Saved", "Enregistrés", "المحفوظات"),
  ];
const xHost = (i) =>
  [
    "Yaqeen Podcast",
    "The Firsts",
    "Quran 30 for 30",
    "Yasir Qadhi",
    t("Al-Tabari · Abridged", "Al-Tabari · Abrégé", "الخلاصة من تفسير الطبري"),
    "Mufti Menk",
    "Omar Suleiman",
    "Yasir Qadhi",
    t("Saeed Al-Kamali", "Saïd Al-Kamali", "سعيد الكملي"),
    t("Abdulaziz ibn Baz", "Abdelaziz ibn Baz", "عبد العزيز بن باز"),
    t("Abd al-Razzaq al-Badr", "Abd al-Razzaq al-Badr", "عبد الرزاق البدر"),
    t(
      "Muhammad ibn Salih al-Uthaymeen",
      "Mohammed ibn Salih al-Outhaymine",
      "محمد بن صالح العثيمين",
    ),
    t("Saleh Al-Fawzan", "Saleh Al-Fawzan", "صالح بن فوزان الفوزان"),
    t(
      "Abdul Karim Al-Khudayr",
      "Abdelkarim Al-Khoudair",
      "عبد الكريم بن عبد الله الخضير",
    ),
    t("Ibn Uthaymeen", "Ibn Outhaymine", "ابن عثيمين"),
    t("Saleh Al-Fawzan", "Saleh Al-Fawzan", "صالح الفوزان"),
  ][i];
const tafsirPaths = { 4: "al-tabari", 14: "ibn-uthaymeen", 15: "al-fawzan" };
function tafsirMatch(r, c, v) {
  if (X.surah && X.surah !== c) return false;
  if (!v) return true;
  if (/^\d+$/.test(v)) return c === Number(v);
  let b = QBooks[c - 1];
  return seerahSearch(
    [
      r.chapters ? "" : r.n,
      qName(c),
      b.transliteration,
      b.translation,
      b.name,
    ].join(" "),
  ).includes(seerahSearch(v));
}
function tafsirCards() {
  return (
    '<div class="xGrid seerahSeries tafsirCards">' +
    Object.keys(tafsirPaths)
      .map(Number)
      .map((i) => {
        const rows = xTracks.filter((r) => r.i === i);
        const total = new Set(rows.flatMap((r) => r.chapters || [r.c])).size;
        return `<a href="#discover/tafsir/${tafsirPaths[i]}" class="xCard ${X.tafsir === i ? "active" : ""}" ${X.tafsir === i ? 'aria-current="page"' : ""}><i>${ico("book-open")}</i><span>${xHost(i)}<small>${total} ${t("Surahs", "sourates", "سورة")} · ${rows.length} ${t("lessons", "leçons", "درسًا")}</small></span></a>`;
      })
      .join("") +
    "</div>"
  );
}
const saudiFilters = {
  ksa: -2,
  "ibn-baz": 9,
  "al-badr": 10,
  "ibn-uthaymeen": 11,
  "al-fawzan": 12,
  "al-khudayr": 13,
};
const saudiScholars = Object.values(saudiFilters).filter((i) => i >= 0);
const saudiAliases = {
  9: "Abdulaziz Abdul Aziz Ibn Baz Bin Baz بن باز عبدالعزيز عبد العزيز",
  10: "Abdur Razzaq Abdul Razzaq Abdurrazzaq Abdulrazzaq Al Badr البدر عبد الرزاق عبدالرزاق",
  11: "Muhammad ibn Salih al-Uthaymeen Ibn Uthaymeen Ibn Uthaymin Ibn Othaimeen Ibn Outhaymine Ibn al-Uthaymeen Ibn Usaymin ابن عثيمين ابن العثيمين محمد بن صالح العثيمين",
  12: "Saleh Al-Fawzan Salih Al-Fawzan Saleh Al Fawzaan Salih Fawzan Al Fawzan الفوزان صالح بن فوزان صالح الفوزان",
  13: "Abdul Karim Al-Khudayr Abdelkrim Lakhdir Abdelkarim Al Khoudair Abdul Kareem Al Khudair Abdulkarim Khudheir Al Khudayr عبد الكريم الخضير عبد الكريم بن عبد الله الخضير",
};
function xSeriesTitle(r) {
  return t(
    r.en.slice(0, r.en.lastIndexOf(" · ")),
    r.fr.slice(0, r.fr.lastIndexOf(" · ")),
    r.n.split(/ · [0-9]+\//)[0],
  );
}
function saudiName(i) {
  return i === -2 ? t("Saudi Arabia", "Arabie saoudite", "السعودية") : xHost(i);
}
function saudiCards() {
  return (
    '<div class="xGrid seerahSeries scholarGrid">' +
    Object.entries(saudiFilters)
      .map(
        ([key, i]) =>
          `<a class="xCard ${X.filter === i ? "active" : ""}" href="#discover/lectures/${key}"><i>${ico(i === -2 ? "headphones" : "mic")}</i><span>${saudiName(i)}<small>${t("Arabic", "Arabe", "العربية")} · ${xTracks.filter((r) => (i === -2 ? saudiScholars.includes(r.i) : r.i === i)).length}</small></span></a>`,
      )
      .join("") +
    "</div>"
  );
}
function saudiSource(i) {
  return (
    t("Arabic", "Arabe", "العربية") +
    " · " +
    (i === 9 ? "binbaz.org.sa" : i === 10 ? "al-badr.net" : "IslamHouse")
  );
}
function xChangeFilter(n) {
  X.filter = n;
  const key = Object.keys(saudiFilters).find((k) => saudiFilters[k] === n);
  history.replaceState(null, "", "#discover/lectures" + (key ? "/" + key : ""));
  document
    .querySelectorAll("#xBody .xCard")
    .forEach((el) => el.classList.toggle("active", el.hash === location.hash));
  xRows();
}
function openDiscover(path) {
  xCloseEmbed();
  if (L.open) closeLib(false);
  if (D.open) closeDaily(false);
  if (P.open) closePrayer(false);
  if (Q.open) closeQ(false);
  X.open = true;
  X.tab = Math.max(0, X.paths.indexOf(path));
  X.filter =
    X.tab === 2
      ? ({ kamali: 8, qadhi: 3 }[location.hash.split("/")[2]] ?? -1)
      : -1;
  if (X.tab === 3) {
    X.surah = 0;
    X.tafsir =
      Number(
        Object.keys(tafsirPaths).find(
          (k) => tafsirPaths[k] === location.hash.split("/")[2],
        ),
      ) || 4;
  }
  if (X.tab === 1)
    X.filter =
      Object.entries(saudiFilters).find(
        ([k]) => k === location.hash.split("/")[2],
      )?.[1] ?? -1;
  X.book = -1;
  if (X.tab === 4) {
    const [, , key, edition, ref] = location.hash.split("/");
    X.book = HIndex.findIndex((b) => b.key === key);
    H.mode = ["both", "arabic", "previous"].indexOf(edition);
    if (H.mode < 0) H.mode = 0;
    H.ref = /^[A-Za-z0-9.-]{1,32}$/.test(ref || "") ? ref : "";
  }
  if (!path && location.hash.startsWith("#discover"))
    history.replaceState(null, "", "#discover");
  if (!location.hash.startsWith("#discover"))
    history.pushState(null, "", "#discover");
  $("main").hidden = true;
  $("#discover").hidden = false;
  render();
  $("#discover").scrollTop = 0;
}
function closeDiscover(clear) {
  xCloseEmbed();
  X.open = false;
  $("#discover").hidden = true;
  $("main").hidden = false;
  if (clear)
    history.replaceState(null, "", location.pathname + location.search);
  document.title = "UmmahWave · Islamic Radio";
}
function xGo(i, f = -1) {
  if (i !== X.tab) xCloseEmbed();
  X.tab = i;
  syncFooter();
  X.book = -1;
  X.filter = f;
  if (i === 3) {
    X.surah = 0;
    X.tafsir = 4;
  }
  history.replaceState(null, "", "#discover/" + X.paths[i]);
  renderDiscover();
  $("#discover").scrollTop = 0;
}
const xLink = (url, title) =>
  `<a href="${encodeURI(url)}" class="flex" target="_blank" rel="noopener noreferrer">${ico("external-link")}${title}</a>`;
function localSource(action) {
  return btn("book-open", xSource(), action, "accent localSource", xSource());
}
function tafsirSource(j) {
  const r = xTracks[j];
  const publisher = r.archive || (r.i === 4 ? "MP3Quran" : "IslamHouse");
  const collection =
    r.i === 15
      ? r.archive
        ? t(
            "Grand Mosque lessons",
            "Cours de la Grande Mosquée",
            "دروس التفسير في المسجد الحرام",
          )
        : t(
            "Tafsir Hizb al-Mufassal",
            "Tafsir Hizb al-Mufassal",
            "تفسير حزب المفصل",
          )
      : xTabs()[3];
  const chapters = (r.chapters || [r.c])
    .map((c) => c + ". " + qName(c))
    .join(" · ");
  show(
    xSource(),
    `<strong>${xHost(r.i)}</strong><p>${collection} · ${publisher}</p><p>${qEsc(chapters)}</p><p dir="auto">${qEsc(r.n)}</p><small>${t("Lesson", "Leçon", "الدرس")} ${lessonNumber.get(r)}${r.d ? " · " + r.d : ""}</small>`,
  );
}
function hadithSource(j) {
  const [n, chain, ar, , , c, s] = H.data.rows[j],
    section = H.data.chapters[c],
    review = H.data.review?.[n];
  const edition =
    review?.location ||
    ["Hadith Unlocked", "Open Hadith", "Hadith API"][H.mode];
  show(
    xSource(),
    `<strong>${xBookName(X.book)} · <bdi>${qEsc(String(n))}</bdi></strong><p>${qEsc(edition)}</p><small dir="auto">${qEsc(section[0])}${s >= 0 ? " · " + qEsc(section[2][s][0]) : ""}</small><p lang="ar" dir="rtl" class="localArabic">${qEsc([chain, ar].filter(Boolean).join(" "))}</p>${review?.arabicOnly ? "<small>" + hArabicOnly() + "</small>" : ""}`,
  );
}
function hArabicOnly() {
  return t(
    "Arabic only. No verified English translation is available for this entry.",
    "Arabe uniquement. Aucune traduction anglaise vérifiée pour ce récit.",
    "النص العربي فقط. لا تتوفر ترجمة إنجليزية موثقة لهذه الرواية.",
  );
}
const xSource = () => t("Source", "Source", "المصدر");
function renderDiscover() {
  const tabs = xTabs(),
    i = X.tab;
  document.title = tabs[i] + " · UmmahWave";
  $("#discover").innerHTML =
    `<div class="lwrap"><div class="ltabs">${tabs.map((n, j) => btn(X.icons[j], n, `xGo(${j})`, i === j ? "selected" : "", n)).join("")}</div><div id="xBody"></div></div>`;
  let el = $("#discover .selected");
  el.parentNode.scrollLeft = el.offsetLeft - el.parentNode.offsetLeft - 30;
  if (i === 4 && location.hash === "#discover/hadith/sources")
    return sourcePage();
  if (i === 4)
    return X.book >= 0 ? xRead(X.book, H.ref || "", H.mode) : xBooks();
  if (i === 5) return xSchedule();
  if (i === 6) return xCommunity();
  let featured = read("xLast", ""),
    a = xTracks.find((r) => r.u === featured) || xTracks[0],
    resume = read("time" + a.u, 0);
  let hero =
    i === 0
      ? `<div class="lhero"><div class="xArt">${ico("headphones")}</div><div class="lsummary"><small>${resume ? t("CONTINUE LISTENING", "REPRENDRE", "تابع الاستماع") : t("FEATURED", "À DÉCOUVRIR", "مختارات")} · ${xHost(a.i)}</small><h2 dir="auto">${qEsc(a.n)}</h2><span>${a.i === 14 || a.i === 15 ? a.archive || "IslamHouse" : a.i === 4 ? "MP3Quran" : a.i === 3 ? "Supporting Yasir Qadhi" : a.i === 8 ? "سيرة الحبيب" : a.en ? saudiSource(a.i) : a.i >= 5 ? "Muslim Central" : "Yaqeen Institute"} · ${resume ? xTime(resume) : a.d || xTabs()[3]}</span></div>${xPlayButton(a)}</div>`
      : "";
  let heads = [
    t("Podcast channels", "Chaînes de podcasts", "قنوات البودكاست"),
    t("Lecture directory", "Répertoire de conférences", "دليل المحاضرات"),
    t("Life of the Prophet ﷺ", "La vie du Prophète ﷺ", "السيرة النبوية ﷺ"),
    tabs[3],
  ];
  let options =
    i === 3
      ? `<option value="0">${t("All Surahs", "Toutes les sourates", "كل السور")}</option>` +
        QBooks.filter((b) =>
          lessonFolders.has("tafsir-" + X.tafsir + "-" + b.id),
        )
          .map(
            (b) =>
              `<option value="${b.id}" ${X.surah === b.id ? "selected" : ""}>${b.id}. ${qName(b.id)}</option>`,
          )
          .join("")
      : [-1, -2, ...saudiScholars, 0, 1, 2, 3, 4, 5, 6, 7, 8]
          .map(
            (j) =>
              `<option value="${j}" ${X.filter === j ? "selected" : ""}>${j === -2 ? saudiName(j) : j === -1 ? t("All topics", "Tout", "الكل") : j === 3 || j === 4 ? tabs[j - 1] : xHost(j)}</option>`,
          )
          .join("");
  $("#xBody").innerHTML =
    hero +
    `<div class="xLine directoryHeading"><h2>${heads[i] || tabs[i]}</h2>${i === 2 || (i === 3 && X.tafsir === 4) ? xStation(i === 2 ? 21114 : 116) : ""}</div>` +
    (i === 1 ? saudiCards() : i === 3 ? tafsirCards() : "") +
    (i === 3 && X.tafsir === 15
      ? `<p class="fawzanNote">${t("Grand Mosque lessons · Surahs 1–4. Tafsir Hizb al-Mufassal · Surahs 49–114. Lessons covering several Surahs appear in each relevant folder and share one bookmark and listening position.", "Cours de la Grande Mosquée · Sourates 1 à 4. Tafsir Hizb al-Mufassal · Sourates 49 à 114. Les cours communs à plusieurs sourates figurent dans chaque dossier concerné avec un seul signet et une position de lecture commune.", "دروس المسجد الحرام · من الفاتحة إلى النساء. تفسير حزب المفصل · من سورة الحجرات إلى سورة الناس. يظهر الدرس المشترك في مجلد كل سورة يتناولها، مع إشارة مرجعية وموضع استماع مشتركين.")}</p>`
      : "") +
    (i === 7 ? xSavedBooks() : "") +
    `<div class="xTools">${[1, 3].includes(i) ? `<select aria-label="${tabs[i]}" onchange="${i === 3 ? "X.surah=+this.value;xRows();if(X.surah)document.querySelector('#xRows details')?.setAttribute('open','')" : "xChangeFilter(+this.value)"}">${options}</select>` : ""}<input type="search" id="xSearch" oninput="xRows()" placeholder="${i === 3 ? t("Surah name or number", "Nom ou numéro de sourate", "اسم السورة أو رقمها") : t("Search by title or speaker", "Titre ou intervenant", "ابحث بالعنوان أو المحاضر")}"><small id="xCount"></small></div><div id="xRows"></div>`;
  xRows();
  if (i === 2 && [3, 8].includes(X.filter)) {
    const folder = document.querySelector(
      '[data-group="host-' + X.filter + '"]',
    );
    if (folder) {
      folder.open = true;
      folder.parentElement.prepend(folder);
    }
  }
}
function seerahSearch(value) {
  return value.normalize("NFD").replace(/[̀-ًͯ-ٰٟـ]/g, "").toLowerCase();
}
function xRows() {
  let v = $("#xSearch").value.toLowerCase().trim(),
    saved = read("xSaved", []);

  let a = xTracks.filter(
    (r) =>
      (X.tab === 7
        ? saved.includes(r.u)
        : X.tab === 2
          ? r.i === 3 || r.i === 8
          : X.tab === 3
            ? r.i === X.tafsir
            : ((X.tab === 1 && r.i !== 14 && r.i !== 15) || r.i < 3) &&
              (X.filter === -2
                ? saudiScholars.includes(r.i)
                : X.filter === -1 || r.i === X.filter)) &&
      (X.tab === 3
        ? (r.chapters || [r.c]).some((c) => tafsirMatch(r, c, v))
        : r.en
          ? seerahSearch(
              [
                r.n,
                r.en,
                r.fr,
                xHost(r.i),
                "Saudi Arabia KSA السعودية Arabie saoudite",
                saudiAliases[r.i],
              ].join(" "),
            )
              .replace(/[\s-]/g, "")
              .includes(seerahSearch(v).replace(/[\s-]/g, ""))
          : r.i === 8
            ? seerahSearch(
                r.n + " سعيد الكملي سيرة الحبيب Saeed Said Kamali Kamly Saiid",
              ).includes(seerahSearch(v))
            : (r.n + " " + xHost(r.i) + " " + (r.c ? qName(r.c) : ""))
                .toLowerCase()
                .includes(v)),
  );
  X.list = a;
  $("#xCount").textContent =
    a.length +
    " " +
    (X.tab === 0
      ? t("episodes", "épisodes", "حلقة")
      : X.tab === 7
        ? t("saved", "enregistrés", "محفوظ")
        : t("lessons", "leçons", "درسًا"));
  const container = $("#xRows");
  if (!a.length) {
    container.innerHTML =
      "<p>" + t("No results", "Aucun résultat", "لا نتائج") + "</p>";
    return;
  }
  if (X.tab === 7) {
    container.innerHTML = a.map((r) => xLessonRow(r, false)).join("");
    return;
  }
  const matches = new Set(a);
  const open = new Set(
    [...container.querySelectorAll("details[open]")].map(
      (d) => d.dataset.group,
    ),
  );
  container.innerHTML = [...lessonFolders]
    .map(([key, tracks]) => {
      const chapter = tracks[0].chapters
        ? Number(key.split("-").pop())
        : tracks[0].c;
      const rows = tracks.filter(
        (r) => matches.has(r) && (!r.chapters || tafsirMatch(r, chapter, v)),
      );
      if (!rows.length) return "";
      const r = tracks[0],
        name = xHost(r.i);
      const title = r.c
        ? chapter + ". " + qName(chapter)
        : r.series
          ? xSeriesTitle(r)
          : r.i === 3 || r.i === 8
            ? X.tab === 2
              ? name
              : xTabs()[2]
            : name;
      const label =
        X.tab === 2
          ? r.i === 8
            ? t("Arabic", "Arabe", "العربية")
            : t("English", "Anglais", "الإنجليزية")
          : X.tab === 3
            ? xHost(r.i) +
              (r.archive === "Faqieh"
                ? " · " +
                  (chapter === 1
                    ? t("Overview", "Présentation", "تفسير إجمالي")
                    : t("Selected verses", "Versets choisis", "آيات مختارة"))
                : "")
            : X.tab === 0
              ? "Yaqeen Institute"
              : r.series || r.i === 3 || r.i === 8
                ? name
                : r.i === 4
                  ? xTabs()[3]
                  : r.i < 3
                    ? xTabs()[0]
                    : xTabs()[1];
      const count =
        rows.length === tracks.length
          ? tracks.length
          : rows.length + " / " + tracks.length;
      return `<details class="lessonFolder" data-group="${key}" ${open.has(key) || (v && rows.length < tracks.length) ? "open" : ""}>
      <summary><span class="folderIcon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 7V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z" fill="currentColor" fill-opacity=".12"/><path d="M2 9h20"/></svg></span>
      <span class="xText"><strong dir="auto">${qEsc(title)}</strong><small>${X.tab === 3 && !r.archive ? "" : qEsc(label) + " · "}${r.i < 3 ? t("Episodes", "Épisodes", "الحلقات") : t("Lessons", "Leçons", "الدروس")} <bdi>${count}</bdi></small></span><span class="folderArrow" aria-hidden="true"></span></summary>
      ${rows.map((r) => xLessonRow(r, true)).join("")}</details>`;
    })
    .join("");
}
const lessonFolders = new Map(),
  lessonNumber = new Map();
function lessonKey(r) {
  if (tafsirPaths[r.i]) return "tafsir-" + r.i + "-" + r.c;
  return r.series ? "series-" + r.series : "host-" + r.i;
}
for (const r of xTracks) {
  const key = lessonKey(r);
  if (!lessonFolders.has(key)) lessonFolders.set(key, []);
  const position = lessonFolders.get(key).push(r);
  lessonNumber.set(r, r.part || position);
  for (const c of r.chapters?.slice(1) || [])
    lessonFolders.set(lessonKey({ ...r, c }), [r]);
}
function xLessonRow(r, numbered) {
  const title =
    numbered && r.series
      ? r.n.replace(/^.*? · [0-9]+\/[0-9]+ · /, "")
      : numbered && r.i === 3
        ? r.n.replace(/^Seerah Part \d+\s*[-–:]?\s*/i, "")
        : numbered && r.i === 8
          ? r.n.replace(/^\d+ · /, "")
          : r.n;
  return `<article class="xRow">${numbered ? `<bdi class="lessonNumber">${lessonNumber.get(r)}</bdi>` : ""}${xPlayButton(r)}<div class="xText"><strong dir="auto">${qEsc(title)}</strong>${r.en && (!numbered || !r.series) ? t("<span>" + qEsc(r.en) + "</span>", "<span>" + qEsc(r.fr) + "</span>", "") : ""}<small>${numbered ? "" : xHost(r.i) + " · "}${r.i === 14 || r.i === 15 ? (r.chapters ? r.chapters.map(qName).join(" / ") : qName(r.c)) + " · " + (r.archive || "IslamHouse") + " · " + r.d : r.i === 4 ? qName(r.c) + " · MP3Quran" : (r.i === 3 ? "Supporting Yasir Qadhi" : r.i === 8 ? "سيرة الحبيب" : r.en ? saudiSource(r.i) : r.i >= 5 ? "Muslim Central" : "Yaqeen Institute") + " · " + r.d}${read("time" + r.u, 0) ? " · " + xTime(read("time" + r.u, 0)) : ""}</small></div>${xSave(r)}${X.tab === 3 ? localSource("tafsirSource(" + xTracks.indexOf(r) + ")") : ""}</article>`;
}
function xSave(r) {
  let on = read("xSaved", []).includes(r.u);
  return btn(
    "bookmark",
    on ? t("Remove", "Retirer", "إزالة") : t("Save", "Enregistrer", "حفظ"),
    `xToggle(${xTracks.indexOf(r)})`,
    on ? "xSaved accent" : "",
  );
}
function xToggle(j) {
  let u = xTracks[j].u,
    s = read("xSaved", []);
  store("xSaved", s.includes(u) ? s.filter((v) => v !== u) : [u, ...s]);
  if (X.open && $("#xRows")) xRows();
  player();
}
function xPlayButton(r) {
  let on = X.track === r && (!audio.paused || busy);
  return `<span data-play="${xTracks.indexOf(r)}">${btn(on ? "pause" : "play", on ? "Pause" : t("Play", "Écouter", "تشغيل"), `xPlay(${xTracks.indexOf(r)})`, "circle primary")}</span>`;
}
function xSync() {
  if (!X.open) return;
  for (let e of document.querySelectorAll("[data-play]")) {
    let r = xTracks[+e.dataset.play],
      on = r === X.track && (!audio.paused || busy);
    if (e.dataset.on !== String(on)) {
      e.firstChild.innerHTML = ico(on ? "pause" : "play");
      e.dataset.on = on;
      e.firstChild.title = on ? "Pause" : t("Play", "Écouter", "تشغيل");
      e.firstChild.setAttribute("aria-label", e.firstChild.title);
    }
  }
  for (let e of document.querySelectorAll("[data-xstation]"))
    e.innerHTML = action(find(+e.dataset.xstation));
}
function xStation(id) {
  let s = find(id);
  return `<div class="xRadio">${s.n}<span data-xstation="${id}">${action(s)}</span></div>`;
}
function xTime(n) {
  return Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
}
function xLeave() {
  xCloseEmbed();
  if (!X.track) return;
  xRemember();
  X.track = null;
  audio.onloadedmetadata = null;
  audio.ontimeupdate = null;
}
function xRemember() {
  if (X.track && audio.currentTime > 0)
    store("time" + X.track.u, audio.ended ? 0 : Math.floor(audio.currentTime));
}
function xPlay(j, advance = false) {
  let r = xTracks[j];
  if (!r) return;
  if (X.track === r && !failed && audio.src) {
    if (!audio.paused) {
      busy = false;
      audio.pause();
      xRemember();
      player();
      return;
    }
    let token = attempt;
    audio.play().catch(() => {
      if (token === attempt) errorState();
    });
    return;
  }

  xCloseEmbed();
  if (!advance) {
    const folder = lessonFolders.get(lessonKey(r));
    X.queue =
      X.tab === 7 && X.list?.includes(r)
        ? folder.filter((item) => X.list.includes(item))
        : folder;
  }
  cancelRun();
  xLeave();
  let token = ++attempt;
  busy = true;
  failed = false;
  Q.track = null;
  releaseLive();
  X.track = r;
  store("xLast", r.u);
  audio.src = r.u;
  audio.onloadedmetadata = () => {
    if (token === attempt) {
      let n = read("time" + r.u, 0);
      if (n > 0 && n < audio.duration - 2) audio.currentTime = n;
    }
  };
  audio.ontimeupdate = () => {
    if (token !== attempt) return;
    let el = $("#xSeek");
    if (el && Number.isFinite(audio.duration)) {
      el.max = audio.duration;
      el.value = audio.currentTime;
      $("#xTime").textContent =
        xTime(audio.currentTime) + " / " + xTime(audio.duration);
    }
    if (Math.floor(audio.currentTime) % 4 === 0) xRemember();
  };
  player();
  rows();
  audio.play().catch(() => {
    if (token === attempt && !failed && !audio.paused) errorState();
    else if (token === attempt && busy) errorState();
  });
}
function xFinish() {
  store("time" + X.track.u, 0);
  busy = false;
  player();
}
function xStep(d) {
  let a = X.queue,
    i = a.indexOf(X.track);
  if (a.length > 1)
    xPlay(xTracks.indexOf(a[(i + d + a.length) % a.length]), true);
  else audio.currentTime = Math.max(0, audio.currentTime + d * 15);
}
function xFooter() {
  let r = X.track,
    on = !audio.paused || busy;
  return (
    `<div class="xFoot"><button dir="auto" onclick="location.hash='#discover/'+(X.track.i===8?'seerah/kamali':X.track.i===3?'seerah/qadhi':tafsirPaths[X.track.i]?'tafsir/'+tafsirPaths[X.track.i]:X.track.i>=5?'lectures':'podcasts')">${r.i === 14 || (r.i === 15 && !r.chapters) ? qName(r.c) + " · " + r.part + " · " : ""}${qEsc(r.n)}</button><small id="xTime">${failed ? t("Retry", "Réessayer", "إعادة المحاولة") : xHost(r.i)}</small><input dir="ltr" id="xSeek" type="range" min="0" max="${audio.duration || 1}" value="${audio.currentTime}" aria-label="Seek" oninput="if(Number.isFinite(audio.duration))audio.currentTime=+this.value"></div></div><div class="flex transport">` +
    btn("skip-back", "Previous", "step(-1)") +
    btn(
      failed ? "refresh-cw" : on ? "pause" : "play",
      on ? "Pause" : "Play",
      `xPlay(${xTracks.indexOf(r)},true)`,
      "circle primary",
    )
  );
}
const xTitles = [
  ["bukhari", "Sahih al-Bukhari", "صحيح البخاري", 6638],
  ["muslim", "Sahih Muslim", "صحيح مسلم", 4930],
  ["abu-daud", "Sunan Abi Dawud", "سنن أبي داود", 4419],
  ["tirmidzi", "Jamiʿ al-Tirmidhi", "جامع الترمذي", 3625],
  ["nasai", "Sunan al-Nasa’i", "سنن النسائي", 5364],
  ["ibnu-majah", "Sunan Ibn Majah", "سنن ابن ماجه", 4285],
  ["malik", "Muwatta Malik", "موطأ مالك", 1587],
  ["ahmad", "Musnad Ahmad", "مسند أحمد", 4305],
  ["darimi", "Sunan al-Darimi", "سنن الدارمي", 2949],
];
const xBookName = (i) => xTitles[i][lang === "ar" ? 2 : 1];
const H = {
  mode: 0,
  part: -1,
  sub: -1,
  page: 0,
  view: "both",
  data: null,
  key: "",
  token: 0,
};
const hIndex = () => t("Index", "Sommaire", "الفهرس"),
  hBack = () => t("All books", "Tous les livres", "كل الكتب"),
  hPairs = () =>
    t("Arabic & English", "Arabe et anglais", "العربية والإنجليزية"),
  hMode = () => [
    hPairs(),
    t("Arabic edition", "Édition arabe", "النسخة العربية"),
    t("Previous edition", "Ancienne édition", "النسخة السابقة"),
  ],
  hGap = () => t("Coverage", "Couverture", "التغطية");
function xBooks() {
 $("#xBody").innerHTML=`<div class="xLine"><h2>${hMode()[1]}</h2>${sourceLink()}</div><div class="xGrid">${HIndex.map((b,i)=>`<button class="xCard hBook" onclick="xRead(${i})"><i>${ico("book-marked")}</i><span>${xBookName(i)}<small>${b.name}</small><small>${b.alt.toLocaleString(lang)} ${t("records","entrées","سجل")}</small></span></button>`).join("")}</div>`+xSavedBooks();
}
function xSavedBooks() {
  let a = read("hSaved", []).concat(
    read("xHadith", []).map(([i, n]) => [i, String(n), 2]),
  );
  H.saves = a;
  return a.length
    ? `<h3>${xTabs()[4]} · ${xTabs()[7]}</h3><div class="xTools">${a.map(([i, n, m], j) => btn("bookmark", xBookName(i), `hSaved(${j})`, "btn", xBookName(i) + " · " + qEsc(String(n)) + " · " + hMode()[m])).join("")}</div>`
    : "";
}
function hSaved(j) {
  let [i, n, m] = H.saves[j];
  xGo(4);
  xRead(i, n, m);
}
function hNorm(v) {
  return v
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670ـ\u06d6-\u06ed]/g, "")
    .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
function hSafe() {
  return X.open && X.book >= 0 && $("#hPanel");
}
function hUrl(i, n = "", mode = 0) {
  return (
    "#discover/hadith/" +
    HIndex[i].key +
    "/" +
    ["both", "arabic", "previous"][mode] +
    (n ? "/" + n : "")
  );
}
async function xRead(i, n = "", mode = 1) {
  mode=1;
  history.replaceState(null, "", hUrl(i, n, mode));
  let token = ++H.token,
    k = i + "-" + mode,
    body = $("#xBody"),
    b = HIndex[i];
  X.book = i;
  Object.assign(H, {
    mode,
    page: 0,
    part: -1,
    sub: -1,
    gaps: false,
    ref: n,
    view: "both",
  });
  $("#discover").scrollTop = 0;
  body.innerHTML = `<div class="readerLinks">${btn("arrow-left", hBack(), "xGo(4)", "btn", hBack())}${sourceLink()}</div><div class="readerTitle"><h1>${xBookName(i)}</h1><small>${["Hadith Unlocked", "Open Hadith", "Hadith API"][mode]}</small></div><div id="hPanel"><p role="status">${t("Loading the index…", "Chargement de l’index…", "جار تحميل الفهرس…")}</p></div>`;
  try {
    if (H.key !== k) {
      let res=await fetch("arabic-"+i+".js");
      if (!res.ok) throw Error();
      let data = await res.json();
      if (!hSafe() || token !== H.token) return;
      if (mode === 2)
        data = {
          rows: data.map(([j, v]) => [String(j), "", v, "", "", 0, -1]),
          chapters: [[hMode()[2], 0, []]],
          stats: { missing: [], exceptions: [] },
        };
      if (mode === 0) hApply(data, i);
      if (mode === 1 && i === 7) {
        data.review = {};
        for (let row of data.rows) {
          let v = HReview["7:" + row[0]];
          if (v && !v.arabic) data.review[row[0]] = v;
          if (v?.type === "group")
            data.review[row[0]] = { ...v, arabicOnly: false };
        }
      }
      H.data = data;
      H.key = k;
      H.search = [];
    }
    if (!hSafe() || token !== H.token) return;
    let { chapters, rows, stats } = H.data;
    $("#hPanel").innerHTML =
      `<div class="hSummary"><b>${rows.length.toLocaleString(lang)} ${t("records", "entrées", "سجل")}</b> · ${mode === 0 ? stats.paired.toLocaleString(lang) + " " + t("original pairs", "paires originales", "نصوص ثنائية أصلية") + hReviewSummary(i) : mode === 1 ? b.name : hMode()[2]}${mode < 2 ? btn("list", hGap(), "hCoverage()", "accent", hGap()) : ""}</div><div class="xTools hSearch"><input type="search" id="xQuery" dir="auto" oninput="hQuery()" placeholder="${t("Reference, Arabic or English", "Référence, arabe ou anglais", "الرقم أو النص العربي أو الإنجليزي")}">${mode === 0 ? `<select aria-label="${hPairs()}" onchange="H.view=this.value;hRender()"><option value="both">${hPairs()}</option><option value="ar">العربية</option><option value="en">English</option></select>` : ""}${btn("refresh-cw", t("Reset", "Réinitialiser", "إعادة ضبط"), "hReset()", "btn")}</div><div class="hLayout"><details class="hContents" ${matchMedia("(min-width:781px)").matches ? "open" : ""}><summary class="xLine"><strong>${hIndex()}</strong><small>${chapters.length}</small></summary><input type="search" dir="auto" id="hFind" placeholder="${i === 7 ? t("Find a narrator", "Chercher un narrateur", "ابحث عن راوٍ") : t("Find a chapter", "Chercher un chapitre", "ابحث عن باب")}" oninput="hContents()"><div id="hItems"></div></details><div id="xRecords"></div></div>`;
    $("#xQuery").value = n;
    hContents();
    hRender();
  } catch (e) {
    if (hSafe() && token === H.token)
      $("#hPanel").innerHTML =
        `<p>${t("Edition unavailable. The first download may take a few minutes.", "Édition indisponible. Le téléchargement initial peut prendre quelques minutes.", "النسخة غير متاحة. قد يستغرق التنزيل الأول بضع دقائق.")}</p>` +
        btn(
          "refresh-cw",
          "Retry",
          `xRead(${i},'',${mode})`,
          "btn",
          t("Retry", "Réessayer", "إعادة المحاولة"),
        );
  }
}
function hContents() {
  let { chapters, rows } = H.data,
    v = hNorm($("#hFind").value);
  let out = `<button class="${H.part < 0 ? "active" : ""}" onclick="hPick(-1)">${t("All sections", "Toutes les sections", "جميع الأقسام")}<small>${rows.length}</small></button>`;
  chapters.forEach(([title, start, list], p) => {
    let end = chapters[p + 1]?.[1] ?? rows.length,
      match = hNorm(title).includes(v);
    let items = list
      .map(([s, j], k) => [s, j, k])
      .filter(([s, j]) => !v || hNorm(s).includes(v));
    if (!match && !items.length) return;
    out += `<button class="${p === H.part ? "active" : ""}" onclick="hPick(${p})"><span dir="auto">${p + 1}. ${qEsc(title)}</span><small>${end - start}</small></button>`;
    if (p === H.part || v)
      out += items
        .map(
          ([s, j, k]) =>
            `<button class="hSub ${p === H.part && k === H.sub ? "active" : ""}" onclick="hPick(${p},${k})"><span dir="auto">${qEsc(s)}</span><small>${rows[j][0]}</small></button>`,
        )
        .join("");
  });
  $("#hItems").innerHTML = out;
}
function hPick(p, k = -1) {
  history.replaceState(null, "", hUrl(X.book, "", H.mode));
  Object.assign(H, { part: p, sub: k, page: 0, ref: "", gaps: false });
  $("#xQuery").value = "";
  $("#hFind").value = "";
  hContents();
  hRender();
  let selected =
    $("#hItems .active:last-of-type") ||
    [...document.querySelectorAll("#hItems .active")].at(-1);
  if (selected) $("#hItems").scrollTop = selected.offsetTop - 10;
  hTop();
}
function hReset() {
  hPick(-1);
}
function hQuery() {
  history.replaceState(null, "", hUrl(X.book, "", H.mode));
  H.ref = "";
  H.page = 0;
  H.gaps = false;
  clearTimeout(H.wait);
  H.wait = setTimeout(() => {
    if (hSafe() && $("#xQuery")) hRender();
  }, 180);
}
function hTop() {
  if (matchMedia("(max-width:780px)").matches && $(".hContents"))
    $(".hContents").open = false;
  $("#xRecords").scrollIntoView({ block: "start" });
}
function hReviewed(i) {
  return Object.entries(HReview)
    .filter(([key]) => key.startsWith(i + ":"))
    .map(([, v]) => v);
}
function hReviewSummary(i) {
  let a = hReviewed(i),
    g = a.filter((x) => !x.arabic).length;
  if (!a.length) return "";
  return `<span class="reviewSummary">${a.length} ${t("entries with notes", "entrées annotées", "سجلات مع ملاحظات")} · ${g} ${t("notes only", "notes seules", "ملاحظات فقط")}</span>`;
}
function hApply(data, i) {
  data.review = {};
  for (let row of data.rows) {
    let v = HReview[i + ":" + row[0]];
    if (!v || (row[2] && row[4])) continue;
    if (i === 7 && row[0] === "19445") {
      const target = data.rows.find((a) => a[0] === "19446");
      if (target) v = { ...v, arabic: target[1] + " " + target[2] };
    }
    let pair =
      v.type === "alias" || (v.type === "group" && !v.arabicOnly)
        ? data.rows.find((x) => x[0] === String(v.related))
        : null;
    let en = v.arabicOnly ? "" : pair?.[4] || row[4];
    if (i === 6 && row[0] === "27-17")
      en = en
        .replace("the paternal grandfather", "the maternal grandfather")
        .replace("citydoing", "city doing");
    data.review[row[0]] = v;
    if (v.arabic) {
      row[1] = "";
      row[2] = v.arabic;
      row[3] = "";
      row[4] = en;
    }
  }
}
function hNotice(n, v) {
  if (!v) return "";
  let name =
    v.type === "note"
      ? t("Editorial omission", "Omission éditoriale", "حذف تحريري")
      : v.type === "skip"
        ? t("Numbering gap", "Numérotation discontinue", "فجوة في الترقيم")
        : v.type === "group" || v.type === "alias"
          ? t("Shared reference", "Référence commune", "إحالة مشتركة")
          : t(
              "Alternate Arabic source",
              "Autre source arabe",
              "مصدر عربي مقابل",
            );
  let other = v.related && H.data.rows.some((x) => x[0] === String(v.related));
  let target = other ? v.related : v.type === "group" ? v.related : null;
  let jump = (x) =>
    `<a class="accent" href="${hUrl(X.book, String(x), 0)}">${xBookName(X.book)} · ${x}</a>`;
  return `<div class="reviewNote"><b>${name}</b> · ${qEsc(v.location)}${v.note ? `<div dir="auto">${qEsc(lang === "ar" && v.arNote ? v.arNote : v.note)}</div>` : ""}${other ? jump(target) : v.type === "skip" ? jump(Number(n) - 1) + " · " + jump(Number(n) + 1) : ""}</div>`;
}

function hCoverage() {
  let { stats: s, rows } = H.data;
  show(
    hGap(),
    `<div class="hAudit">${H.mode === 0 ? hReviewSummary(X.book) : ""}<h3>${xBookName(X.book)} · ${rows.length}</h3><p>${t("The counts check text fields, not translation accuracy. Editions group reports differently. Compare the Arabic before citing.", "Le décompte vérifie la présence des textes. Le regroupement varie selon les éditions. Vérifiez l’arabe avant de citer.", "الأعداد تدل على وجود النص لا على دقة الترجمة. يختلف جمع الروايات بين الطبعات. راجع العربية قبل الاقتباس.")}</p><b>${t("Source records flagged", "Entrées signalées dans la source", "السجلات التي رُصدت في المصدر")} · ${s.exceptions.length}</b>${s.exceptions.length ? btn("list", hGap(), "modal.close();hReset();H.gaps=true;hRender()", "btn", t("Inspect these entries", "Voir les entrées", "عرض السجلات")) : ""}${s.missing.length ? `<p>${t("No standalone number. Some may be grouped with adjacent reports.", "Numéros sans entrée autonome, parfois regroupés.", "أرقام بلا سجل مستقل، قد تندرج في روايات مجاورة.")}<br>${s.missing.join(", ")}</p>` : ""}<p>${t("Bookmarks keep their original edition.", "Les favoris conservent leur édition.", "تحتفظ الإشارات بنسختها الأصلية.")}</p></div>`,
  );
}
function hCompare(n) {
  let item = HCompare[X.book + ":" + n];
  if (!item) return "";
  return (
    '<details class="hCompare"><summary>' +
    t(
      "Compare Arabic from a separate edition",
      "Comparer une autre édition arabe",
      "مقارنة مع نسخة عربية أخرى",
    ) +
    " · " +
    item[0] +
    '</summary><small dir="rtl">' +
    qEsc(HIndex[X.book].name) +
    '</small><p lang="ar" dir="rtl">' +
    qEsc(item[1]) +
    "</p>" +
    btn(
      "book-open",
      hMode()[1],
      "xRead(" + X.book + ",'" + item[0] + "',1)",
      "accent",
      hMode()[1],
    ) +
    "</details>"
  );
}
function hRender() {
  let { rows, chapters } = H.data,
    query = $("#xQuery")
      .value.trim()
      .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632),
    v = hNorm(query),
    num = /^(?:ir|u)?\d+[\w.-]*$/i.test(query),
    m = H.mode;
  let hits = [];
  rows.forEach((r, j) => {
    if ((H.part >= 0 && H.part !== r[5]) || (H.sub >= 0 && H.sub !== r[6]))
      return;
    if (H.gaps && !H.data.stats.exceptions.includes(r[0])) return;
    if (H.ref) {
      if (
        r[0] !== H.ref &&
        !(
          m === 0 &&
          X.book === 7 &&
          H.ref === "9937" &&
          r[0] === "9936" &&
          !H.data.rows.some((z) => z[0] === "9937")
        )
      )
        return;
    } else if (num) {
      if (
        r[0].toLowerCase() !== query.toLowerCase() &&
        !(m === 0 && X.book === 7 && query === "9937" && r[0] === "9936") &&
        (!/^\d+$/.test(query) ||
          (parseInt(r[0]) !== +query &&
            !r[7]?.includes(+query) &&
            r[8] !== query))
      )
        return;
    } else if (v) {
      H.search[j] ??= hNorm(r.slice(1, 5).join(" "));
      if (!H.search[j].includes(v)) return;
    }
    hits.push(j);
  });
  H.hits = hits;
  let saved =
    m === 2
      ? read("xHadith", []).map(([i, n]) => [i, String(n), 2])
      : read("hSaved", []);
  let pages = Math.ceil(hits.length / 8),
    p = H.page;
  let pager = `<div class="xLine hPager"><small id="xTotal">${hits.length} ${hits.length === 1 ? t("result", "résultat", "نتيجة") : t("results", "résultats", "نتيجة")}</small>${p ? btn("skip-back", "Previous", `hPage(${p - 1})`, "btn") : ""}${pages > 1 ? `<form onsubmit="event.preventDefault();hPage(+this.elements[0].value-1)"><input type="number" min="1" max="${pages}" value="${p + 1}" required aria-label="Page"> / ${pages}</form>` : ""}${p + 1 < pages ? btn("skip-forward", "Next", `hPage(${p + 1})`, "btn") : ""}</div>`;
  let html = hits
    .slice(p * 8, p * 8 + 8)
    .map((j) => {
      let [n, chain, ar, enChain, en, c, s] = rows[j],
        on = saved.some(([i, id, e]) => i === X.book && id === n && m === e),
        section = chapters[c],
        review = H.data.review?.[n];
      let miss = review?.arabicOnly
        ? hArabicOnly()
        : t(
            "Text unavailable in this edition",
            "Texte absent de cette édition",
            "النص غير متاح في هذه النسخة",
          );
      return `<article class="xRecord"><div class="xLine"><a class="hRef" href="${hUrl(X.book, n, m)}"><strong>${xBookName(X.book)} · <bdi>${n}</bdi></strong></a>${btn("bookmark", on ? t("Remove", "Retirer", "إزالة") : t("Save", "Enregistrer", "حفظ"), `hMark(${j},this)`, on ? "xSaved accent" : "")}</div><small dir="auto">${qEsc(section[0])}${s >= 0 ? " · " + qEsc(section[2][s][0]) : ""}</small>${hNotice(n, review)}${!review?.arabic && review ? "" : H.view !== "en" || review?.arabicOnly ? `<p lang="ar" dir="rtl">${chain ? qEsc(chain) + " " : ""}${ar ? qEsc(ar) : `<small>${miss}</small>`}</p>` : ""}${m === 0 && H.view !== "ar" && (!review || review.arabic) ? `<div class="hEnglish" dir="ltr" lang="en">${enChain ? `<small>${qEsc(enChain)}</small>` : ""}${en ? qEsc(en) : `<small>${miss}</small>`}</div>` : ""}<div class="xLine">${localSource("hadithSource(" + j + ")")}</div>${m === 0 && !review && (!ar || !en) ? hCompare(n) : ""}</article>`;
    })
    .join("");
  $("#xRecords").innerHTML =
    pager +
    (html ||
      (m === 1 &&
      num &&
      X.book === 7 &&
      H.part === -1 &&
      HReview["7:" + query]?.arabic
        ? '<article class="xRecord"><strong>Musnad Ahmad · ' +
          query +
          "</strong>" +
          hNotice(query, { ...HReview["7:" + query], arabicOnly: false }) +
          '<p lang="ar" dir="rtl">' +
          qEsc(HReview["7:" + query].arabic) +
          '</p><a href="' +
          hUrl(7, query, 0) +
          '">' +
          hPairs() +
          "</a></article>"
        : "") ||
      (m === 0 && num ? hCompare(query) : "") ||
      `<p>${t("No match in this selection.", "Aucun résultat dans cette sélection.", "لا نتائج في هذا الاختيار.")}</p>`) +
    (hits.length > 8 ? pager.replace('id="xTotal"', "") : "");
}
function hPage(p) {
  if (p < 0 || p * 8 >= H.hits.length) return;
  H.page = p;
  hRender();
  hTop();
}
function hMark(j, el) {
  let n = H.data.rows[j][0],
    m = H.mode,
    k = m === 2 ? "xHadith" : "hSaved",
    saved = read(k, []),
    next = saved.filter(
      ([i, id, e]) => i !== X.book || String(id) !== n || (m !== 2 && m !== e),
    ),
    on = next.length === saved.length;
  if (on) next.unshift(m === 2 ? [X.book, +n] : [X.book, n, m]);
  store(k, next);
  el.classList.toggle("xSaved", on);
  el.classList.toggle("accent", on);
  el.title = on
    ? t("Remove", "Retirer", "إزالة")
    : t("Save", "Enregistrer", "حفظ");
  el.setAttribute("aria-label", el.title);
}

function xSchedule() {
  let uk = X.station === 1,
    id = uk ? 500054 : 500050,
    tz = uk ? "Europe/London" : "Africa/Johannesburg",
    url = uk
      ? "https://voiceofislam.co.uk/show-schedule/"
      : "https://radioislam.org.za/a/programme-schedule/";
  let now = new Date(),
    today = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(
      now.toLocaleString("en-GB", { weekday: "short", timeZone: tz }),
    ),
    d = X.day < 0 ? today : X.day,
    clock = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: tz,
    });
  let a = uk
    ? xGuide[d]
    : d < 5
      ? [
          ["04:00", "Thikr Programme"],
          ["05:00", "The Early Breakfast"],
          ["06:05", "Sabaahul Muslim"],
          ["06:30", "Surah Yaseen"],
          ["07:15", "Hadeeth"],
          ["07:35", "Quran commentary"],
          [
            "09:05",
            [
              "Book & Beyond",
              "Skills for Success",
              "Love your Kids",
              "The Social Programme",
              "Nikah Notices & Sahaba Profiles",
            ][d],
          ],
          [
            "10:05",
            [
              "What We Want",
              "Living the Legacy",
              "New Horizons",
              "Household Express",
              "Juz / Para a day",
            ][d],
          ],
          ["11:05", "Safeera On Air"],
          d === 4 ? ["11:15", "Live Khutba & Jumuah"] : ["12:05", "Juz a Day"],
          ["14:05", "Hayaatan Tayyibah"],
          ["15:05", "The Afternoon Mix"],
          ["16:05", "Your World Today"],
          [
            "21:05",
            [
              "Q & A",
              "Golden Advices",
              "The Insight",
              "Ulama Profiles",
              "The Seerah Programme",
            ][d],
          ],
          ["22:05", "Highlights"],
        ]
      : [
          ["03:30", "Quran Recitation"],
          ["06:00", d === 5 ? "Weekend Breakfast" : "Ml Tariq Terezo"],
          ["07:05", d === 5 ? "Wildlife & Fishing" : "Sunday Splash"],
          ["09:05", d === 5 ? "The Marriage Programme" : "Sunday Splash"],
          ["10:05", d === 5 ? "Youth Talk" : "Ml Habib Bobat"],
          ["11:05", d === 5 ? "The BIG Picture" : "Safeera On Air"],
        ];
  let next = d === today ? a.findIndex(([h]) => h > clock) : -1;
  $("#xBody").innerHTML =
    `<div class="xLine"><h2>${xTabs()[5]}</h2>${xLink(url, t("Official guide", "Grille officielle", "الجدول الرسمي"))}</div><div class="xTools">${[500050, 500054].map((j, i) => btn("radio", find(j).n, `X.station=${i};X.day=-1;xSchedule()`, "btn " + (i === X.station ? "primary" : ""), find(j).n)).join("")}</div><div class="xLine">${xStation(id)}<small>${tz} · ${clock}</small></div><div class="xTools">${Array.from(
      { length: 7 },
      (_, j) => {
        let n = new Date(2026, 0, 5 + j).toLocaleDateString(lang, {
          weekday: "short",
        });
        return btn(
          "",
          n,
          `X.day=${j};xSchedule()`,
          "btn " + (j === d ? "primary" : ""),
          n,
        );
      },
    ).join(
      "",
    )}</div><p>${t("Schedule snapshot · Selected starts in station time. Check the official guide for changes.", "Sélection en heure locale de la radio. Vérifiez la grille officielle.", "مواعيد مختارة بتوقيت المحطة. راجع الجدول الرسمي للتحديثات.")}</p>` +
    a
      .map(
        ([h, s], i) =>
          `<article class="xRow ${next === i ? "active" : ""}"><strong dir="ltr" class="accent">${h}</strong>${qEsc(s)}${i === next ? `<small>${t("Next listed", "À suivre", "التالي")}</small>` : ""}</article>`,
      )
      .join("");
}
function xCommunity() {
  let n = t(
    "Recommend a podcast or lecture",
    "Suggérer un podcast ou une conférence",
    "اقترح بودكاست أو محاضرة",
  );
  let hot = stations
    .filter((s) => counts[s.id] > 0)
    .sort((a, b) => counts[b.id] - counts[a.id])
    .slice(0, 6);
  $("#xBody").innerHTML =
    `<div class="lhero"><div class="xArt">${ico("users")}</div><div class="lsummary"><h2>${xTabs()[6]}</h2><span>${t("Suggestions go to the site owner for private review.", "Les suggestions sont examinées en privé par le responsable.", "تصل الاقتراحات إلى صاحب الموقع للمراجعة الخاصة.")}</span></div></div><div class="xGrid">${[n, forms()[1], forms()[2], forms()[0]].map((s, i) => btn(["podcast", "radio", "flag", "mail"][i], s, i ? `feedbackForm(${i % 3})` : "xRecommend()", "xCard", s)).join("")}</div>${sourceLink()}<h3>${t("Most played on this browser", "Les plus écoutées dans ce navigateur", "الأكثر استماعًا على هذا المتصفح")}</h3>` +
    (hot
      .map(
        (s) =>
          `<article class="xRow">${xStation(s.id)}<small>${counts[s.id]} ×</small></article>`,
      )
      .join("") ||
      t(
        "Play a radio station to start the list.",
        "Écoutez une radio pour commencer.",
        "استمع لمحطة لبدء القائمة.",
      ));
}
function xRecommend() {
  show(
    t("Recommend audio", "Suggérer un audio", "اقترح تسجيلاً"),
    `<form onsubmit="submitForm(event,3,0)"><select name="type">${xTabs()
      .slice(0, 5)
      .map((s) => `<option>${s}</option>`)
      .join(
        "",
      )}</select><input type="url" name="source" maxlength="650" placeholder="https://" required><textarea name="message" maxlength="2000" required placeholder="${t("Title, speaker and reason for recommending", "Titre, intervenant et raison", "العنوان والمحاضر وسبب الاقتراح")}"></textarea><button class="btn primary">${ico("send")}${t("Send", "Envoyer", "إرسال")}</button><small></small></form>`,
  );
}

function xCloseEmbed() {
  $("#podcastDock")?.remove();
}
function sourceTitle() {
  return t(
    "Sources & Translation Methodology",
    "Sources et méthode de traduction",
    "المصادر ومنهجية الترجمة",
  );
}
function sourceLink() {
  return `<a class="methodLink" href="#discover/hadith/sources">${ico("book-open")}${sourceTitle()}</a>`;
}
function sourcePage() {
  H.token++;
  document.title = sourceTitle() + " · UmmahWave";
  const groups = [
    [
      t("Close parallels", "Récits très proches", "روايات متقاربة"),
      [
        2631, 2888, 3667, 5632, 14341, 15863, 16152, 16662, 17338, 18842, 19942,
        21036, 23000, 24004, 25195, 26106, 26404,
      ],
    ],
    [
      t("Partial parallels", "Concordances partielles", "توافق جزئي"),
      [
        8420, 8571, 9936, 11020, 11073, 11230, 13350, 15281, 15329, 15403,
        15414, 15482, 15798, 16100, 16346, 16513, 16557, 17835, 18028, 20889,
        21730, 22294, 22498, 22670, 699,
      ],
    ],
    [
      t("Disputed wording", "Divergences de formulation", "اختلاف في اللفظ"),
      [2035, 4743, 13549],
    ],
    [
      t("Unresolved", "Cas non résolus", "حالات لم تُحسم"),
      [4344, 11781, 15966, 16577, 17461, 22793, 23654, 675],
    ],
  ];
  const refs = groups
    .map(
      ([name, nums]) =>
        `<details><summary>${name} · ${nums.length.toLocaleString(lang)}</summary>${[
          7, 8,
        ]
          .map((i) => {
            let links = nums
              .filter((n) => HReview[i + ":" + n]?.arabicOnly)
              .map(
                (n) =>
                  `<a class="methodRef" href="${hUrl(i, n)}"><bdi>${n === 9936 ? "9936–9937" : n}</bdi></a>`,
              )
              .join("");
            return links
              ? `<h4>${xBookName(i)}</h4><div class="methodLinks">${links}</div>`
              : "";
          })
          .join("")}</details>`,
    )
    .join("");
  const card = (title, body, links = [], extra = "") =>
    `<section class="methodCard"><h3>${title}</h3><p>${body}</p>${links.length ? `<div class="methodLinks">${links.map(([, label]) => "<span class=methodRef>" + qEsc(label) + "</span>").join("")}</div>` : ""}${extra}</section>`;
  $("#xBody").innerHTML =
    `<div class="methods"><a class="methodLink" href="#discover/hadith">${ico("library")}${hBack()}</a>
 <div class="lhero"><div class="xArt">${ico("book-open")}</div><div class="lsummary"><small>UmmahWave</small><h2>${sourceTitle()}</h2><span>${t("Where our texts come from, how we check translations and how to suggest a correction.", "Origine des textes, vérification des traductions et proposition de corrections.", "مصادر النصوص وطرق مراجعة الترجمات وكيفية اقتراح تصحيح.")}</span></div></div>` +
    card(
      t(
        "The nine Hadith collections",
        "Les neuf recueils de hadiths",
        "كتب الحديث التسعة",
      ),
      t(
        "Arabic texts and numbering come from Open Hadith.","Textes arabes et numérotation d’Open Hadith.","النصوص العربية والترقيم من Open Hadith."),[["https://github.com/samt-qa/open-hadith-data","Open Hadith"]]) + card(t("Quran text and audio",
        "Texte et audio du Coran",
        "نص القرآن والتلاوات",
      ),
      t(
        "The Arabic text comes from Tanzil via Quran JSON. QuranEnc provides translations of the meanings in six languages. The English translation is by Noor International Center, version 1.1.2. Recitations stream from Islamic Network, MP3Quran, Quran Central, SurahQuran, Way2Quran and eTilawa’s archive listings.",
        "Le texte arabe provient de Tanzil via Quran JSON. QuranEnc fournit les traductions du sens en six langues, dont celle de Rachid Maach en français, version 1.0.3. Les récitations proviennent d’Islamic Network, de MP3Quran, de Quran Central, de SurahQuran, de Way2Quran et des archives référencées par eTilawa.",
        "النص العربي من تنزيل عبر Quran JSON. ترجمات المعاني بست لغات من موسوعة القرآن الكريم، ومنها الترجمة الإنجليزية لمركز نور إنترناشيونال، الإصدار 1.1.2. التلاوات من Islamic Network وMP3Quran وQuran Central وSurahQuran وWay2Quran وأرشيف التلاوة.",
      ),
      [
        ["https://tanzil.net/", "Tanzil"],
        ["https://quran-json.risanb.com/", "Quran JSON"],
        ["https://quranenc.com/", "QuranEnc"],
        ["https://alquran.cloud/", "AlQuran Cloud"],
        ["https://www.mp3quran.net/", "MP3Quran"],
        ["https://qurancentral.com/audio", "Quran Central"],
        ["https://etilawa.com/reciters/muhammad-karim-rajeh/", "eTilawa"],
        ["https://surahquran.com/quran-mp3-qari-55.html", "SurahQuran"],
        ["https://way2quran.com/", "Way2Quran"],
      ],
    ) +
    card(
      t(
        "Tafsir by Ibn Uthaymeen",
        "Tafsir d’Ibn Outhaymine",
        "تفسير ابن عثيمين",
      ),
      t(
        "Ibn Uthaymeen’s official Tafsir index lists lessons for 74 Surahs. Some cover only part of a Surah. The Arabic recordings stream from IslamHouse in archive order. Select Source to see the lesson details here.",
        "Le répertoire officiel du tafsir d’Ibn Outhaymine recense des cours sur 74 sourates. Certaines sourates ne sont traitées qu’en partie. Les enregistrements en arabe proviennent d’IslamHouse et suivent l’ordre des archives. Le bouton Source affiche les détails du cours ici.",
        "يضم فهرس التفسير في الموقع الرسمي للشيخ ابن عثيمين دروسًا في ٧٤ سورة، وبعضها لا يشمل جميع آيات السورة. تُبث التسجيلات العربية من موقع دار الإسلام بترتيب الأرشيف. يعرض زر المصدر معلومات الدرس هنا.",
      ),
      [
        [
          "https://islamhouse.com/ar/author/6842/audios/showall/1/",
          "IslamHouse · " + xHost(14),
        ],
        [
          "https://old.binothaimeen.net/content/Menu/lessonsince?tid=1027",
          t(
            "Official index · 1",
            "Répertoire officiel · 1",
            "الفهرس الرسمي · ١",
          ),
        ],
        [
          "https://old.binothaimeen.net/content/Menu/lessonsince?tid=1027&Term_page=2",
          t(
            "Official index · 2",
            "Répertoire officiel · 2",
            "الفهرس الرسمي · ٢",
          ),
        ],
        [
          "https://consquran.com/q/19890",
          t(
            "Scope of the commentary",
            "Étendue du commentaire",
            "مدى اكتمال التفسير",
          ),
        ],
      ],
    ) +
    card(
      t(
        "Tafsir by Saleh Al-Fawzan",
        "Tafsir de Saleh Al-Fawzan",
        "تفسير الشيخ صالح الفوزان",
      ),
      t(
        "Faqieh publishes 157 Grand Mosque lessons on Al-Fatihah and selected verses from Surahs 2–4. IslamHouse attributes the 114 Arabic lessons of Tafsir Hizb al-Mufassal to Saleh Al-Fawzan. They cover Surahs 49–114. Nine recordings cover multiple Surahs and are kept intact.",
        "Faqieh publie 157 cours de la Grande Mosquée sur la Fatiha et des versets choisis des sourates 2 à 4. IslamHouse attribue les 114 cours en arabe du Tafsir Hizb al-Mufassal à Saleh Al-Fawzan. Ils couvrent les sourates 49 à 114. Les neuf enregistrements communs à plusieurs sourates sont conservés intégralement.",
        "ينشر موقع فقيه ١٥٧ درسًا من المسجد الحرام عن الفاتحة وآيات مختارة من البقرة وآل عمران والنساء. تنسب دار الإسلام دروس تفسير حزب المفصل البالغ عددها ١١٤ درسًا إلى الشيخ صالح الفوزان، من سورة الحجرات إلى سورة الناس. أبقينا التسجيلات التسعة التي تشرح أكثر من سورة كاملة دون تقطيع.",
      ),
      [
        ["https://faqieh.com/ar/playlists/13258", "Faqieh · " + qName(1)],
        ["https://faqieh.com/ar/playlists/13196", "Faqieh · " + qName(2)],
        ["https://faqieh.com/ar/playlists/13195", "Faqieh · " + qName(3)],
        ["https://faqieh.com/ar/playlists/13194", "Faqieh · " + qName(4)],
        [
          "https://islamhouse.com/ar/audios/2828282/",
          "IslamHouse · " + xHost(15),
        ],
      ],
    ) +
    card(
      t("Saudi scholars", "Savants saoudiens", "علماء السعودية"),
      t(
        "The Arabic recordings stream from the websites of Ibn Baz and Al-Badr and from IslamHouse. The series below follow the titles, speaker credits and lesson order published by IslamHouse.",
        "Les enregistrements en arabe proviennent des sites d’Ibn Baz et d’Al-Badr et de la plateforme IslamHouse. Les séries ci-dessous reprennent les titres, les noms des intervenants et l’ordre des cours publiés par IslamHouse.",
        "تُبث التسجيلات العربية من موقعي الشيخين ابن باز والبدر ومن موقع دار الإسلام. وتعتمد السلاسل أدناه على عناوين الدروس وأسماء المشايخ وترتيب الدروس كما نشرها موقع دار الإسلام.",
      ),
      [
        ...new Map(
          xTracks
            .filter((r) => r.series)
            .map((r) => [r.l, xHost(r.i) + " · " + xSeriesTitle(r)]),
        ).entries(),
      ],
    ) +
    card(
      t("Suggest a correction", "Proposer une correction", "اقتراح تصحيح"),
      t(
        "Include the collection and report number or the Surah and verse, the wording you would change and a link to the source or its edition and page.",
        "Indiquez le recueil et le numéro du hadith ou la sourate et le verset, le passage à corriger et un lien vers la source ou son édition et sa page.",
        "اذكر اسم الكتاب ورقم الحديث أو اسم السورة ورقم الآية، والعبارة المراد تصحيحها، ورابط المصدر أو الطبعة ورقم الصفحة.",
      ),
      [],
      btn("mail", forms()[0], "feedbackForm(0)", "btn", forms()[0]),
    ) +
    "</div>";
}

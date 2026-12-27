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
const xHost = (i) => i>=100 ? xBookName(i-100) :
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
    a = xTracks.find((r) => r.book == null && r.u === featured) || xTracks[0],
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
            : ((X.tab === 1 && r.book == null && r.i !== 14 && r.i !== 15) || r.i < 3) &&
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
xTracks.push(...[{"i":100,"book":0,"part":"1","n":"كتاب بدء الوحي","d":"17:22","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_01.mp3"},{"i":100,"book":0,"part":"2","n":"كتاب الإيمان","d":"43:57","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_02.mp3"},{"i":100,"book":0,"part":"3","n":"كتاب العلم","d":"01:08:41","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_03.mp3"},{"i":100,"book":0,"part":"4","n":"كتاب الوضوء","d":"01:14:51","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_04.mp3"},{"i":100,"book":0,"part":"5","n":"كتاب الغسل","d":"27:29","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_05.mp3"},{"i":100,"book":0,"part":"6","n":"كتاب الحيض","d":"26:22","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_06.mp3"},{"i":100,"book":0,"part":"7","n":"باب التيمم","d":"16:54","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_07.mp3"},{"i":100,"book":0,"part":"8","n":"كتاب الصلاة","d":"01:59:38","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_08.mp3"},{"i":100,"book":0,"part":"9","n":"باب مواقيت الصلاة وفضلها","d":"52:08","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_09.mp3"},{"i":100,"book":0,"part":"10","n":"باب بدء الأذان","d":"03:12:15","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_10.mp3"},{"i":100,"book":0,"part":"11","n":"باب صلاة الخوف","d":"07:17","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_11.mp3"},{"i":100,"book":0,"part":"12","n":"باب في العيدين والتجمل فيه","d":"16:55","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_12.mp3"},{"i":100,"book":0,"part":"13","n":"كتاب الجمعة","d":"39:51","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_13.mp3"},{"i":100,"book":0,"part":"14","n":"باب ما جاء في الوتر","d":"07:34","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_14.mp3"},{"i":100,"book":0,"part":"15","n":"باب الاستسقاء وخروج النبي ﷺ في الاستسقاء","d":"26:09","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_15.mp3"},{"i":100,"book":0,"part":"16","n":"باب الصلاة في كسوف الشمس","d":"22:54","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_16.mp3"},{"i":100,"book":0,"part":"17","n":"باب ما جاء في سجود القرآن وسنتها","d":"07:51","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_17.mp3"},{"i":100,"book":0,"part":"18","n":"باب ما جاء في التفصير وكم يقيم حتى يقصر","d":"20:53","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_18.mp3"},{"i":100,"book":0,"part":"19","n":"باب التهجد في الليل","d":"44:22","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_19.mp3"},{"i":100,"book":0,"part":"20","n":"باب فضل الصلاة في مسجد مكة والمدينة","d":"04:41","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_20.mp3"},{"i":100,"book":0,"part":"21","n":"باب استعانة اليد في الصلاة إذا كان من أمر الصلاة","d":"20:34","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_21.mp3"},{"i":100,"book":0,"part":"22","n":"باب ما جاء في السهو إذا قام من ركعتي الفريضة","d":"11:51","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_22.mp3"},{"i":100,"book":0,"part":"23","n":"باب في الجنائز ومن كان آخر كلامه لا إله إلا الله","d":"01:53:12","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_23.mp3"},{"i":100,"book":0,"part":"24","n":"باب وجوب الزكاة","d":"01:34:44","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_24.mp3"},{"i":100,"book":0,"part":"25","n":"كتاب الحج","d":"02:51:43","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_25.mp3"},{"i":100,"book":0,"part":"26","n":"باب العمرة","d":"22:54","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_26.mp3"},{"i":100,"book":0,"part":"27","n":"باب المحصر وجزاء الصيد","d":"42:55","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_27.mp3"},{"i":100,"book":0,"part":"28","n":"باب حرم المدينة","d":"13:51","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_28.mp3"},{"i":100,"book":0,"part":"29","n":"كتاب الصوم","d":"01:39:41","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_29.mp3"},{"i":100,"book":0,"part":"30","n":"كتاب البيوع","d":"02:00:44","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_30.mp3"},{"i":100,"book":0,"part":"31","n":"كتاب السلم","d":"08:32","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_31.mp3"},{"i":100,"book":0,"part":"32","n":"باب الشفعة ما لم يقسم فإذا وقعت الحدود فلا شفعة","d":"02:15","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_32.mp3"},{"i":100,"book":0,"part":"33","n":"باب في الإجارة","d":"22:47","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_33.mp3"},{"i":100,"book":0,"part":"34","n":"الحوالات","d":"02:18","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_34.mp3"},{"i":100,"book":0,"part":"35","n":"باب الكفالة في القرض والديون","d":"11:28","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_35.mp3"},{"i":100,"book":0,"part":"36","n":"كتاب الوكالة","d":"18:22","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_36.mp3"},{"i":100,"book":0,"part":"37","n":"ما جاء في الحرث والمزارعة","d":"23:29","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_37.mp3"},{"i":100,"book":0,"part":"38","n":"باب في الشرب","d":"22:20","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_38.mp3"},{"i":100,"book":0,"part":"39","n":"باب في الاستقراض وأداء الديون والحجر والتفليس","d":"18:49","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_39.mp3"},{"i":100,"book":0,"part":"40","n":"باب ما يذكر في الإشخاص والخصومة بين المسلم واليهود","d":"12:11","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_40.mp3"},{"i":100,"book":0,"part":"41","n":"كتاب في اللقطة","d":"13:20","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_41.mp3"},{"i":100,"book":0,"part":"42","n":"في المظالم والغصب","d":"36:47","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_42.mp3"},{"i":100,"book":0,"part":"43","n":"باب الشركة في الطعام والنهد والعروض","d":"18:10","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_43.mp3"},{"i":100,"book":0,"part":"44","n":"باب في الرهن في الحضر","d":"05:28","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_44.mp3"},{"i":100,"book":0,"part":"45","n":"في العتق وفضله","d":"28:09","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_45.mp3"},{"i":100,"book":0,"part":"46","n":"باب إثم من قذف مملوكه","d":"07:49","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_46.mp3"},{"i":100,"book":0,"part":"47","n":"كتاب الهبة وفضلها والتحريض عليها","d":"51:43","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_47.mp3"},{"i":100,"book":0,"part":"48","n":"كتاب الشهادات","d":"58:00","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_48.mp3"},{"i":100,"book":0,"part":"49","n":"ما جاء في الإصلاح بين الناس","d":"21:33","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_49.mp3"},{"i":100,"book":0,"part":"50","n":"باب ما يجوز من الشروط في الإسلام والأحكام والمبايعة","d":"38:15","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_50.mp3"},{"i":100,"book":0,"part":"51","n":"كتاب الوصايا","d":"42:33","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_51.mp3"},{"i":100,"book":0,"part":"52","n":"باب فضل الجهاد والسير","d":"03:43:15","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_52.mp3"},{"i":100,"book":0,"part":"53","n":"باب فرض الخمس","d":"01:02:24","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_53.mp3"},{"i":100,"book":0,"part":"54","n":"باب الجزية والموادعة مع أهل الحرب","d":"31:34","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_54.mp3"},{"i":100,"book":0,"part":"55","n":"كتاب بدء الخلق","d":"01:29:26","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_55.mp3"},{"i":100,"book":0,"part":"56","n":"باب خلق آدم صلوات الله عليه وذريته","d":"02:47:51","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_56.mp3"},{"i":100,"book":0,"part":"57","n":"باب قول الله تعالى ﴿یَـٰۤأَیُّهَا ٱلنَّاسُ إِنَّا خَلَقۡنَـٰكُم مِّن ذَكَرࣲ وَأُنثَىٰ وَجَعَلۡنَـٰكُمۡ شُعُوبࣰا وَقَبَاۤىِٕلَ لِتَعَارَفُوۤا۟﴾","d":"01:53:54","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_57.mp3"},{"i":100,"book":0,"part":"58","n":"باب فضائل أصحاب النبي ﷺ","d":"01:42:22","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_58.mp3"},{"i":100,"book":0,"part":"59","n":"باب مناقب الأنصار","d":"02:32:35","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_59.mp3"},{"i":100,"book":0,"part":"60","n":"باب غزوة العشيرة أو العسيرة","d":"07:14:30","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_60.mp3"},{"i":100,"book":0,"part":"61","n":"كتاب التفسير","d":"09:38:46","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_61.mp3"},{"i":100,"book":0,"part":"62","n":"فضائل القرآن","d":"01:00:43","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_62.mp3"},{"i":100,"book":0,"part":"63","n":"كتاب النكاح","d":"02:26:36","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_63.mp3"},{"i":100,"book":0,"part":"64","n":"كتاب الطلاق","d":"01:21:52","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_64.mp3"},{"i":100,"book":0,"part":"65","n":"كتاب النفقات وفضل النفقة على الأهل","d":"20:04","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_65.mp3"},{"i":100,"book":0,"part":"66","n":"كتاب الأطعمة","d":"01:01:49","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_66.mp3"},{"i":100,"book":0,"part":"67","n":"كتاب العقيقة","d":"05:49","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_67.mp3"},{"i":100,"book":0,"part":"68","n":"كتاب الذبائح والصيد والتسمية على الصيد","d":"51:34","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_68.mp3"},{"i":100,"book":0,"part":"69","n":"كتاب الأضاحي","d":"19:22","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_69.mp3"},{"i":100,"book":0,"part":"70","n":"كتاب الأشربة","d":"38:01","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_70.mp3"},{"i":100,"book":0,"part":"71","n":"كتاب الطب","d":"28:55","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_71.mp3"},{"i":100,"book":0,"part":"72","n":"كتاب الطب","d":"01:07:31","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_72.mp3"},{"i":100,"book":0,"part":"73","n":"كتاب اللباس","d":"01:48:36","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_73.mp3"},{"i":100,"book":0,"part":"74","n":"كتاب الأدب","d":"02:55:57","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_74.mp3"},{"i":100,"book":0,"part":"75","n":"كتاب الاستئذان","d":"58:37","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_75.mp3"},{"i":100,"book":0,"part":"76","n":"كتاب الدعوات","d":"01:16:32","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_76.mp3"},{"i":100,"book":0,"part":"77","n":"باب ما جاء في الرقاق وألا عيش إلا عيش الآخرة","d":"02:06:06","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_77.mp3"},{"i":100,"book":0,"part":"78","n":"باب في القدر","d":"18:58","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_78.mp3"},{"i":100,"book":0,"part":"79","n":"باب إثم من لا يفي بالنذر","d":"08:23","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_79.mp3"},{"i":100,"book":0,"part":"80","n":"باب كفارات الأيمان","d":"13:41","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_80.mp3"},{"i":100,"book":0,"part":"81","n":"كتاب الفرائض","d":"33:39","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_81.mp3"},{"i":100,"book":0,"part":"82","n":"كتاب الحدود وما يحذر من الحدود","d":"17:01","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_82.mp3"},{"i":100,"book":0,"part":"83","n":"كتاب المحاربين من أهل الكفر والردة","d":"48:22","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_83.mp3"},{"i":100,"book":0,"part":"84","n":"كتاب الديات","d":"42:05","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_84.mp3"},{"i":100,"book":0,"part":"85","n":"كتاب استتابة المرتدين والمعاندين وقتالهم وإثم من أشرك بالله وعقوبته في الدنيا والآخرة","d":"22:26","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_85.mp3"},{"i":100,"book":0,"part":"86","n":"كتاب الإكراه","d":"11:56","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_86.mp3"},{"i":100,"book":0,"part":"87","n":"باب في ترك الحيل وأن لكل امرئ ما نوى في الأيمان وغيرها","d":"22:21","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_87.mp3"},{"i":100,"book":0,"part":"88","n":"باب التعبير وأول ما بدء به رسول الله ﷺ من الوحي الرؤيا الصالحة","d":"58:53","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_88.mp3"},{"i":100,"book":0,"part":"89","n":"كتاب الفتن","d":"53:06","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_89.mp3"},{"i":100,"book":0,"part":"90","n":"كتاب الأحكام","d":"01:10:17","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_90.mp3"},{"i":100,"book":0,"part":"91","n":"باب ما جاء في التمني ومن تمنى الشهادة","d":"13:43","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_91.mp3"},{"i":100,"book":0,"part":"92","n":"باب ما جاء في إجازة خبر الواحد الصدوق","d":"15:17","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_92.mp3"},{"i":100,"book":0,"part":"93","n":"كتاب الاعتصام بالكتاب والسنة","d":"01:18:06","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_93.mp3"},{"i":100,"book":0,"part":"94","n":"كتاب التوحيد","d":"02:49:59","u":"https://archive.org/download/Sahih_Al-Bukhari_MP3/Sahih_Al-Bukhari_94.mp3"},{"i":101,"book":1,"part":"1","n":"مقدمة","d":"12:16","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_01.mp3"},{"i":101,"book":1,"part":"2","n":"كتاب الإيمان","d":"06:28:12","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_02.mp3"},{"i":101,"book":1,"part":"3","n":"كتاب الطهارة","d":"01:30:38","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_03.mp3"},{"i":101,"book":1,"part":"4","n":"كتاب الحيض","d":"01:40:14","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_04.mp3"},{"i":101,"book":1,"part":"5","n":"كتاب الصلاة","d":"03:22:34","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_05.mp3"},{"i":101,"book":1,"part":"6","n":"كتاب المساجد ومواضع الصلاة","d":"04:21:03","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_06.mp3"},{"i":101,"book":1,"part":"7","n":"كتاب صلاة المسافرين وقصرها","d":"04:08:07","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_07.mp3"},{"i":101,"book":1,"part":"8","n":"كتاب الجمعة","d":"52:43","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_08.mp3"},{"i":101,"book":1,"part":"9","n":"كتاب صلاة العيدين","d":"18:11","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_09.mp3"},{"i":101,"book":1,"part":"10","n":"كتاب صلاة الاستسقاء","d":"12:56","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_10.mp3"},{"i":101,"book":1,"part":"11","n":"كتاب الكسوف","d":"31:19","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_11.mp3"},{"i":101,"book":1,"part":"12","n":"كتاب الجنائز","d":"01:40:28","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_12.mp3"},{"i":101,"book":1,"part":"13","n":"كتاب الزكاة","d":"03:07:26","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_13.mp3"},{"i":101,"book":1,"part":"14","n":"كتاب الصيام","d":"02:58:48","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_14.mp3"},{"i":101,"book":1,"part":"15","n":"كتاب الاعتكاف","d":"06:41","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_15.mp3"},{"i":101,"book":1,"part":"16","n":"كتاب الحج","d":"07:01:21","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_16.mp3"},{"i":101,"book":1,"part":"17","n":"كتاب النكاح","d":"01:53:38","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_17.mp3"},{"i":101,"book":1,"part":"18","n":"كتاب الرضاع","d":"56:38","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_18.mp3"},{"i":101,"book":1,"part":"19","n":"كتاب الطلاق","d":"01:24:38","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_19.mp3"},{"i":101,"book":1,"part":"20","n":"كتاب اللعان","d":"23:05","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_20.mp3"},{"i":101,"book":1,"part":"21","n":"كتاب العتق","d":"21:49","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_21.mp3"},{"i":101,"book":1,"part":"22","n":"كتاب البيوع","d":"01:20:00","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_22.mp3"},{"i":101,"book":1,"part":"23","n":"كتاب المساقاة","d":"01:50:58","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_23.mp3"},{"i":101,"book":1,"part":"24","n":"كتاب الفرائض","d":"12:33","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_24.mp3"},{"i":101,"book":1,"part":"25","n":"كتاب الهبات","d":"22:38","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_25.mp3"},{"i":101,"book":1,"part":"26","n":"كتاب الوصية","d":"15:50","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_26.mp3"},{"i":101,"book":1,"part":"27","n":"كتاب النذر","d":"12:41","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_27.mp3"},{"i":101,"book":1,"part":"28","n":"كتاب الأيمان","d":"01:00:27","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_28.mp3"},{"i":101,"book":1,"part":"29","n":"كتاب القسامة","d":"45:36","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_29.mp3"},{"i":101,"book":1,"part":"30","n":"كتاب الحدود","d":"55:06","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_30.mp3"},{"i":101,"book":1,"part":"31","n":"كتاب الأقضية","d":"18:29","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_31.mp3"},{"i":101,"book":1,"part":"32","n":"كتاب اللقطة","d":"17:59","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_32.mp3"},{"i":101,"book":1,"part":"33","n":"كتاب الجهاد والسيَّر","d":"03:18:20","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_33.mp3"},{"i":101,"book":1,"part":"34","n":"كتاب الإمارة","d":"02:59:19","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_34.mp3"},{"i":101,"book":1,"part":"35","n":"كتاب الصيد والذبائح","d":"53:43","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_35.mp3"},{"i":101,"book":1,"part":"36","n":"كتاب الأضاحي","d":"37:49","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_36.mp3"},{"i":101,"book":1,"part":"37","n":"كتاب الأشربة","d":"02:39:33","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_37.mp3"},{"i":101,"book":1,"part":"38","n":"كتاب اللباس والزينة","d":"01:54:06","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_38.mp3"},{"i":101,"book":1,"part":"39","n":"كتاب الآداب","d":"42:19","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_39.mp3"},{"i":101,"book":1,"part":"40","n":"كتاب السلام","d":"02:17:43","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_40.mp3"},{"i":101,"book":1,"part":"41","n":"كتاب الألفاظ من الأدب وغيرها","d":"11:11","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_41.mp3"},{"i":101,"book":1,"part":"42","n":"كتاب الشعِر","d":"06:25","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_42.mp3"},{"i":101,"book":1,"part":"43","n":"كتاب الرؤيا","d":"26:01","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_43.mp3"},{"i":101,"book":1,"part":"44","n":"كتاب الفضائل","d":"02:45:22","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_44.mp3"},{"i":101,"book":1,"part":"45","n":"كتاب فضائل الصحابة رضي الله عنهم","d":"04:39:05","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_45.mp3"},{"i":101,"book":1,"part":"46","n":"كتاب البر والصلة والآداب","d":"02:18:32","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_46.mp3"},{"i":101,"book":1,"part":"47","n":"كتاب القدر","d":"41:17","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_47.mp3"},{"i":101,"book":1,"part":"48","n":"كتاب العلم","d":"19:57","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_48.mp3"},{"i":101,"book":1,"part":"49","n":"كتاب الذكر والدعاء والتوبة والاستغفار","d":"01:31:59","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_49.mp3"},{"i":101,"book":1,"part":"50","n":"كتاب التوبة","d":"01:27:51","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_50.mp3"},{"i":101,"book":1,"part":"51","n":"كتاب صفات المنافقين وأحكامهم","d":"01:15:48","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_51.mp3"},{"i":101,"book":1,"part":"52","n":"كتاب الجنة وصفة نعيمها وأهلها","d":"01:15:34","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_52.mp3"},{"i":101,"book":1,"part":"53","n":"كتاب الفتن وأشراط الساعة","d":"02:26:48","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_53.mp3"},{"i":101,"book":1,"part":"54","n":"كتاب الزهد والرقائق","d":"01:28:56","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_54.mp3"},{"i":101,"book":1,"part":"55","n":"كتاب التفسير","d":"29:17","u":"https://archive.org/download/Moslem_Reading/ar_Moslem_Reading_55.mp3"},{"i":102,"book":2,"part":"1","n":"كتاب الطهارة","d":"04:47:10","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_01.mp3"},{"i":102,"book":2,"part":"2","n":"كتاب الصلاة","d":"09:12:16","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_02.mp3"},{"i":102,"book":2,"part":"3","n":"صلاة الاستسقاء","d":"28:48","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_03.mp3"},{"i":102,"book":2,"part":"4","n":"صلاة السفر","d":"43:51","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_04.mp3"},{"i":102,"book":2,"part":"5","n":"التطوع","d":"01:26:33","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_05.mp3"},{"i":102,"book":2,"part":"6","n":"تفريع أبواب شهر رمضان","d":"24:34","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_06.mp3"},{"i":102,"book":2,"part":"7","n":"سجود القرآن","d":"08:43","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_07.mp3"},{"i":102,"book":2,"part":"8","n":"الزكاة","d":"03:41:25","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_08.mp3"},{"i":102,"book":2,"part":"9","n":"اللقطة","d":"15:34","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_09.mp3"},{"i":102,"book":2,"part":"10","n":"كتاب المناسك","d":"03:34:39","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_10.mp3"},{"i":102,"book":2,"part":"11","n":"كتاب النكاح","d":"01:32:32","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_11.mp3"},{"i":102,"book":2,"part":"12","n":"كتاب الطلاق","d":"01:55:11","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_12.mp3"},{"i":102,"book":2,"part":"13","n":"كتاب الصيام","d":"01:46:44","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_13.mp3"},{"i":102,"book":2,"part":"14","n":"كتاب الجهاد","d":"04:02:53","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_14.mp3"},{"i":102,"book":2,"part":"15","n":"كتاب الضحايا","d":"36:57","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_15.mp3"},{"i":102,"book":2,"part":"16","n":"كتاب الصيد","d":"10:49","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_16.mp3"},{"i":102,"book":2,"part":"17","n":"كتاب الوصايا","d":"19:06","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_17.mp3"},{"i":102,"book":2,"part":"18","n":"كتاب الفرائض","d":"30:18","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_18.mp3"},{"i":102,"book":2,"part":"19","n":"كتاب الخراج والفيء والإمارة","d":"02:21:41","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_19.mp3"},{"i":102,"book":2,"part":"20","n":"كتاب الجنائز","d":"01:40:23","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_20.mp3"},{"i":102,"book":2,"part":"21","n":"كتاب الأيمان والنذور","d":"59:14","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_21.mp3"},{"i":102,"book":2,"part":"22","n":"كتاب البيوع","d":"57:51","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_22.mp3"},{"i":102,"book":2,"part":"23","n":"كتاب الإجارة","d":"01:28:35","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_23.mp3"},{"i":102,"book":2,"part":"24","n":"كتاب القضاء","d":"49:37","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_24.mp3"},{"i":102,"book":2,"part":"25","n":"كتاب العلم","d":"18:46","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_25.mp3"},{"i":102,"book":2,"part":"26","n":"كتاب الأشربة","d":"41:24","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_26.mp3"},{"i":102,"book":2,"part":"27","n":"كتاب الأطعمة","d":"01:08:53","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_27.mp3"},{"i":102,"book":2,"part":"28","n":"كتاب الطب","d":"29:54","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_28.mp3"},{"i":102,"book":2,"part":"29","n":"كتاب الكهانة والتطيُر","d":"12:55","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_29.mp3"},{"i":102,"book":2,"part":"30","n":"كتاب العتق","d":"28:03","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_30.mp3"},{"i":102,"book":2,"part":"31","n":"كتاب الحروف والقراءات","d":"20:57","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_31.mp3"},{"i":102,"book":2,"part":"32","n":"كتاب الحمَّام","d":"06:37","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_32.mp3"},{"i":102,"book":2,"part":"33","n":"كتاب اللباس","d":"01:25:27","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_33.mp3"},{"i":102,"book":2,"part":"34","n":"كتاب الترجل","d":"31:29","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_34.mp3"},{"i":102,"book":2,"part":"35","n":"كتاب الخاتم","d":"15:56","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_35.mp3"},{"i":102,"book":2,"part":"36","n":"كتاب الفتن والملاحم","d":"34:29","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_36.mp3"},{"i":102,"book":2,"part":"37","n":"كتاب المهدي","d":"08:57","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_37.mp3"},{"i":102,"book":2,"part":"38","n":"كتاب الملاحم","d":"46:10","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_38.mp3"},{"i":102,"book":2,"part":"39","n":"كتاب الحدود","d":"01:58:14","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_39.mp3"},{"i":102,"book":2,"part":"40","n":"كتاب الديات","d":"01:22:05","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_40.mp3"},{"i":102,"book":2,"part":"41","n":"كتاب السنة","d":"02:31:32","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_41.mp3"},{"i":102,"book":2,"part":"42","n":"كتاب الأدب","d":"05:19:28","u":"https://archive.org/download/Abo_Dawood_audiobook/ar_Abo_Dawood_audiobook_42.mp3"},{"i":103,"book":3,"part":"1","n":"كتاب الطهارة","d":"02:40:00","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_01.mp3"},{"i":103,"book":3,"part":"2","n":"كتاب الصلاة","d":"05:08:48","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_02.mp3"},{"i":103,"book":3,"part":"3","n":"كتاب الوتر","d":"36:56","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_03.mp3"},{"i":103,"book":3,"part":"4","n":"كتاب الجمعة","d":"38:15","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_04.mp3"},{"i":103,"book":3,"part":"5","n":"أبواب العيدين","d":"11:38","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_05.mp3"},{"i":103,"book":3,"part":"6","n":"أبواب السفر","d":"01:01:21","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_06.mp3"},{"i":103,"book":3,"part":"7","n":"كتاب الزكاة","d":"01:02:30","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_07.mp3"},{"i":103,"book":3,"part":"8","n":"كتاب الصوم","d":"01:52:29","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_08.mp3"},{"i":103,"book":3,"part":"9","n":"كتاب الحج","d":"02:14:22","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_09.mp3"},{"i":103,"book":3,"part":"10","n":"كتاب الجنائز","d":"01:42:49","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_10.mp3"},{"i":103,"book":3,"part":"11","n":"كتاب النكاح","d":"01:10:20","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_11.mp3"},{"i":103,"book":3,"part":"12","n":"كتاب الرضاع","d":"28:42","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_12.mp3"},{"i":103,"book":3,"part":"13","n":"كتاب الطلاق واللعان","d":"38:21","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_13.mp3"},{"i":103,"book":3,"part":"14","n":"كتاب البيوع","d":"01:47:22","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_14.mp3"},{"i":103,"book":3,"part":"15","n":"كتاب الأحكام","d":"01:03:32","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_15.mp3"},{"i":103,"book":3,"part":"16","n":"كتاب الديات","d":"32:22","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_16.mp3"},{"i":103,"book":3,"part":"17","n":"كتاب الحدود","d":"48:35","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_17.mp3"},{"i":103,"book":3,"part":"18","n":"كتاب الصيد","d":"08:56","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_18.mp3"},{"i":103,"book":3,"part":"19","n":"أبواب الأطعمة","d":"06:57","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_19.mp3"},{"i":103,"book":3,"part":"20","n":"كتاب الأحكام والفوائد","d":"09:26","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_20.mp3"},{"i":103,"book":3,"part":"21","n":"كتاب الأضاحي","d":"30:30","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_21.mp3"},{"i":103,"book":3,"part":"22","n":"كتاب النذور والأيمان","d":"25:48","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_22.mp3"},{"i":103,"book":3,"part":"23","n":"كتاب السير","d":"01:17:30","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_23.mp3"},{"i":103,"book":3,"part":"24","n":"كتاب فضائل الجهاد","d":"47:57","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_24.mp3"},{"i":103,"book":3,"part":"25","n":"كتاب الجهاد","d":"46:37","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_25.mp3"},{"i":103,"book":3,"part":"26","n":"كتاب اللباس","d":"54:25","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_26.mp3"},{"i":103,"book":3,"part":"27","n":"كتاب الأطعمة","d":"01:06:48","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_27.mp3"},{"i":103,"book":3,"part":"28","n":"كتاب الأشربة","d":"28:08","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_28.mp3"},{"i":103,"book":3,"part":"29","n":"كتاب البر والصلة","d":"02:01:13","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_29.mp3"},{"i":103,"book":3,"part":"30","n":"كتاب الطب","d":"50:09","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_30.mp3"},{"i":103,"book":3,"part":"31","n":"كتاب الفرائض","d":"27:25","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_31.mp3"},{"i":103,"book":3,"part":"32","n":"كتاب الوصايا","d":"12:19","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_32.mp3"},{"i":103,"book":3,"part":"33","n":"كتاب الولاء والهبة","d":"09:08","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_33.mp3"},{"i":103,"book":3,"part":"34","n":"كتاب الفتن","d":"02:04:31","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_34.mp3"},{"i":103,"book":3,"part":"35","n":"كتاب الرؤيا","d":"22:09","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_35.mp3"},{"i":103,"book":3,"part":"36","n":"كتاب الشهادات","d":"10:05","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_36.mp3"},{"i":103,"book":3,"part":"37","n":"كتاب الزهد","d":"01:47:12","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_37.mp3"},{"i":103,"book":3,"part":"38","n":"كتاب صفة القيامة والرقائق والورع","d":"01:52:56","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_38.mp3"},{"i":103,"book":3,"part":"39","n":"كتاب صفة الجنة","d":"57:52","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_39.mp3"},{"i":103,"book":3,"part":"40","n":"كتاب صفة جهنم","d":"33:14","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_40.mp3"},{"i":103,"book":3,"part":"41","n":"كتاب الإيمان","d":"48:17","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_41.mp3"},{"i":103,"book":3,"part":"42","n":"كتاب العلم","d":"43:10","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_42.mp3"},{"i":103,"book":3,"part":"43","n":"كتاب الاستئذان","d":"43:50","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_43.mp3"},{"i":103,"book":3,"part":"44","n":"كتاب الأدب","d":"01:35:30","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_44.mp3"},{"i":103,"book":3,"part":"45","n":"كتاب الأمثال","d":"21:11","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_45.mp3"},{"i":103,"book":3,"part":"46","n":"كتاب فضائل القرآن","d":"55:14","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_46.mp3"},{"i":103,"book":3,"part":"47","n":"كتاب القراءات","d":"23:38","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_47.mp3"},{"i":103,"book":3,"part":"48","n":"باب ما جاء في الذي يفسر القرآن برأيه","d":"02:55","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_48.mp3"},{"i":103,"book":3,"part":"49","n":"باب ومن سورة فاتحة الكتاب","d":"08:12","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_49.mp3"},{"i":103,"book":3,"part":"50","n":"باب ومن سورة البقرة","d":"42:52","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_50.mp3"},{"i":103,"book":3,"part":"51","n":"باب ومن سورة آل عمران","d":"25:04","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_51.mp3"},{"i":103,"book":3,"part":"52","n":"باب ومن سورة النساء","d":"36:10","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_52.mp3"},{"i":103,"book":3,"part":"53","n":"باب ومن سورة المائدة","d":"26:16","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_53.mp3"},{"i":103,"book":3,"part":"54","n":"باب ومن سورة الأنعام، وباب ومن سورة الأعراف","d":"17:03","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_54.mp3"},{"i":103,"book":3,"part":"55","n":"بداية من باب ومن سورة الأنفال إلى باب ومن سورة يوسف","d":"54:50","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_55.mp3"},{"i":103,"book":3,"part":"56","n":"بداية من باب ومن سورة الرعد إلى باب ومن سورة طه","d":"55:56","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_56.mp3"},{"i":103,"book":3,"part":"57","n":"بداية من باب ومن سورة الأنبياء إلى باب ومن سورة الروم","d":"56:20","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_57.mp3"},{"i":103,"book":3,"part":"58","n":"بداية من باب ومن سورة لقمان إلى باب ومن سورة الزخرف","d":"01:11:40","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_58.mp3"},{"i":103,"book":3,"part":"59","n":"باب ومن سورة الدخان إلى باب ومن سورة الحديد","d":"50:12","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_59.mp3"},{"i":103,"book":3,"part":"60","n":"بداية من باب ومن سورة المجادلة إلى باب ومن سورة القيامة","d":"55:52","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_60.mp3"},{"i":103,"book":3,"part":"61","n":"بداية من باب ومن سورة عبس إلى باب ومن سورة المعوذتين","d":"46:03","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_61.mp3"},{"i":103,"book":3,"part":"62","n":"كتاب الدعوات","d":"04:05:56","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_62.mp3"},{"i":103,"book":3,"part":"63","n":"كتاب المناقب","d":"05:19:06","u":"https://archive.org/download/Jami_At-Tirmidhi/Jami%27_At-Tirmidhi_63.mp3"},{"i":104,"book":4,"part":"1","n":"كتاب الطهارة","d":"02:49:53","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_01.mp3"},{"i":104,"book":4,"part":"2","n":"كتاب المياه","d":"09:39","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_02.mp3"},{"i":104,"book":4,"part":"3","n":"كتاب الحيض والاستحاضة","d":"24:05","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_03.mp3"},{"i":104,"book":4,"part":"4","n":"كتاب الغسل والتيمم","d":"25:14","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_04.mp3"},{"i":104,"book":4,"part":"5","n":"كتاب الصلاة","d":"31:37","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_05.mp3"},{"i":104,"book":4,"part":"6","n":"كتاب المواقيت","d":"01:11:39","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_06.mp3"},{"i":104,"book":4,"part":"7","n":"كتاب الأذان","d":"35:26","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_07.mp3"},{"i":104,"book":4,"part":"8","n":"كتاب المساجد","d":"26:07","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_08.mp3"},{"i":104,"book":4,"part":"9","n":"كتاب القبلة","d":"14:44","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_09.mp3"},{"i":104,"book":4,"part":"10","n":"كتاب الإمامة","d":"57:14","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_10.mp3"},{"i":104,"book":4,"part":"11","n":"كتاب صفة الصلاة","d":"04:35:21","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_11.mp3"},{"i":104,"book":4,"part":"12","n":"كتاب الجمعة","d":"36:14","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_12.mp3"},{"i":104,"book":4,"part":"13","n":"كتاب تقصير الصلاة في السفر","d":"10:57","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_13.mp3"},{"i":104,"book":4,"part":"14","n":"كتاب الكسوف","d":"37:28","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_14.mp3"},{"i":104,"book":4,"part":"15","n":"كتاب الاستسقاء","d":"16:05","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_15.mp3"},{"i":104,"book":4,"part":"16","n":"كتاب صلاة الخوف","d":"22:25","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_16.mp3"},{"i":104,"book":4,"part":"17","n":"كتاب صلاة العيدين","d":"20:28","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_17.mp3"},{"i":104,"book":4,"part":"18","n":"كتاب قيام الليل وتطوع النهار","d":"01:50:27","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_18.mp3"},{"i":104,"book":4,"part":"19","n":"كتاب الجنائز","d":"02:25:13","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_19.mp3"},{"i":104,"book":4,"part":"20","n":"كتاب الصيام","d":"02:43:48","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_20.mp3"},{"i":104,"book":4,"part":"21","n":"كتاب الزكاة","d":"01:56:39","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_21.mp3"},{"i":104,"book":4,"part":"22","n":"كتاب مناسك الحج","d":"03:44:44","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_22.mp3"},{"i":104,"book":4,"part":"23","n":"كتاب الجهاد","d":"01:14:23","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_23.mp3"},{"i":104,"book":4,"part":"24","n":"كتاب النكاح","d":"01:51:34","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_24.mp3"},{"i":104,"book":4,"part":"25","n":"كتاب الطلاق","d":"01:59:11","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_25.mp3"},{"i":104,"book":4,"part":"26","n":"كتاب الخيل","d":"17:32","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_26.mp3"},{"i":104,"book":4,"part":"27","n":"كتاب الأحباس","d":"14:32","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_27.mp3"},{"i":104,"book":4,"part":"28","n":"كتاب الوصايا","d":"32:31","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_28.mp3"},{"i":104,"book":4,"part":"29","n":"كتاب النحل","d":"08:39","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_29.mp3"},{"i":104,"book":4,"part":"30","n":"كتاب الهبة","d":"11:00","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_30.mp3"},{"i":104,"book":4,"part":"31","n":"كتاب الرُّقبَى","d":"04:26","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_31.mp3"},{"i":104,"book":4,"part":"32","n":"كتاب العُمرى","d":"16:56","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_32.mp3"},{"i":104,"book":4,"part":"33","n":"كتاب الأيمان والنذور","d":"46:33","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_33.mp3"},{"i":104,"book":4,"part":"34","n":"كتاب المزارعة","d":"47:02","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_34.mp3"},{"i":104,"book":4,"part":"35","n":"كتاب عشرة النساء","d":"20:33","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_35.mp3"},{"i":104,"book":4,"part":"36","n":"كتاب تحريم الدم","d":"01:32:03","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_36.mp3"},{"i":104,"book":4,"part":"37","n":"كتاب قسم الفيء","d":"17:16","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_37.mp3"},{"i":104,"book":4,"part":"38","n":"كتاب البيعة","d":"33:46","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_38.mp3"},{"i":104,"book":4,"part":"39","n":"كتاب العقيقة","d":"04:17","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_39.mp3"},{"i":104,"book":4,"part":"40","n":"كتاب الفرع والعتيرة","d":"20:30","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_40.mp3"},{"i":104,"book":4,"part":"41","n":"كتاب الصيد والذبائح","d":"49:32","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_41.mp3"},{"i":104,"book":4,"part":"42","n":"كتاب الضحايا","d":"43:36","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_42.mp3"},{"i":104,"book":4,"part":"43","n":"كتاب البيوع","d":"01:57:18","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_43.mp3"},{"i":104,"book":4,"part":"44","n":"كتاب القسامة","d":"01:39:22","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_44.mp3"},{"i":104,"book":4,"part":"45","n":"كتاب قطع السارق","d":"48:56","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_45.mp3"},{"i":104,"book":4,"part":"46","n":"كتاب الإيمان وشرائعه","d":"32:29","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_46.mp3"},{"i":104,"book":4,"part":"47","n":"كتاب الزينة","d":"02:25:29","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_47.mp3"},{"i":104,"book":4,"part":"48","n":"كتاب آداب القضاة","d":"38:33","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_48.mp3"},{"i":104,"book":4,"part":"49","n":"كتاب الاستعاذة","d":"56:51","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_49.mp3"},{"i":104,"book":4,"part":"50","n":"كتاب الأشربة","d":"01:27:58","u":"https://archive.org/download/Sunan_An-Nasai/Sunan_An-Nasa%27i_50.mp3"},{"i":105,"book":5,"part":"1","n":"المقدمة","d":"02:34:56","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_01.mp3"},{"i":105,"book":5,"part":"2","n":"كتاب الطهارة وسننها","d":"02:55:32","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_02.mp3"},{"i":105,"book":5,"part":"3","n":"كتاب الصلاة","d":"18:44","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_03.mp3"},{"i":105,"book":5,"part":"4","n":"كتاب الأذان والسنة فيه","d":"19:52","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_04.mp3"},{"i":105,"book":5,"part":"5","n":"كتاب المساجد والجماعات","d":"31:25","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_05.mp3"},{"i":105,"book":5,"part":"6","n":"كتاب إقامة الصلاة والسنة فيها","d":"05:15:35","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_06.mp3"},{"i":105,"book":5,"part":"7","n":"كتاب الجنائز","d":"01:41:25","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_07.mp3"},{"i":105,"book":5,"part":"8","n":"كتاب الصيام","d":"01:04:30","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_08.mp3"},{"i":105,"book":5,"part":"9","n":"كتاب الزكاة","d":"37:32","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_09.mp3"},{"i":105,"book":5,"part":"10","n":"كتاب النكاح","d":"01:25:26","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_10.mp3"},{"i":105,"book":5,"part":"11","n":"كتاب الطلاق","d":"41:14","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_11.mp3"},{"i":105,"book":5,"part":"12","n":"كتاب الكفارات","d":"20:45","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_12.mp3"},{"i":105,"book":5,"part":"13","n":"كتاب التجارات","d":"01:18:41","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_13.mp3"},{"i":105,"book":5,"part":"14","n":"كتاب الأحكام","d":"32:46","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_14.mp3"},{"i":105,"book":5,"part":"15","n":"كتاب الهبات","d":"06:05","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_15.mp3"},{"i":105,"book":5,"part":"16","n":"كتاب الصدقات","d":"25:11","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_16.mp3"},{"i":105,"book":5,"part":"17","n":"كتاب الرهون","d":"26:49","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_17.mp3"},{"i":105,"book":5,"part":"18","n":"كتاب الشُّفعة","d":"03:31","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_18.mp3"},{"i":105,"book":5,"part":"19","n":"كتاب اللُّقطة","d":"06:36","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_19.mp3"},{"i":105,"book":5,"part":"20","n":"كتاب العتق","d":"09:42","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_20.mp3"},{"i":105,"book":5,"part":"21","n":"كتاب الحدود","d":"40:36","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_21.mp3"},{"i":105,"book":5,"part":"22","n":"كتاب الديات","d":"41:00","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_22.mp3"},{"i":105,"book":5,"part":"23","n":"كتاب الوصايا","d":"11:59","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_23.mp3"},{"i":105,"book":5,"part":"24","n":"كتاب الفرائض","d":"19:31","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_24.mp3"},{"i":105,"book":5,"part":"25","n":"كتاب الجهاد","d":"01:09:17","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_25.mp3"},{"i":105,"book":5,"part":"26","n":"كتاب المناسك","d":"02:05:58","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_26.mp3"},{"i":105,"book":5,"part":"27","n":"كتاب الأضاحي","d":"17:56","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_27.mp3"},{"i":105,"book":5,"part":"28","n":"كتاب الذبائح","d":"15:48","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_28.mp3"},{"i":105,"book":5,"part":"29","n":"كتاب الصيد","d":"22:51","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_29.mp3"},{"i":105,"book":5,"part":"30","n":"كتاب الأطعمة","d":"52:18","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_30.mp3"},{"i":105,"book":5,"part":"31","n":"كتاب الأشربة","d":"24:35","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_31.mp3"},{"i":105,"book":5,"part":"32","n":"كتاب الطب","d":"55:44","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_32.mp3"},{"i":105,"book":5,"part":"33","n":"كتاب اللباس","d":"38:57","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_33.mp3"},{"i":105,"book":5,"part":"34","n":"كتاب تعبير الرؤيا","d":"16:41","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_34.mp3"},{"i":105,"book":5,"part":"35","n":"كتاب الفتن","d":"02:09:24","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_35.mp3"},{"i":105,"book":5,"part":"36","n":"كتاب الزهد","d":"02:22:35","u":"https://archive.org/download/Sunan_Ibn-Majah_MP3/Sunan_Ibn-Majah_36.mp3"},{"i":106,"book":6,"part":"1","n":"كتاب وقوت الصلاة","d":"00:16:01","u":"https://archive.org/download/020_20210814/001.mp3"},{"i":106,"book":6,"part":"2","n":"كتاب الطهارة","d":"00:56:27","u":"https://archive.org/download/020_20210814/002.mp3"},{"i":106,"book":6,"part":"3","n":"كتاب الصلاة","d":"00:40:15","u":"https://archive.org/download/020_20210814/003.mp3"},{"i":106,"book":6,"part":"4","n":"كتاب السهو","d":"00:01:05","u":"https://archive.org/download/020_20210814/004.mp3"},{"i":106,"book":6,"part":"5","n":"كتاب الجمعة","d":"00:14:54","u":"https://archive.org/download/020_20210814/005.mp3"},{"i":106,"book":6,"part":"6","n":"كتاب الصلاة في رمضان","d":"00:04:07","u":"https://archive.org/download/020_20210814/006.mp3"},{"i":106,"book":6,"part":"7","n":"كتاب صلاة الليل","d":"00:15:23","u":"https://archive.org/download/020_20210814/007.mp3"},{"i":106,"book":6,"part":"8","n":"كتاب صلاة الجماعة","d":"00:17:30","u":"https://archive.org/download/020_20210814/008.mp3"},{"i":106,"book":6,"part":"9","n":"كتاب قصر الصلاة في السفر","d":"00:41:56","u":"https://archive.org/download/020_20210814/009.mp3"},{"i":106,"book":6,"part":"10","n":"كتاب العيدين","d":"00:05:18","u":"https://archive.org/download/020_20210814/010.mp3"},{"i":106,"book":6,"part":"11","n":"كتاب صلاة الخوف","d":"00:03:19","u":"https://archive.org/download/020_20210814/011.mp3"},{"i":106,"book":6,"part":"12","n":"كتاب صلاة الكسوف","d":"00:06:44","u":"https://archive.org/download/020_20210814/012.mp3"},{"i":106,"book":6,"part":"13","n":"كتاب الاستسقاء","d":"00:04:13","u":"https://archive.org/download/020_20210814/013.mp3"},{"i":106,"book":6,"part":"14","n":"كتاب القبلة","d":"00:06:16","u":"https://archive.org/download/020_20210814/014.mp3"},{"i":106,"book":6,"part":"15","n":"كتاب القرآن","d":"00:27:17","u":"https://archive.org/download/020_20210814/015.mp3"},{"i":106,"book":6,"part":"16","n":"كتاب الجنائز","d":"00:27:09","u":"https://archive.org/download/020_20210814/016.mp3"},{"i":106,"book":6,"part":"17","n":"كتاب الزكاة","d":"01:05:03","u":"https://archive.org/download/020_20210814/017.mp3"},{"i":106,"book":6,"part":"18","n":"كتاب الصيام","d":"00:37:36","u":"https://archive.org/download/020_20210814/018.mp3"},{"i":106,"book":6,"part":"19","n":"كتاب الاعتكاف","d":"00:13:54","u":"https://archive.org/download/020_20210814/019.mp3"},{"i":106,"book":6,"part":"20","n":"كتاب الحج","d":"02:32:17","u":"https://archive.org/download/020_20210814/020.mp3"},{"i":106,"book":6,"part":"21","n":"كتاب الجهاد","d":"00:40:44","u":"https://archive.org/download/020_20210814/021.mp3"},{"i":106,"book":6,"part":"22","n":"كتاب النذور والأيمان","d":"00:15:36","u":"https://archive.org/download/020_20210814/022.mp3"},{"i":106,"book":6,"part":"23","n":"كتاب الضحايا","d":"00:07:52","u":"https://archive.org/download/020_20210814/023.mp3"},{"i":106,"book":6,"part":"24","n":"كتاب الذبائح","d":"00:04:10","u":"https://archive.org/download/020_20210814/024.mp3"},{"i":106,"book":6,"part":"25","n":"كتاب الصيد","d":"00:11:07","u":"https://archive.org/download/020_20210814/025.mp3"},{"i":106,"book":6,"part":"26","n":"كتاب العقيقة","d":"00:02:48","u":"https://archive.org/download/020_20210814/026.mp3"},{"i":106,"book":6,"part":"27","n":"كتاب الفرائض","d":"00:34:46","u":"https://archive.org/download/020_20210814/027.mp3"},{"i":106,"book":6,"part":"28","n":"كتاب النكاح","d":"00:38:02","u":"https://archive.org/download/020_20210814/028.mp3"},{"i":106,"book":6,"part":"29","n":"كتاب الطلاق","d":"00:53:46","u":"https://archive.org/download/020_20210814/029.mp3"},{"i":106,"book":6,"part":"30","n":"كتاب الرضاع","d":"00:10:53","u":"https://archive.org/download/020_20210814/030.mp3"},{"i":106,"book":6,"part":"31","n":"كتاب البيوع","d":"00:54:19","u":"https://archive.org/download/020_20210814/031.mp3"},{"i":106,"book":6,"part":"32","n":"كتاب القراض","d":"00:29:21","u":"https://archive.org/download/020_20210814/032.mp3"},{"i":106,"book":6,"part":"33","n":"كتاب المساقاة","d":"00:14:22","u":"https://archive.org/download/020_20210814/033.mp3"},{"i":106,"book":6,"part":"34","n":"كتاب كراء الأرض","d":"00:01:52","u":"https://archive.org/download/020_20210814/034.mp3"},{"i":106,"book":6,"part":"35","n":"كتاب الشفعة","d":"00:10:06","u":"https://archive.org/download/020_20210814/035.mp3"},{"i":106,"book":6,"part":"36","n":"كتاب الأقضية","d":"01:03:04","u":"https://archive.org/download/020_20210814/036.mp3"},{"i":106,"book":6,"part":"37","n":"كتاب الوصية","d":"00:19:10","u":"https://archive.org/download/020_20210814/037.mp3"},{"i":106,"book":6,"part":"38","n":"كتاب العتق والولاء","d":"00:23:11","u":"https://archive.org/download/020_20210814/038.mp3"},{"i":106,"book":6,"part":"39","n":"كتاب المكاتب","d":"00:44:54","u":"https://archive.org/download/020_20210814/039.mp3"},{"i":106,"book":6,"part":"40","n":"كتاب المدبر","d":"00:15:24","u":"https://archive.org/download/020_20210814/040.mp3"},{"i":106,"book":6,"part":"41","n":"كتاب الحدود","d":"00:36:07","u":"https://archive.org/download/020_20210814/041.mp3"},{"i":106,"book":6,"part":"42","n":"كتاب الأشربة","d":"00:07:16","u":"https://archive.org/download/020_20210814/042.mp3"},{"i":106,"book":6,"part":"43","n":"كتاب العقول","d":"00:44:10","u":"https://archive.org/download/020_20210814/043.mp3"},{"i":106,"book":6,"part":"44","n":"كتاب القسامة","d":"00:12:56","u":"https://archive.org/download/020_20210814/044.mp3"},{"i":106,"book":6,"part":"45","n":"كتاب الجامع","d":"00:15:33","u":"https://archive.org/download/020_20210814/045.mp3"},{"i":106,"book":6,"part":"46","n":"كتاب القدر","d":"00:05:07","u":"https://archive.org/download/020_20210814/046.mp3"},{"i":106,"book":6,"part":"47","n":"كتاب حسن الخلق","d":"00:06:43","u":"https://archive.org/download/020_20210814/047.mp3"},{"i":106,"book":6,"part":"48","n":"كتاب اللباس","d":"00:09:20","u":"https://archive.org/download/020_20210814/048.mp3"},{"i":106,"book":6,"part":"49","n":"كتاب صفة النبي صلى الله عليه وسلم","d":"00:22:54","u":"https://archive.org/download/020_20210814/049.mp3"},{"i":106,"book":6,"part":"50","n":"كتاب العين","d":"00:09:18","u":"https://archive.org/download/020_20210814/050.mp3"},{"i":106,"book":6,"part":"51","n":"كتاب الشعر","d":"00:10:22","u":"https://archive.org/download/020_20210814/051.mp3"},{"i":106,"book":6,"part":"52","n":"كتاب الرؤيا","d":"00:03:34","u":"https://archive.org/download/020_20210814/052.mp3"},{"i":106,"book":6,"part":"53","n":"كتاب السلام","d":"00:04:38","u":"https://archive.org/download/020_20210814/053.mp3"},{"i":106,"book":6,"part":"54","n":"كتاب الاستئذان","d":"00:22:39","u":"https://archive.org/download/020_20210814/054.mp3"},{"i":106,"book":6,"part":"55","n":"كتاب البيعة","d":"00:01:56","u":"https://archive.org/download/020_20210814/055.mp3"},{"i":106,"book":6,"part":"56","n":"كتاب الكلام","d":"00:12:14","u":"https://archive.org/download/020_20210814/056.mp3"},{"i":106,"book":6,"part":"57","n":"كتاب جهنم","d":"00:00:49","u":"https://archive.org/download/020_20210814/057.mp3"},{"i":106,"book":6,"part":"58","n":"كتاب الصدقة","d":"00:09:11","u":"https://archive.org/download/020_20210814/058.mp3"},{"i":106,"book":6,"part":"59","n":"كتاب العلم","d":"00:00:26","u":"https://archive.org/download/020_20210814/059.mp3"},{"i":106,"book":6,"part":"60","n":"كتاب دعوة المظلوم","d":"00:01:21","u":"https://archive.org/download/020_20210814/060.mp3"},{"i":106,"book":6,"part":"61","n":"كتاب أسماء النبي صلى الله عليه وسلم","d":"00:00:44","u":"https://archive.org/download/020_20210814/061.mp3"},{"i":107,"book":7,"part":"1","n":"مسند أبى بكر الصديق","d":"01:17:30","u":"https://archive.org/download/046_20210820/001.mp3"},{"i":107,"book":7,"part":"2","n":"مسند عمر بن الخطاب","d":"04:01:46","u":"https://archive.org/download/046_20210820/002.mp3"},{"i":107,"book":7,"part":"3","n":"مسند عثمان بن عفان","d":"01:46:01","u":"https://archive.org/download/046_20210820/003.mp3"},{"i":107,"book":7,"part":"4","n":"مسند علي بن أبي طالب","d":"08:01:08","u":"https://archive.org/download/046_20210820/004.mp3"},{"i":107,"book":7,"part":"5","n":"مسند طلحة بن عبيد الله","d":"00:19:03","u":"https://archive.org/download/046_20210820/005.mp3"},{"i":107,"book":7,"part":"6","n":"مسند الزبير بن العوام","d":"00:21:13","u":"https://archive.org/download/046_20210820/006.mp3"},{"i":107,"book":7,"part":"7","n":"مسند سعد بن أبي وقاص","d":"01:53:19","u":"https://archive.org/download/046_20210820/007.mp3"},{"i":107,"book":7,"part":"8","n":"مسند سعيد بن زيد","d":"00:18:40","u":"https://archive.org/download/046_20210820/008.mp3"},{"i":107,"book":7,"part":"9","n":"حديث عبد الرحمن بن عوف","d":"00:25:57","u":"https://archive.org/download/046_20210820/009.mp3"},{"i":107,"book":7,"part":"10","n":"حديث أبى عبيدة بن الجراح","d":"00:10:10","u":"https://archive.org/download/046_20210820/010.mp3"},{"i":107,"book":7,"part":"11","n":"حديث عبد الرحمن بن أبي بكر","d":"00:12:41","u":"https://archive.org/download/046_20210820/011.mp3"},{"i":107,"book":7,"part":"12","n":"حديث زيد بن خارجة","d":"00:00:59","u":"https://archive.org/download/046_20210820/012.mp3"},{"i":107,"book":7,"part":"13","n":"حديث الحارث بن خزمة","d":"00:01:04","u":"https://archive.org/download/046_20210820/013.mp3"},{"i":107,"book":7,"part":"14","n":"حديث سعد مولى أبي بكر","d":"00:01:10","u":"https://archive.org/download/046_20210820/014.mp3"},{"i":107,"book":7,"part":"15","n":"حديث الحسن بن علي","d":"00:08:25","u":"https://archive.org/download/046_20210820/015.mp3"},{"i":107,"book":7,"part":"16","n":"حديث الحسين بن علي","d":"00:03:39","u":"https://archive.org/download/046_20210820/016.mp3"},{"i":107,"book":7,"part":"17","n":"حديث عقيل بن أبي طالب","d":"00:01:08","u":"https://archive.org/download/046_20210820/017.mp3"},{"i":107,"book":7,"part":"18","n":"حديث جعفر بن أبي طالب","d":"00:11:22","u":"https://archive.org/download/046_20210820/018.mp3"},{"i":107,"book":7,"part":"19","n":"حديث عبد الله بن جعفر","d":"00:14:46","u":"https://archive.org/download/046_20210820/019.mp3"},{"i":107,"book":7,"part":"20","n":"حديث العباس بن عبد المطلب","d":"00:25:05","u":"https://archive.org/download/046_20210820/020.mp3"},{"i":107,"book":7,"part":"21","n":"مسند الفضل بن عباس","d":"00:22:48","u":"https://archive.org/download/046_20210820/021.mp3"},{"i":107,"book":7,"part":"22","n":"حديث تمام بن العباس","d":"00:01:12","u":"https://archive.org/download/046_20210820/022.mp3"},{"i":107,"book":7,"part":"23","n":"حديث عبيد الله بن العباس","d":"00:00:51","u":"https://archive.org/download/046_20210820/023.mp3"},{"i":107,"book":7,"part":"24","n":"مسند عبد الله بن العباس {1}","d":"05:03:16","u":"https://archive.org/download/046_20210820/024.mp3"},{"i":107,"book":7,"part":"25","n":"مسند عبد الله بن العباس {2}","d":"05:00:18","u":"https://archive.org/download/046_20210820/025.mp3"},{"i":107,"book":7,"part":"26","n":"مسند عبد الله بن العباس {3}","d":"04:49:29","u":"https://archive.org/download/046_20210820/026.mp3"},{"i":107,"book":7,"part":"27","n":"مسند عبد الله بن مسعود","d":"09:16:48","u":"https://archive.org/download/046_20210820/027.mp3"},{"i":107,"book":7,"part":"28","n":"مسند عبد الله بن عمر {1}","d":"08:01:57","u":"https://archive.org/download/046_20210820/028.mp3"},{"i":107,"book":7,"part":"29","n":"مسند عبد الله بن عمر {2}","d":"07:41:10","u":"https://archive.org/download/046_20210820/029.mp3"},{"i":107,"book":7,"part":"30","n":"مسند عبد الله بن عمرو بن العاص","d":"06:47:40","u":"https://archive.org/download/046_20210820/030.mp3"},{"i":107,"book":7,"part":"31","n":"مسند أبي رمثة","d":"00:13:42","u":"https://archive.org/download/046_20210820/031.mp3"},{"i":107,"book":7,"part":"32","n":"مسند أبى هريرة {1}","d":"04:01:57","u":"https://archive.org/download/046_20210820/032.mp3"},{"i":107,"book":7,"part":"33","n":"مسند أبى هريرة {2}","d":"04:03:44","u":"https://archive.org/download/046_20210820/033.mp3"},{"i":107,"book":7,"part":"34","n":"مسند أبى هريرة {3}","d":"04:04:19","u":"https://archive.org/download/046_20210820/034.mp3"},{"i":107,"book":7,"part":"35","n":"مسند أبى هريرة {4}","d":"04:04:55","u":"https://archive.org/download/046_20210820/035.mp3"},{"i":107,"book":7,"part":"36","n":"مسند أبى هريرة {5}","d":"04:02:20","u":"https://archive.org/download/046_20210820/036.mp3"},{"i":107,"book":7,"part":"37","n":"مسند أبى هريرة {6}","d":"03:49:05","u":"https://archive.org/download/046_20210820/037.mp3"},{"i":107,"book":7,"part":"38","n":"مسند أبى هريرة {7}","d":"03:36:14","u":"https://archive.org/download/046_20210820/038.mp3"},{"i":107,"book":7,"part":"39","n":"مسند أبى هريرة {8}","d":"04:05:15","u":"https://archive.org/download/046_20210820/039.mp3"},{"i":107,"book":7,"part":"40","n":"مسند أبى سعيد الخدري","d":"10:02:20","u":"https://archive.org/download/046_20210820/040.mp3"},{"i":107,"book":7,"part":"41","n":"مسند أنس بن مالك {1}","d":"04:01:13","u":"https://archive.org/download/046_20210820/041.mp3"},{"i":107,"book":7,"part":"42","n":"مسند أنس بن مالك {2}","d":"04:01:09","u":"https://archive.org/download/046_20210820/042.mp3"},{"i":107,"book":7,"part":"43","n":"مسند أنس بن مالك {3}","d":"04:02:06","u":"https://archive.org/download/046_20210820/043.mp3"},{"i":107,"book":7,"part":"44","n":"مسند أنس بن مالك {4}","d":"04:01:07","u":"https://archive.org/download/046_20210820/044.mp3"},{"i":107,"book":7,"part":"45","n":"مسند أنس بن مالك {5}","d":"04:12:39","u":"https://archive.org/download/046_20210820/045.mp3"},{"i":107,"book":7,"part":"46","n":"مسند جابر بن عبد الله","d":"11:17:59","u":"https://archive.org/download/046_20210820/046.mp3"},{"i":107,"book":7,"part":"47","n":"مسند المكيين","d":"09:59:35","u":"https://archive.org/download/046_20210820/047.mp3"},{"i":107,"book":7,"part":"48","n":"مسند المدنيين","d":"08:36:06","u":"https://archive.org/download/046_20210820/048.mp3"},{"i":107,"book":7,"part":"49","n":"مسند الشاميين {1}","d":"05:00:55","u":"https://archive.org/download/046_20210820/049.mp3"},{"i":107,"book":7,"part":"50","n":"مسند الشاميين {2}","d":"05:01:27","u":"https://archive.org/download/046_20210820/050.mp3"},{"i":107,"book":7,"part":"51","n":"مسند الشاميين {3}","d":"04:55:32","u":"https://archive.org/download/046_20210820/051.mp3"},{"i":107,"book":7,"part":"52","n":"مسند الكوفيين {1}","d":"06:02:28","u":"https://archive.org/download/046_20210820/052.mp3"},{"i":107,"book":7,"part":"53","n":"مسند الكوفيين {2}","d":"05:57:16","u":"https://archive.org/download/046_20210820/053.mp3"},{"i":107,"book":7,"part":"54","n":"مسند الكوفيين {3}","d":"06:05:30","u":"https://archive.org/download/046_20210820/054.mp3"},{"i":107,"book":7,"part":"55","n":"مسند البصريين {1}","d":"04:59:29","u":"https://archive.org/download/046_20210820/055.mp3"},{"i":107,"book":7,"part":"56","n":"مسند البصريين {2}","d":"04:03:44","u":"https://archive.org/download/046_20210820/056.mp3"},{"i":107,"book":7,"part":"57","n":"مسند البصريين {3}","d":"04:19:23","u":"https://archive.org/download/046_20210820/057.mp3"},{"i":107,"book":7,"part":"58","n":"مسند الأنصار {1}","d":"04:01:46","u":"https://archive.org/download/046_20210820/058.mp3"},{"i":107,"book":7,"part":"59","n":"مسند الأنصار {2}","d":"04:01:19","u":"https://archive.org/download/046_20210820/059.mp3"},{"i":107,"book":7,"part":"60","n":"مسند الأنصار {3}","d":"04:01:21","u":"https://archive.org/download/046_20210820/060.mp3"},{"i":107,"book":7,"part":"61","n":"مسند الأنصار {4}","d":"04:03:27","u":"https://archive.org/download/046_20210820/061.mp3"},{"i":107,"book":7,"part":"62","n":"مسند الأنصار {5}","d":"03:59:25","u":"https://archive.org/download/046_20210820/062.mp3"},{"i":107,"book":7,"part":"63","n":"مسند الأنصار {6}","d":"04:01:38","u":"https://archive.org/download/046_20210820/063.mp3"},{"i":107,"book":7,"part":"64","n":"مسند الأنصار {7}","d":"04:01:43","u":"https://archive.org/download/046_20210820/064.mp3"},{"i":107,"book":7,"part":"65","n":"مسند الأنصار {8}","d":"04:02:36","u":"https://archive.org/download/046_20210820/065.mp3"},{"i":107,"book":7,"part":"66","n":"مسند الأنصار {9}","d":"04:48:14","u":"https://archive.org/download/046_20210820/066.mp3"},{"i":107,"book":7,"part":"67","n":"مسند عائشة {1}","d":"04:00:42","u":"https://archive.org/download/046_20210820/067.mp3"},{"i":107,"book":7,"part":"68","n":"مسند عائشة {2}","d":"04:01:12","u":"https://archive.org/download/046_20210820/068.mp3"},{"i":107,"book":7,"part":"69","n":"مسند عائشة {3}","d":"04:02:01","u":"https://archive.org/download/046_20210820/069.mp3"},{"i":107,"book":7,"part":"70","n":"مسند عائشة {4}","d":"03:59:42","u":"https://archive.org/download/046_20210820/070.mp3"},{"i":107,"book":7,"part":"71","n":"مسند عائشة {5}","d":"03:58:51","u":"https://archive.org/download/046_20210820/071.mp3"},{"i":107,"book":7,"part":"72","n":"مسند عائشة {6}","d":"02:28:01","u":"https://archive.org/download/046_20210820/072.mp3"},{"i":107,"book":7,"part":"73","n":"مسند النساء","d":"08:01:25","u":"https://archive.org/download/046_20210820/073.mp3"},{"i":108,"book":8,"part":"1","n":"الأحاديث 1-273","d":"02:04:30","u":"https://archive.org/download/004_20200804_20200804/001.mp3"},{"i":108,"book":8,"part":"2","n":"الأحاديث 274 - 678","d":"02:02:22","u":"https://archive.org/download/004_20200804_20200804/002.mp3"},{"i":108,"book":8,"part":"3","n":"الأحاديث 0679 - 1262","d":"02:13:30","u":"https://archive.org/download/004_20200804_20200804/003.mp3"},{"i":108,"book":8,"part":"4","n":"الأحاديث 1263 - 1616","d":"02:04:05","u":"https://archive.org/download/004_20200804_20200804/005.mp3"},{"i":108,"book":8,"part":"5","n":"الأحاديث 1617 - 2004","d":"02:15:53","u":"https://archive.org/download/004_20200804_20200804/004.mp3"},{"i":108,"book":8,"part":"6","n":"الأحاديث 2005 - 2400","d":"02:00:32","u":"https://archive.org/download/004_20200804_20200804/006.mp3"},{"i":108,"book":8,"part":"7","n":"الأحاديث 2401 - 2674","d":"01:59:28","u":"https://archive.org/download/004_20200804_20200804/007.mp3"},{"i":108,"book":8,"part":"8","n":"الأحاديث 2675 - 3115","d":"02:08:57","u":"https://archive.org/download/004_20200804_20200804/008.mp3"},{"i":108,"book":8,"part":"9","n":"الأحاديث 3116 - 3546","d":"01:49:57","u":"https://archive.org/download/004_20200804_20200804/009.mp3"}]);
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
  if(r.book!=null)return readingRow(r);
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
  if($("#narration") && +$("#narration").value===j && $("#xRecords"))selectReading(xTracks[j]);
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
  if(r.book!=null && X.open && X.tab===4 && X.book===r.book && $("#xRecords"))selectReading(r);
  if(r.book==null)store("xLast", r.u);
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
    `<div class="xFoot"><button dir="auto" onclick="if(X.track.book!=null)openReadings(X.track.book);else location.hash='#discover/'+(X.track.i===8?'seerah/kamali':X.track.i===3?'seerah/qadhi':tafsirPaths[X.track.i]?'tafsir/'+tafsirPaths[X.track.i]:X.track.i>=5?'lectures':'podcasts')">${r.i === 14 || (r.i === 15 && !r.chapters) ? qName(r.c) + " · " + r.part + " · " : ""}${qEsc(r.n)}</button><small id="xTime">${failed ? t("Retry", "Réessayer", "إعادة المحاولة") : xHost(r.i)}</small><input dir="ltr" id="xSeek" type="range" min="0" max="${audio.duration || 1}" value="${audio.currentTime}" aria-label="Seek" oninput="if(Number.isFinite(audio.duration))audio.currentTime=+this.value"></div></div><div class="flex transport">` +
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
 $("#xBody").innerHTML=`<div class="xLine"><h2>${hMode()[1]}</h2>${sourceLink()}</div><div class="xGrid">${HIndex.map((b,i)=>`<button class="xCard hBook" onclick="xRead(${i})"><i>${ico("book-marked")}</i><span>${xBookName(i)}<small>${b.name}</small><small>${b.alt.toLocaleString(lang)} ${t("records","entrées","سجل")}</small><small class="accent">${listenLabel()} · ${readingTracks(i).length}</small></span></button>`).join("")}</div>`+xSavedBooks();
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
  body.innerHTML = `<div class="readerLinks">${btn("arrow-left", hBack(), "xGo(4)", "btn", hBack())}${sourceLink()}</div><div class="readerTitle"><h1>${xBookName(i)}</h1><small>${["Hadith Unlocked", "Open Hadith", "Hadith API"][mode]}</small></div><div class="xTools">${listenButton(i)}</div><div id="hPanel"><p role="status">${t("Loading the index…", "Chargement de l’index…", "جار تحميل الفهرس…")}</p></div>`;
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
    matchReadings();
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
  if(p>=0)selectReading(headingRecording(p,k));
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
  const stationName=j=>find(j)?.n || (j===500054?"Voice of Islam":"Radio Islam International");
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
    `<div class="xLine"><h2>${xTabs()[5]}</h2>${xLink(url, t("Official guide", "Grille officielle", "الجدول الرسمي"))}</div><div class="xTools">${[500050, 500054].map((j, i) => btn("radio", stationName(j), `X.station=${i};X.day=-1;xSchedule()`, "btn " + (i === X.station ? "primary" : ""), stationName(j))).join("")}</div><div class="xLine">${find(id)?.url ? xStation(id) : "<strong>"+stationName(id)+"</strong>"}<small>${tz} · ${clock}</small></div><div class="xTools">${Array.from(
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

function listenLabel(){return t("Listen in Arabic","Écouter en arabe","استمع بالعربية")}
function readingTracks(i){return lessonFolders.get("host-"+(100+i))}
function openReadings(i){
  if(X.open && X.tab===4 && X.book===i && $("#narration")){
    $("#narration").scrollIntoView({block:"center"});
  }else location.hash=hUrl(i,"",1);
}
function readingRow(r){
  const pos=read("time"+r.u,0);
  return `<article class="xRow"><bdi class="lessonNumber">${qEsc(String(r.part))}</bdi>${xPlayButton(r)}<div class="xText"><strong lang="ar" dir="rtl">${qEsc(r.n)}</strong><small>${xBookName(r.book)} · <bdi>${pos?xTime(pos)+" / ":""}${qEsc(r.d)}</bdi></small></div>${xSave(r)}</article>`;
}
function chapterName(s){
  return hNorm(s.replace(/[﵀-﷿]/g,"")).replace(/^\d+ /,"").replace(/^(كتاب|ابواب) /,"").replace(/ عن رسول الله$/,"").replace(/ى/g,"ي");
}
function matchReadings(){
  const headings=new Map(), recordings=new Map();
  function add(map,s,value){
    const key=chapterName(s);
    if(key)map.set(key,map.has(key)?null:value);
  }
  H.data.chapters.forEach(([name,start,subs],p)=>{
    add(headings,name,[p,-1]);
    if(X.book===7)subs.forEach(([sub],k)=>add(headings,sub,[p,k]));
  });
  readingTracks(X.book).forEach(r=>add(recordings,r.n,r));
  H.byHeading=new Map(); H.byRecording=new Map();
  for(const [key,r] of recordings){
    const place=headings.get(key);
    if(place && r){H.byHeading.set(place.join(),r); H.byRecording.set(r,place)}
  }
  const playing=X.track?.book===X.book;
  const first=H.data.rows.find(row=>row[0]===H.ref);
  const initial=playing?X.track:headingRecording(first?.[5]??0,first?.[6]??-1);
  selectReading(initial||readingTracks(X.book)[0]);
  if(playing && !H.ref && H.byRecording.has(X.track)){
    [H.part,H.sub]=H.byRecording.get(X.track);
  }
}
function headingRecording(p,k){
  return H.byHeading.get([p,k].join())||H.byHeading.get([p,-1].join());
}
function selectReading(r){
  const select=$("#narration");
  if(!select||!r)return;
  if(!Array.from(select.options).some(o=>+o.value===xTracks.indexOf(r))){
    $("#recordingFilter").value="";
    select.innerHTML=recordingOptions(readingTracks(X.book));
  }
  select.value=xTracks.indexOf(r);
  $("#narrationPlay").innerHTML=xPlayButton(r);
  $("#narrationSave").innerHTML=xSave(r);
  const place=H.byRecording.get(r);
  const jump=$("#narrationJump");
  jump.hidden=!place;
  jump.style.display=place?"":"none";
  $("#narrationNote").textContent=place?
    t("Chapter match · Audio timing varies by edition.","Chapitre correspondant · Le minutage varie selon l’édition.","تطابق العنوان · يختلف التوقيت حسب الطبعة."):
    t("Choose the text from the index. Recording numbers may differ.","Choisissez le texte dans l’index. La numérotation peut varier.","اختر النص من الفهرس، فقد يختلف ترقيم التسجيلات.");
}
function recordingOptions(tracks){
  return tracks.map(r=>`<option value="${xTracks.indexOf(r)}">${qEsc(String(r.part))} · ${qEsc(r.n)} (${qEsc(r.d)})</option>`).join("");
}
function filterRecordings(value){
  const v=hNorm(value), select=$("#narration");
  const tracks=readingTracks(X.book).filter(r=>/^\d+$/.test(v)?+r.part===+v:hNorm(r.n).includes(v));
  const previous=xTracks[+select.value];
  select.innerHTML=recordingOptions(tracks);
  if(tracks.length)selectReading(tracks.includes(previous)?previous:tracks[0]);
  else{
    $("#narrationPlay").innerHTML=$("#narrationSave").innerHTML="";
    $("#narrationJump").style.display="none";
    $("#narrationNote").textContent=t("No matching recordings","Aucun enregistrement","لا توجد نتائج");
  }
}
function jumpReading(){
  const place=H.byRecording.get(xTracks[+$("#narration").value]);
  if(place)hPick(...place);
}
function listenButton(i){
  const credit=i===8?"يوسف نوح أحمد":i>=6?"مؤسسة خزائن الرحمن العلمية":"متون";
  const jump=t("Show chapter","Voir le chapitre","عرض الباب");
  const search=t("Find recording","Chercher un enregistrement","البحث في التسجيلات");
  return `<section style="width:100%;min-width:0;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:12px 16px">
  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><strong class="accent">${listenLabel()}</strong><small><bdi>${credit}</bdi> · ${readingTracks(i).length}</small><input id="recordingFilter" type="search" dir="auto" style="margin-inline-start:auto;flex:0 1 230px;min-width:0;padding:7px 10px" oninput="filterRecordings(this.value)" placeholder="${search}" aria-label="${search}"></div>
  <div class="xTools" style="flex-wrap:nowrap;margin:8px 0"><span id="narrationPlay"></span>
  <select style="flex:1;min-width:0;width:0" lang="ar" dir="rtl" id="narration" aria-label="${listenLabel()}" onchange="selectReading(xTracks[+this.value]);xSync()">
  ${recordingOptions(readingTracks(i))}</select>
  <span id="narrationSave"></span></div>
  <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px"><button type="button" class="accent" id="narrationJump" onclick="jumpReading()" hidden>${jump}</button><small id="narrationNote"></small></div>
  </section>`;
}

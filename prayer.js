const P = {
  open: false,
  day: null,
  month: null,
  settings: JSON.parse(localStorage.getItem("prayerPrefs") || "null") || {
    place: ["Algiers", "DZ", 36.73225, 3.08746, "Africa/Algiers"],
    example: true,
    method: "MuslimWorldLeague",
    hanafi: false,
    shift: 0,
    hour12: false,
  },
  cache: new Map(),
};
const DAY = 86400000,
  pKeys = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];
const pNames = () => [
  t("Fajr", "Fajr", "الفجر"),
  t("Sunrise", "Lever", "الشروق"),
  t("Dhuhr", "Dhuhr", "الظهر"),
  t("Asr", "Asr", "العصر"),
  t("Maghrib", "Maghrib", "المغرب"),
  t("Isha", "Icha", "العشاء"),
];
const pSettingsName = () => t("Prayer settings", "Réglages", "إعدادات الصلاة");
const pTitle = () => t("Prayer times", "Horaires de prière", "مواقيت الصلاة");
const pMethods = () => ({
  MuslimWorldLeague: t(
    "Muslim World League",
    "Ligue islamique mondiale",
    "رابطة العالم الإسلامي",
  ),
  Egyptian: t(
    "Egyptian General Authority",
    "Autorité égyptienne",
    "الهيئة المصرية للمساحة",
  ),
  UmmAlQura: t(
    "Umm al-Qura, Makkah",
    "Oumm al-Qoura, La Mecque",
    "أم القرى، مكة",
  ),
  Karachi: "Karachi",
  NorthAmerica: "ISNA",
  Dubai: "Dubai",
  Kuwait: "Kuwait",
  Qatar: "Qatar",
  Singapore: "Singapore",
  Turkey: "Diyanet",
  MoonsightingCommittee: "Moonsighting Committee",
});
const pDate = (d, opts) =>
  new Intl.DateTimeFormat(lang + "-u-ca-gregory", {
    timeZone: "UTC",
    ...opts,
  }).format(d);
function pToday(now = Date.now()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: P.settings.place[4],
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const n = (k) => +parts.find((p) => p.type === k).value;
  return Date.UTC(n("year"), n("month") - 1, n("day"), 12);
}
const hFmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
function hijri(d) {
  const parts = hFmt.formatToParts(d + P.settings.shift * DAY);
  const n = (k) => parseInt(parts.find((p) => p.type === k).value);
  return [n("year"), n("month"), n("day")];
}
function hLabel(d, full = true) {
  return new Intl.DateTimeFormat(lang + "-u-ca-islamic-umalqura", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
    ...(full ? { day: "numeric" } : {}),
  }).format(d + P.settings.shift * DAY);
}
const hStart = (d) => d - (hijri(d)[2] - 1) * DAY;
function pTime(x, seconds = false) {
  if (!Number.isFinite(+x)) return "—";
  return new Intl.DateTimeFormat(lang, {
    timeZone: P.settings.place[4],
    hour: "2-digit",
    minute: "2-digit",
    ...(seconds ? { second: "2-digit" } : {}),
    hourCycle: P.settings.hour12 ? "h12" : "h23",
  }).format(x);
}
function pCalc(day) {
  if (P.cache.has(day)) return P.cache.get(day);
  let d = new Date(day),
    s = P.settings,
    coords = new Adh.Coordinates(s.place[2], s.place[3]);
  const params = Adh.CalculationMethod[s.method]();
  params.madhab = s.hanafi ? Adh.Madhab.Hanafi : Adh.Madhab.Shafi;
  params.highLatitudeRule = Adh.HighLatitudeRule.recommended(coords);
  if (s.method === "UmmAlQura" && hijri(day)[1] === 9)
    params.ishaInterval = 120;
  const pt = new Adh.PrayerTimes(
    coords,
    new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 12),
    params,
  );
  const times = pKeys.map((k) => +pt[k]);
  if (times.every(Number.isFinite)) {
    const offset = day - pToday(times[2]);
    for (let i = 0; i < 6; i++) times[i] += offset;
  }
  P.cache.set(day, times);
  return times;
}
function pNext(now) {
  let today = pToday(now),
    best;
  for (let day of [today - DAY, today, today + DAY])
    pCalc(day).forEach((time, i) => {
      if (i !== 1 && time > now && (!best || time < best.time))
        best = { day, time, i };
    });
  return best;
}
function openPrayer() {
  if (X.open) closeDiscover(false);
  if (L.open) closeLib(false);
  if (D.open) closeDaily(false);
  if (Q.open) closeQ(false);
  if (location.hash !== "#prayer") history.pushState(null, "", "#prayer");
  P.open = true;
  $("main").hidden = true;
  $("#prayer").hidden = false;
  P.day = P.today = pToday();
  P.month = hStart(P.day);
  P.cache.clear();
  render();
  $("#prayer").scrollTop = 0;
}
function closePrayer(reset) {
  P.open = false;
  $("#prayer").hidden = true;
  $("main").hidden = false;
  if (reset)
    history.replaceState(null, "", location.pathname + location.search);
  document.title = "UmmahWave · Islamic Radio";
}
function pLocation() {
  const a = P.settings.place;
  if (!a[1]) return t("Device location", "Position actuelle", "موقعي");
  return (
    (lang === "ar" && a[0] === "Algiers" ? "الجزائر" : a[0]) +
    ", " +
    country(a[1])
  );
}
const pChangeName = () =>
  t("Change location", "Changer de lieu", "تغيير الموقع");
function renderPrayer() {
  document.title = pTitle() + " · UmmahWave";
  const s = P.settings;
  $("#prayer").innerHTML =
    '<div class="pwrap"><div class="ptop flex space"><div><h1>' +
    pTitle() +
    '</h1><small id="pdate"></small></div><div class="flex">' +
    btn(
      "map-pin",
      pChangeName(),
      "pChoose()",
      "btn place",
      "<span>" + qEsc(pLocation()) + "</span>" + ico("chevron-down"),
    ) +
    btn("settings-2", pSettingsName(), "pSettings()", "btn") +
    "</div></div>" +
    '<div class="phero"><div class="pintro"><div class="pnext">' +
    ico("clock-4") +
    t("Next prayer", "Prochaine prière", "الصلاة القادمة") +
    '</div><div id="pname"></div><div id="pcount"></div></div><div class="plocal"><div id="pclock" dir="ltr"></div><span>' +
    qEsc(s.place[4].replaceAll("_", " ")) +
    "</span></div></div>" +
    (s.example
      ? '<button class="example" onclick="pChoose()">' +
        ico("map-pin") +
        t(
          "Algiers is an example. Choose your location.",
          "Alger est un exemple. Choisissez votre ville.",
          "الجزائر مثال. اختر موقعك.",
        ) +
        "</button>"
      : "") +
    '<div id="callPanel">'+callPanel()+'</div>' +
    '<div class="pcards"><section id="pschedule"></section><section id="pcompass"></section><section id="pcalendar"></section></div>' +
    '<div class="pfoot flex space">' +
    btn(
      "settings-2",
      pSettingsName(),
      "pSettings()",
      "",
      pMethods()[s.method] +
        " · " +
        (s.hanafi
          ? t("Hanafi", "Hanafite", "حنفي")
          : t("Standard Asr", "Asr standard", "العصر المعتاد")),
    ) +
    "<small>" +
    t(
      "Calculated times can differ from your local mosque.",
      "Les horaires peuvent varier selon la mosquée.",
      "قد تختلف الأوقات عن المسجد المحلي.",
    ) +
    "</small></div></div>";
  studyPrayer();
  pCompass();
  pTick(true);
}
function pTick(force = false) {
  if (!P.open) return;
  const now = Date.now(),
    today = pToday(now);
  if (today !== P.today) {
    if (P.day === P.today) {
      P.day = today;
      P.month = hStart(today);
    }
    P.today = today;
    force = true;
  }
  if (force || now >= P.next?.time) {
    P.next = pNext(now);
    $("#pdate").textContent =
      pDate(today, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }) +
      "  ·  " +
      hLabel(today);
    $("#pname").innerHTML = P.next
      ? pNames()[P.next.i] +
        ' <span dir="ltr">' +
        pTime(P.next.time) +
        "</span>"
      : "—";
    pSchedule();
    pCalendar();
  }
  studyFast(today,now);
  $("#pclock").textContent = pTime(now, true);
  let seconds = Math.ceil(((P.next?.time || now) - now) / 1000);
  const timer = [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  $("#pcount").innerHTML = P.next
    ? t("Starts in ", "Dans ", "بعد ") + '<b dir="ltr">' + timer + "</b>"
    : t("No upcoming time available", "Horaire indisponible", "الوقت غير متاح");
}
setInterval(() => pTick(), 1000);
function pPick(day) {
  P.day = day;
  P.month = hStart(day);
  pSchedule();
  pCalendar();
}
function pArrow(action, d) {
  return btn(
    (lang === "ar" ? -d : d) < 0 ? "chevron-left" : "chevron-right",
    d < 0
      ? t("Previous", "Précédent", "السابق")
      : t("Next", "Suivant", "التالي"),
    action,
    "parrow",
  );
}
function pSchedule() {
  const d = P.day,
    times = pCalc(d),
    now = d === P.today;
  const day = pDate(d, { day: "numeric", month: "short", year: "numeric" });
  $("#pschedule").innerHTML =
    '<div class="flex space"><h2>' +
    (now ? t("Today", "Aujourd’hui", "اليوم") : day) +
    '</h2><div class="flex">' +
    pArrow("pPick(P.day-DAY)", -1) +
    btn(
      "calendar-days",
      t("Today", "Aujourd’hui", "اليوم"),
      "pPick(P.today)",
      "parrow",
    ) +
    pArrow("pPick(P.day+DAY)", 1) +
    '</div></div><div class="ptimes">' +
    times
      .map(
        (time, i) =>
          '<div class="flex ptime ' +
          (P.next?.day === d && P.next.i === i ? "pactive" : "") +
          '">' +
          ico(
            ["moon-star", "sunrise", "sun", "sun-medium", "sunset", "moon"][i],
          ) +
          "<span>" +
          pNames()[i] +
          '</span><b dir="ltr">' +
          pTime(time) +
          "</b></div>",
      )
      .join("") +
    "</div>" +
    btn("calendar-range", pMonthlyName(), "pMonthly()", "btn", pMonthlyName()) +
    (!times.every(Number.isFinite)
      ? "<small>" +
        t(
          "Some solar events are unavailable at this latitude.",
          "Certains horaires sont indisponibles à cette latitude.",
          "بعض الأوقات غير متاحة عند هذا العرض.",
        ) +
        "</small>"
      : "");
}
const pMonthlyName = () =>
  t("Monthly timetable", "Horaires du mois", "مواقيت الشهر");
function pMonthly() {
  const d = new Date(P.day),
    year = d.getUTCFullYear(),
    month = d.getUTCMonth();
  let tr = "";
  for (
    let i = 1;
    i <= new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    i++
  ) {
    const day = Date.UTC(year, month, i, 12);
    tr +=
      '<tr class="' +
      (day === P.today ? "pactive" : "") +
      '"><th>' +
      i +
      "</th>" +
      pCalc(day)
        .map((x) => '<td dir="ltr">' + pTime(x) + "</td>")
        .join("") +
      "</tr>";
  }
  show(
    pDate(P.day, { month: "long", year: "numeric" }),
    '<div class="monthTable"><small>' +
      qEsc(pLocation()) +
      " · " +
      pMethods()[P.settings.method] +
      "</small><table><thead><tr><th>#</th>" +
      pNames()
        .map((n) => "<th>" + n + "</th>")
        .join("") +
      "</tr></thead><tbody>" +
      tr +
      "</tbody></table></div>",
  );
}
function pCompass() {
  let [, , lat, lng] = P.settings.place;
  const angle = Adh.Qibla(new Adh.Coordinates(lat, lng)),
    rad = Math.PI / 180;
  const km =
    6371 *
    Math.acos(
      Math.min(
        1,
        Math.sin(lat * rad) * Math.sin(21.4225241 * rad) +
          Math.cos(lat * rad) *
            Math.cos(21.4225241 * rad) *
            Math.cos((lng - 39.8261818) * rad),
      ),
    );
  let ticks = "";
  for (let n = 0; n < 72; n++)
    ticks +=
      '<path transform="rotate(' +
      n * 5 +
      ' 125 125)" d="M125 20v' +
      (n % 9 === 0 ? 12 : n % 3 === 0 ? 8 : 4) +
      '" stroke="' +
      (n % 9 === 0 ? "var(--mint)" : "var(--dim)") +
      '" opacity=".72"/>';
  const name = t("Qibla direction", "Direction de la Qibla", "اتجاه القبلة");
  $("#pcompass").innerHTML =
    "<h2>" +
    name +
    '</h2><svg class="dial" dir="ltr" viewBox="0 0 250 250" role="img" aria-label="' +
    name +
    " " +
    angle.toFixed(1) +
    '°"><circle cx="125" cy="125" r="113" fill="var(--bg)" stroke="var(--line)"/><circle cx="125" cy="125" r="80" fill="var(--card)" stroke="var(--line)"/>' +
    ticks +
    '<g text-anchor="middle" font-size="13" font-weight="700" fill="var(--dim)"><text x="125" y="49" fill="var(--mint)">N</text><text x="125" y="211">S</text><text x="43" y="130">W</text><text x="207" y="130">E</text></g><g transform="rotate(' +
    angle +
    ' 125 125)"><path d="M125 53L141 125L125 117L109 125Z" fill="var(--mint)"/><path d="M125 197L141 125L125 133L109 125Z" fill="var(--dim)" opacity=".5"/><circle cx="125" cy="125" r="11" fill="var(--bg)" stroke="var(--mint)" stroke-width="3"/><circle cx="125" cy="125" r="4" fill="var(--mint)"/></g></svg><strong class="bearing" dir="ltr">' +
    angle.toFixed(1) +
    "°</strong><small>" +
    Math.round(km).toLocaleString(lang) +
    " " +
    t("km to Makkah", "km de La Mecque", "كم إلى مكة") +
    "</small><p>" +
    (km < 10
      ? t(
          "Near the Kaaba, use your precise location and local signs.",
          "Près de la Kaaba, utilisez votre position précise et les indications locales.",
          "بالقرب من الكعبة استخدم موقعك الدقيق والإرشادات المحلية.",
        )
      : t(
          "Align N with true north. The green arrow points toward the Kaaba.",
          "Alignez N avec le nord vrai. La flèche verte indique la Kaaba.",
          "حاذِ N مع الشمال الحقيقي. يشير السهم الأخضر نحو الكعبة.",
        )) +
    "</p>";
}
function pOccasion(day) {
  let [, m, d] = hijri(day);
  return {
    101: t("Islamic New Year", "Nouvel an hégirien", "رأس السنة الهجرية"),
    110: t("Ashura", "Achoura", "عاشوراء"),
    901: t("Ramadan begins", "Début du ramadan", "أول رمضان"),
    1001: t("Eid al-Fitr", "Aïd el-Fitr", "عيد الفطر"),
    1209: t("Day of Arafah", "Jour de Arafat", "يوم عرفة"),
    1210: t("Eid al-Adha", "Aïd al-Adha", "عيد الأضحى"),
  }[m * 100 + d];
}
function pMove(n) {
  P.month = hStart(P.month + (n < 0 ? -1 : 32) * DAY);
  pCalendar();
}
function pCalendar() {
  let first = P.month,
    last = hStart(first + 32 * DAY),
    days = "",
    events = "";
  for (let i = 0; i < 7; i++)
    days +=
      "<small>" +
      pDate(Date.UTC(2024, 0, 7 + i), { weekday: "narrow" }) +
      "</small>";
  for (let i = 0; i < new Date(first).getUTCDay(); i++) days += "<span></span>";
  for (let x = first; x < last; x += DAY) {
    let name = pOccasion(x),
      greg = pDate(x, { day: "numeric", month: "short" });
    days += btn(
      "",
      hLabel(x) + " · " + greg + (name ? " · " + name : ""),
      "pPick(" + x + ")",
      "pday " +
        (x === P.day ? "chosen " : x === P.today ? "today " : "") +
        (name ? "event" : ""),
      String(hijri(x)[2]),
    );
    if (name)
      events += btn(
        "",
        name,
        "pPick(" + x + ")",
        "pevent",
        name + " · " + greg,
      );
  }
  $("#pcalendar").innerHTML =
    '<div class="flex space"><h2>' +
    t("Hijri calendar", "Calendrier hégirien", "التقويم الهجري") +
    "</h2>" +
    btn(
      "",
      t("Today", "Aujourd’hui", "اليوم"),
      "pPick(P.today)",
      "accent",
      t("Today", "Aujourd’hui", "اليوم"),
    ) +
    '</div><div class="pmonth flex space">' +
    pArrow("pMove(-1)", -1) +
    "<strong>" +
    hLabel(first, false) +
    "</strong>" +
    pArrow("pMove(1)", 1) +
    '</div><div class="pgrid">' +
    days +
    "</div>" +
    events +
    '<div class="pselected">' +
    (P.day >= first && P.day < last
      ? hLabel(P.day) +
        " · " +
        pDate(P.day, { day: "numeric", month: "short", year: "numeric" })
      : pDate(first, { day: "numeric", month: "short" }) +
        " – " +
        pDate(last - DAY, {
          day: "numeric",
          month: "short",
          year: "numeric",
        })) +
    "</div><small>" +
    t(
      "Umm al-Qura · Local moon sightings may differ.",
      "Oumm al-Qoura · Les observations locales peuvent varier.",
      "أم القرى · قد يختلف التاريخ حسب الرؤية المحلية.",
    ) +
    "</small>";
}
function pSave() {
  store("prayerPrefs", P.settings);
  P.cache.clear();
  if(callState.enabled)callState.next=pNext(Date.now());
  P.today = P.day = pToday();
  P.month = hStart(P.day);
  modal.close();
  renderPrayer();
}
function pChoose() {
  show(
    pChangeName(),
    btn(
      "locate-fixed",
      pChangeName(),
      "pGeo()",
      "btn primary",
      t("Use my location", "Utiliser ma position", "استخدم موقعي"),
    ) +
      '<p id="geostatus">' +
      t(
        "Your coordinates stay in this browser.",
        "Les coordonnées restent dans ce navigateur.",
        "تُحفظ إحداثياتك في هذا المتصفح فقط.",
      ) +
      '</p><label class="search">' +
      ico("search") +
      '<input id="pquery" type="search" autocomplete="off" placeholder="' +
      t("Search city", "Rechercher une ville", "ابحث عن مدينة") +
      '" oninput="pSearch()"></label><div id="plocations">…</div><small><a href="https://www.geonames.org/" target="_blank">GeoNames ↗</a></small>',
  );
  if (window.cityData) pSearch();
  else {
    let script = document.createElement("script");
    script.src = "cities.js";
    script.onload = pSearch;
    script.onerror = () => {
      if ($("#plocations"))
        $("#plocations").textContent = t(
          "Could not load cities.",
          "Villes indisponibles.",
          "تعذر تحميل المدن.",
        );
    };
    document.head.append(script);
  }
}
function pSearch() {
  if (!$("#pquery") || !window.cityData) return;
  const norm = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f\u064b-\u065f]/g, "")
      .toLowerCase()
      .trim();
  let key = norm($("#pquery").value),
    aliases = {
      alger: "algiers",
      الجزائر: "algiers",
      مكة: "makkah",
      mecca: "makkah",
      "la mecque": "makkah",
      "مكة المكرمة": "makkah",
      medina: "madinah",
      medine: "madinah",
      "المدينة المنورة": "madinah",
      القاهرة: "cairo",
      المدينة: "madinah",
      لندن: "london",
      باريس: "paris",
      وهران: "oran",
    };
  key = Object.hasOwn(aliases, key) ? aliases[key] : key;
  if (!P.index)
    P.index = cityData.map((a) => [a[0], a[5], a[6], ...a[7]].map(norm));
  let exact = [],
    start = [],
    contains = [];
  P.index.forEach((a, i) => {
    if (!key) {
      if (
        [
          "algiers",
          "makkah",
          "london",
          "cairo",
          "paris",
          "istanbul",
          "new york city",
          "jakarta",
        ].includes(a[0])
      )
        start.push(i);
    } else if (a.includes(key)) exact.push(i);
    else if (start.length < 16 && a.some((x) => x.startsWith(key)))
      start.push(i);
    else if (contains.length < 16 && a.some((x) => x.includes(key)))
      contains.push(i);
  });
  $("#plocations").innerHTML =
    [...exact, ...start, ...contains]
      .slice(0, 16)
      .map((i) => {
        let a = cityData[i];
        return btn(
          "map-pin",
          qEsc(a[0]).replaceAll('"', "&quot;"),
          "pSetCity(" + i + ")",
          "item",
          qEsc(a[0]) +
            "<small>" +
            country(a[1]) +
            " · " +
            a[4].split("/").pop().replaceAll("_", " ") +
            "</small>",
        );
      })
      .join("") ||
    "<p>" +
      t(
        "No city found. Try a larger nearby city.",
        "Essayez une ville voisine.",
        "جرب مدينة مجاورة.",
      ) +
      "</p>";
}
function pSetCity(i) {
  const a = cityData[i].slice(0, 5);
  try {
    new Intl.DateTimeFormat("en", { timeZone: a[4] });
  } catch {
    a[4] = zoneAt(a[2], a[3]);
  }
  P.settings.place = a;
  P.settings.example = false;
  pSave();
}
function pGeo() {
  const status = $("#geostatus");
  const error = () =>
    (status.textContent = t(
      "Location unavailable. Choose a city below.",
      "Position indisponible. Choisissez une ville.",
      "تعذر تحديد الموقع. اختر مدينة.",
    ));
  if (!navigator.geolocation) return error();
  status.textContent = t(
    "Finding location…",
    "Localisation…",
    "جارٍ تحديد الموقع…",
  );
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      if (!modal.open || !status.isConnected) return;
      try {
        let lat = +coords.latitude.toFixed(4),
          lng = +coords.longitude.toFixed(4),
          zone = zoneAt(lat, lng);
        new Intl.DateTimeFormat("en", { timeZone: zone });
        P.settings.place = ["", "", lat, lng, zone];
        P.settings.example = false;
        pSave();
      } catch {
        error();
      }
    },
    error,
    { timeout: 12000, maximumAge: 300000 },
  );
}
function pSettings() {
  const s = P.settings;
  function select(name, title, options, value) {
    return (
      "<label>" +
      title +
      '<select name="' +
      name +
      '">' +
      Object.entries(options)
        .map(
          ([k, x]) =>
            '<option value="' +
            k +
            '" ' +
            (k === String(value) ? "selected" : "") +
            ">" +
            x +
            "</option>",
        )
        .join("") +
      "</select></label>"
    );
  }
  show(
    pSettingsName(),
    '<form id="pprefs">' +
      select(
        "method",
        t("Calculation method", "Méthode de calcul", "طريقة الحساب"),
        pMethods(),
        s.method,
      ) +
      select(
        "hanafi",
        t("Asr calculation", "Calcul de Asr", "حساب العصر"),
        {
          false: t(
            "Standard (Shafi, Maliki, Hanbali)",
            "Standard (chaféite, malékite, hanbalite)",
            "شافعي، مالكي، حنبلي",
          ),
          true: t("Hanafi", "Hanafite", "حنفي"),
        },
        s.hanafi,
      ) +
      select(
        "hour12",
        t("Time format", "Format horaire", "تنسيق الوقت"),
        { false: "24 h", true: "12 h" },
        s.hour12,
      ) +
      select(
        "shift",
        t(
          "Hijri date adjustment (days)",
          "Décalage hégirien (jours)",
          "تعديل التاريخ الهجري بالأيام",
        ),
        { "-2": "−2", "-1": "−1", 0: "0", 1: "+1", 2: "+2" },
        s.shift,
      ) +
      "<p>" +
      qEsc(pLocation()) +
      " · " +
      s.place[4] +
      "<br>" +
      s.place[2] +
      "°, " +
      s.place[3] +
      '°</p><button class="btn primary">' +
      t("Save settings", "Enregistrer", "حفظ") +
      "</button></form>",
  );
  $("#pprefs").onsubmit = (e) => {
    e.preventDefault();
    let f = new FormData(e.target);
    Object.assign(s, {
      method: f.get("method"),
      hour12: f.get("hour12") === "true",
      hanafi: f.get("hanafi") === "true",
      shift: +f.get("shift"),
    });
    pSave();
  };
}

const callVoices=[["Ahmad Al-Nafees","https://cdn.aladhan.com/audio/adhans/a1.mp3"],["Hafiz Mustafa Özcan","https://cdn.aladhan.com/audio/adhans/a2.mp3"],["Mishary Rashid Alafasy","https://cdn.aladhan.com/audio/adhans/a4.mp3"],["Mansour Al-Zahrani","https://cdn.aladhan.com/audio/adhans/a11-mansour-al-zahrani.mp3"]];
const callAudio = new Audio();
callAudio.preload = "none";
const callState = { voice: Number(localStorage.getItem("uwVoice")) || 0, enabled:false, next:null, active:false, message:"", serial:0 };
if (!callVoices[callState.voice]) callState.voice = 0;
const callPreference="uwAthanEnabled";
function restoreCalls(){
  callState.enabled=!P.settings.example&&localStorage.getItem(callPreference)==="true";
  callState.next=callState.enabled?pNext(Date.now()):null;
}
// Restore before the initial render, including when a visitor opens another section.
// Only an explicit click on Enable & test or Test voice should play a sample.
restoreCalls();
window.addEventListener("storage",({key})=>{
  if(key==="prayerPrefs"){
    const prefs=read(key,null);
    if(!prefs){callState.enabled=false;callState.next=null;stopCall();return;}
    P.settings=prefs;P.cache.clear();
    restoreCalls();
    if(P.open)openPrayer();
  }else if(key===callPreference){
    restoreCalls();
    if(!callState.enabled)stopCall();
  }else if(key==="uwVoice"){
    const voice=Number(localStorage.getItem(key));
    callState.voice=callVoices[voice]?voice:0;
  }else if(key===null){
    callState.enabled=false;callState.next=null;stopCall();return;
  }else return;
  paintCall();
});
const athanName = () => t("Athan","Adhan","الأذان");
function callPanel(){
  const s=callState;
  const enable=s.enabled?t("Turn off","Désactiver","إيقاف الأذان"):P.settings.example?pChangeName():t("Enable & test","Activer et tester","تفعيل وتجربة");
  const preview=s.active?t("Stop","Arrêter","إيقاف"):t("Test voice","Tester la voix","تجربة الصوت");
  const hint=t("Saved in this browser for all five prayers. Keep this tab open and your device awake. If sound is blocked, tap Test voice.","Réglage enregistré dans ce navigateur pour les cinq prières. Gardez cet onglet ouvert et l’appareil éveillé. Si le son est bloqué, touchez Tester la voix.","يُحفظ الإعداد في هذا المتصفح للصلوات الخمس. اترك التبويب مفتوحًا والجهاز مستيقظًا. إذا حُظر الصوت، اضغط على تجربة الصوت.");
  const next=s.enabled&&s.next?" · "+pNames()[s.next.i]+" "+pTime(s.next.time):"";
  return `<div style="padding:14px 16px;border:1px solid var(--line);border-radius:16px;background:var(--panel);margin:14px 0">
    <div class="xTools" style="margin:0 0 8px;gap:10px">
      <strong style="margin-inline-end:auto">${athanName()} · <span class="accent">${s.enabled?t("On","Activé","مفعّل"):t("Off","Désactivé","متوقف")}${next}</span></strong>
      <select style="flex:1 1 190px;max-width:280px;min-width:145px" aria-label="${athanName()}" onchange="chooseVoice(+this.value)">${callVoices.map(([name],i)=>`<option value="${i}" ${i===s.voice?"selected":""}>${name}</option>`).join("")}</select>
      ${btn(s.active?"pause":"play",preview,"testCall()","btn",preview)}
      ${btn(s.enabled?"":"clock-4",enable,"toggleCalls()","btn "+(s.enabled?"":"primary"),enable)}
    </div>
    <small>${hint}</small><div role="status" class="accent" style="overflow-wrap:anywhere">${qEsc(s.message)}</div></div>`;
}
function paintCall(){
  const panel=$("#callPanel");
  if(panel)panel.innerHTML=callPanel();
  let bar=$("#callBanner");
  if(!bar){
    bar=document.createElement("div");bar.id="callBanner";
    bar.style.cssText="position:fixed;bottom:calc(var(--bottom) + 10px);left:50%;transform:translateX(-50%);z-index:1000;max-width:94vw;width:max-content;background:var(--panel);color:var(--ink);padding:10px 14px;border:1px solid var(--line);border-radius:14px;box-shadow:0 6px 24px #0004;gap:12px;align-items:center";
    document.body.append(bar);
  }
  const stop=t("Stop","Arrêter","إيقاف");
  bar.style.display=callState.active||callState.error?"flex":"none";
  bar.innerHTML=callState.active||callState.error?`<span role="status">${qEsc(callState.message)}</span>`+btn("",callState.active?stop:"×","stopCall()","btn",callState.active?stop:"×"):"";
}
function stopCall(){
  const s=callState;
  ++s.serial;clearTimeout(s.timer);s.active=s.error=false;s.message="";
  callAudio.pause();callAudio.removeAttribute("src");callAudio.load();
  paintCall();
}
function chooseVoice(i){
  stopCall();callState.voice=i;store("uwVoice",i);paintCall();
}
function testCall(){
  if(callState.active)stopCall();else startCall(-1);
}
function startCall(i){
  const s=callState;
  if(s.active)stopCall();
  const serial=++s.serial;
  s.active=true;s.error=false;
  s.message=(i<0?t("Test","Essai","تجربة"):pNames()[i])+" · "+callVoices[s.voice][0];
  if(!audio.paused)audio.pause();
  callAudio.src=callVoices[s.voice][1];
  function fail(e){
    if(serial!==s.serial)return;
    stopCall();s.error=true;
    if(e?.name==="NotAllowedError"){
      s.message=t("Sound blocked. Allow site audio, then tap Test voice in Prayer.","Son bloqué. Autorisez le son, puis touchez Tester la voix dans Prière.","الصوت محظور. اسمح بصوت الموقع ثم اضغط على تجربة الصوت في قسم الصلاة.");
    }else s.message=t("Athan unavailable. Check your connection or try another voice.","Adhan indisponible. Vérifiez la connexion ou changez de voix.","تعذر تشغيل الأذان. تحقق من الاتصال أو جرب صوتًا آخر.");
    paintCall();
  }
  s.timer=setTimeout(()=>fail(),20000);
  callAudio.play().then(()=>{
    if(serial!==s.serial)return;
    clearTimeout(s.timer);
    if(i<0)s.timer=setTimeout(stopCall,10000);
  }).catch(fail);
  paintCall();
}
callAudio.addEventListener("ended",stopCall);
callAudio.addEventListener("error",()=>{
  if(callState.active&&callAudio.error){
    stopCall();callState.error=true;
    callState.message=t("Athan audio failed. Try another voice.","Échec audio. Essayez une autre voix.","تعذر تشغيل الأذان. جرب صوتًا آخر.");
    paintCall();
  }
});
document.addEventListener("DOMContentLoaded",()=>audio.addEventListener("play",()=>{if(callState.active)stopCall()}));
function toggleCalls(){
  if(P.settings.example)return pChoose();
  const s=callState;
  s.enabled=!s.enabled;
  store(callPreference,s.enabled);
  s.next=s.enabled?pNext(Date.now()):null;
  if(s.enabled)startCall(-1);else stopCall();
}
function checkCalls(now=Date.now()){
  const s=callState;
  if(!s.enabled)return;
  if(!s.next){s.next=pNext(now);return}
  if(now<s.next.time)return;
  const due=s.next;
  s.next=pNext(now);
  paintCall();
  if(now-due.time>=120000)return;
  const fire=()=>{
    if(!s.enabled||Date.now()-due.time>=120000||read("uwCallTime",0)===due.time)return;
    store("uwCallTime",due.time);
    startCall(due.i);
  };
  if(navigator.locks)navigator.locks.request("ummahwave-athan",fire).catch(fire);
  else fire();
}
setInterval(checkCalls,5000);
document.addEventListener("visibilitychange",()=>checkCalls());
window.addEventListener("pageshow",()=>checkCalls());

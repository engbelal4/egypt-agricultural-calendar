
"use strict";

const TIME_ZONE = "Africa/Cairo";

const copticMonths = [
  "توت", "بابه", "هاتور", "كيهك",
  "طوبه", "أمشير", "برمهات", "برموده",
  "بشنس", "بؤونه", "أبيب", "مسرى", "النسيء"
];

const seasonByMonth = [
  "الفيضان (آخت)", "الفيضان (آخت)", "الفيضان (آخت)",
  "الفيضان (آخت)", "النماء (برت)", "النماء (برت)",
  "النماء (برت)", "النماء (برت)", "الحصاد (شمو)",
  "الحصاد (شمو)", "الحصاد (شمو)", "الحصاد (شمو)",
  "أيام النسيء"
];

function getParts(date, calendar) {
  return new Intl.DateTimeFormat(
    `ar-EG-u-ca-${calendar}-nu-latn`,
    {
      timeZone: TIME_ZONE,
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  ).formatToParts(date);
}

function getCopticDate(date) {
  const parts = getParts(date, "coptic");
  const day = parts.find(p => p.type === "day")?.value;
  const month = parts.find(p => p.type === "month")?.value;
  const monthIndex = copticMonths.indexOf(month);

  return {
    day,
    month: month || "غير متاح",
    monthIndex: monthIndex >= 0 ? monthIndex : 0
  };
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function updateClock() {
  const now = new Date();

  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(now);

  const gregorian = new Intl.DateTimeFormat("ar-EG", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(now);

  const hijri = new Intl.DateTimeFormat(
    "ar-EG-u-ca-islamic-umalqura",
    {
      timeZone: TIME_ZONE,
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  ).format(now);

  const coptic = getCopticDate(now);
  const copticText = `${coptic.day} ${coptic.month}`;

  setText("time", time);
  setText("gregorian", gregorian);
  setText("hijri", hijri);
  setText("coptic", copticText);
  setText("monthName", coptic.month);
  setText("seasonName", seasonByMonth[coptic.monthIndex]);
  setText("calGreg", gregorian);
  setText("calHijri", hijri);
  setText("calCoptic", copticText);
}

function showTab(tab) {
  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === tab);
  });

  document.querySelectorAll("nav button").forEach(button => {
    button.classList.toggle("active", button.dataset.tab === tab);
  });
}

document.querySelectorAll("[data-tab]").forEach(button => {
  button.addEventListener("click", () => showTab(button.dataset.tab));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showTab(button.dataset.go));
});

const fontButton = document.getElementById("fontBtn");

if (fontButton) {
  fontButton.addEventListener("click", () => {
    document.body.classList.toggle("large-text");
  });
}

updateClock();
setInterval(updateClock, 1000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch(error => console.log("Service Worker:", error));
  });
}
"use strict";

const TIME_ZONE = "Africa/Cairo";

const copticMonths = [
  "توت", "بابه", "هاتور", "كيهك",
  "طوبه", "أمشير", "برمهات", "برموده",
  "بشنس", "بؤونه", "أبيب", "مسرى", "النسيء"
];

const seasonByMonth = [
  "الفيضان (آخت)", "الفيضان (آخت)", "الفيضان (آخت)",
  "الفيضان (آخت)", "النماء (برت)", "النماء (برت)",
  "النماء (برت)", "النماء (برت)", "الحصاد (شمو)",
  "الحصاد (شمو)", "الحصاد (شمو)", "الحصاد (شمو)",
  "أيام النسيء"
];

function getParts(date, calendar) {
  return new Intl.DateTimeFormat(
    `ar-EG-u-ca-${calendar}-nu-latn`,
    {
      timeZone: TIME_ZONE,
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  ).formatToParts(date);
}

function getCopticDate(date) {
  const parts = getParts(date, "coptic");
  const day = parts.find(p => p.type === "day")?.value;
  const month = parts.find(p => p.type === "month")?.value;
  const monthIndex = copticMonths.indexOf(month);

  return {
    day,
    month: month || "غير متاح",
    monthIndex: monthIndex >= 0 ? monthIndex : 0
  };
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function updateClock() {
  const now = new Date();

  const time = new Intl.DateTimeFormat("ar-EG", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(now);

  const gregorian = new Intl.DateTimeFormat("ar-EG", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(now);

  const hijri = new Intl.DateTimeFormat(
    "ar-EG-u-ca-islamic-umalqura",
    {
      timeZone: TIME_ZONE,
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  ).format(now);

  const coptic = getCopticDate(now);
  const copticText = `${coptic.day} ${coptic.month}`;

  setText("time", time);
  setText("gregorian", gregorian);
  setText("hijri", hijri);
  setText("coptic", copticText);
  setText("monthName", coptic.month);
  setText("seasonName", seasonByMonth[coptic.monthIndex]);
  setText("calGreg", gregorian);
  setText("calHijri", hijri);
  setText("calCoptic", copticText);
}

function showTab(tab) {
  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === tab);
  });

  document.querySelectorAll("nav button").forEach(button => {
    button.classList.toggle("active", button.dataset.tab === tab);
  });
}

document.querySelectorAll("[data-tab]").forEach(button => {
  button.addEventListener("click", () => showTab(button.dataset.tab));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showTab(button.dataset.go));
});

const fontButton = document.getElementById("fontBtn");

if (fontButton) {
  fontButton.addEventListener("click", () => {
    document.body.classList.toggle("large-text");
  });
}

updateClock();
setInterval(updateClock, 1000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch(error => console.log("Service Worker:", error));
  });
}


"use strict";

// ========================================
// 1. بيانات التقويم الزراعي المصري
// ========================================

const copticMonths = [
  "توت", "بابه", "هاتور", "كيهك",
  "طوبه", "أمشير", "برمهات", "برموده",
  "بشنس", "بؤونه", "أبيب", "مسرى", "النسيء"
];

const seasonByMonth = [
  "الفيضان (آخت)",
  "الفيضان (آخت)",
  "الفيضان (آخت)",
  "الفيضان (آخت)",
  "النماء (برت)",
  "النماء (برت)",
  "النماء (برت)",
  "النماء (برت)",
  "الحصاد (شمو)",
  "الحصاد (شمو)",
  "الحصاد (شمو)",
  "الحصاد (شمو)",
  "أيام النسيء"
];

const TIME_ZONE = "Africa/Cairo";

// ========================================
// 2. أدوات التاريخ
// ========================================

function getDateParts(date, calendar) {
  const formatter = new Intl.DateTimeFormat(
    `ar-EG-u-ca-${calendar}-nu-latn`,
    {
      timeZone: TIME_ZONE,
      day: "numeric",
      month: "numeric",
      year: "numeric"
    }
  );

  const parts = formatter.formatToParts(date);
  const result = {};

  parts.forEach(part => {
    if (part.type !== "literal") {
      result[part.type] = part.value;
    }
  });

  return result;
}

// ========================================
// 3. حساب التاريخ القبطي
// ========================================

function getCopticDate(date) {
  try {
    const parts = getDateParts(date, "coptic");

    const day = Number(parts.day);
    const monthIndex = Number(parts.month) - 1;
    const year = Number(parts.year);

    if (
      Number.isInteger(day) &&
      monthIndex >= 0 &&
      monthIndex < 13
    ) {
      return {
        day,
        monthIndex,
        month: copticMonths[monthIndex],
        year,
        season: seasonByMonth[monthIndex]
      };
    }
  } catch (error) {
    console.warn("Coptic calendar unavailable:", error);
  }

  // طريقة احتياطية عند عدم دعم التقويم القبطي
  const parts = getDateParts(date, "gregory");
  const y = Number(parts.year);
  const m = Number(parts.month);
  const d = Number(parts.day);

  const current = Date.UTC(y, m - 1, d);

  let start = Date.UTC(y, 8, 11);

  if (current < start) {
    const previousCopticYear = y - 284;
    const previousIsLeap = previousCopticYear % 4 === 3;

    start = Date.UTC(
      y,
      8,
      previousIsLeap ? 12 : 11
    );
  }

  const dayIndex = Math.floor(
    (current - start) / 86400000
  );

  const monthIndex = Math.min(
    Math.floor(dayIndex / 30),
    12
  );

  return {
    day: dayIndex % 30 + 1,
    monthIndex,
    month: copticMonths[monthIndex],
    year: null,
    season: seasonByMonth[monthIndex]
  };
}

// ========================================
// 4. التاريخ الهجري
// ========================================

function getHijriDate(date) {
  try {
    return new Intl.DateTimeFormat(
      "ar-EG-u-ca-islamic-umalqura",
      {
        timeZone: TIME_ZONE,
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    ).format(date);
  } catch (error) {
    console.warn("Hijri calendar error:", error);
    return "تعذر حساب التاريخ الهجري";
  }
}

// ========================================
// 5. تحديث الساعة والتواريخ
// ========================================

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

function updateClock() {
  const now = new Date();

  // الساعة المصرية بنظام 12 ساعة
  const time = new Intl.DateTimeFormat(
    "ar-EG",
    {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }
  ).format(now);

  // التاريخ الميلادي
  const greg = new Intl.DateTimeFormat(
    "ar-EG-u-ca-gregory",
    {
      timeZone: TIME_ZONE,
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }
  ).format(now);

  // التاريخ الهجري
  const hijri = getHijriDate(now);

  // التاريخ القبطي
  const coptic = getCopticDate(now);

  const copticText =
    `${coptic.day} ${coptic.month}`;

  // تحديث الشاشة الرئيسية
  setText("time", time);
  setText("gregorian", greg);
  setText("hijri", hijri);
  setText("coptic", copticText);

  // تحديث معلومات الموسم
  setText("monthName", coptic.month);
  setText("seasonName", coptic.season);

  // تحديث صفحة التقويم
  setText("calGreg", greg);
  setText("calHijri", hijri);
  setText("calCoptic", copticText);
}

// ========================================
// 6. التنقل بين صفحات التطبيق
// ========================================

function showTab(tab) {
  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.toggle(
      "active",
      panel.id === tab
    );
  });

  document.querySelectorAll("nav button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.tab === tab
    );
  });
}

// ========================================
// 7. تشغيل أزرار التطبيق
// ========================================

document.querySelectorAll("[data-tab]").forEach(button => {
  button.addEventListener("click", () => {
    showTab(button.dataset.tab);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showTab(button.dataset.go);
  });
});

// ========================================
// 8. تكبير الخط
// ========================================

const fontBtn = document.getElementById("fontBtn");

if (fontBtn) {
  fontBtn.addEventListener("click", () => {
    document.body.classList.toggle("large-text");
  });
}

// ========================================
// 9. تشغيل الساعة
// ========================================

updateClock();

setInterval(updateClock, 1000);

// ========================================
// 10. دعم العمل دون إنترنت
// ========================================

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch(error => {
        console.warn("Service Worker:", error);
      });
  });
}

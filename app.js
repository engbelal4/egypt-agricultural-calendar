"use strict";

/* إعدادات التطبيق */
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

/* قاعدة محاصيل أولية */
const crops = [
  {
    name: "القمح",
    category: "محاصيل حقلية",
    description: "محصول شتوي استراتيجي. تختلف مواعيد الزراعة حسب المنطقة والصنف."
  },
  {
    name: "الأرز",
    category: "محاصيل حقلية",
    description: "محصول صيفي يحتاج إلى إدارة دقيقة للمياه، وتراعى مناطق زراعته المسموح بها."
  },
  {
    name: "الذرة الشامية",
    category: "محاصيل حقلية",
    description: "محصول صيفي، وتتأثر مواعيد زراعته بدرجة الحرارة والمنطقة."
  },
  {
    name: "القطن",
    category: "محاصيل حقلية",
    description: "محصول صيفي يحتاج إلى الالتزام بالتوصيات الرسمية للصنف وموعد الزراعة."
  },
  {
    name: "الفول البلدي",
    category: "محاصيل حقلية",
    description: "محصول شتوي بقولي، وتختلف خدمته حسب طبيعة الأرض."
  },
  {
    name: "البرسيم",
    category: "محاصيل علفية",
    description: "محصول علفي شتوي، وتختلف الحشات وإدارة الري حسب النمو."
  },
  {
    name: "الطماطم",
    category: "محاصيل خضر",
    description: "تزرع في عروات متعددة، وتختلف الخدمة حسب العروة والظروف المناخية."
  },
  {
    name: "البطاطس",
    category: "محاصيل خضر",
    description: "لها عروات مختلفة، ويجب تحديد العروة والمنطقة قبل وضع برنامج الخدمة."
  },
  {
    name: "البصل",
    category: "محاصيل خضر",
    description: "محصول مهم، وتختلف مواعيد الشتل والحصاد باختلاف المنطقة والصنف."
  },
  {
    name: "الثوم",
    category: "محاصيل خضر",
    description: "محصول شتوي، وتتأثر جودة الإنتاج بموعد الزراعة وإدارة الري."
  },
  {
    name: "الخيار",
    category: "محاصيل خضر",
    description: "يمكن إنتاجه في عروات متعددة، وتراعى الحرارة وطريقة الزراعة."
  },
  {
    name: "الفلفل",
    category: "محاصيل خضر",
    description: "محصول خضر تتغير مواعيد إنتاجه حسب العروة والظروف المناخية."
  }
];

/* أدوات مساعدة */
function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function getDateParts(date, calendar) {
  return new Intl.DateTimeFormat(
    `ar-EG-u-ca-${calendar}`,
    {
      timeZone: TIME_ZONE,
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  ).formatToParts(date);
}

/* التاريخ القبطي */
function getCopticDate(date) {
  try {
    const parts = getDateParts(date, "coptic");
    const day = parts.find(p => p.type === "day")?.value;
    const month = parts.find(p => p.type === "month")?.value;

    let monthIndex = copticMonths.indexOf(month);

    if (monthIndex < 0) {
      monthIndex = copticMonths.findIndex(
        item => month && month.includes(item)
      );
    }

    return {
      day: day || "",
      month: month || "غير متاح",
      monthIndex: monthIndex >= 0 ? monthIndex : 0
    };
  } catch (error) {
    console.error("Coptic calendar error:", error);
    return {
      day: "",
      month: "غير متاح",
      monthIndex: 0
    };
  }
}

/* تحديث الساعة والتواريخ */
function updateClock() {
  const now = new Date();

  try {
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

  } catch (error) {
    console.error("Clock error:", error);
  }
}

/* التنقل بين الأقسام */
function showTab(tab) {
  const target = document.getElementById(tab);

  if (!target || !target.classList.contains("panel")) return;

  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === tab);
  });

  document.querySelectorAll("nav button").forEach(button => {
    button.classList.toggle("active", button.dataset.tab === tab);
  });
}

/* قاعدة بيانات المحاصيل والبحث */
function renderCrops() {
  const searchInput = document.getElementById("cropSearch");
  const governorateInput = document.getElementById("cropGovernorate");
  const results = document.getElementById("cropResults");

  if (!searchInput || !governorateInput || !results) return;

  const searchText = searchInput.value.trim().toLowerCase();
  const governorate = governorateInput.value;

  const filteredCrops = crops.filter(crop =>
    crop.name.toLowerCase().includes(searchText) ||
    crop.category.toLowerCase().includes(searchText)
  );

  results.replaceChildren();

  const locationNote = document.createElement("p");
  locationNote.className = "muted";
  locationNote.textContent = `المحافظة المختارة: ${governorate}`;
  results.appendChild(locationNote);

  if (filteredCrops.length === 0) {
    const message = document.createElement("p");
    message.textContent = "لم يتم العثور على محصول بهذا الاسم.";
    results.appendChild(message);
    return;
  }

  filteredCrops.forEach(crop => {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = "🌱 " + crop.name;

    const category = document.createElement("p");
    category.className = "muted";
    category.textContent = crop.category;

    const description = document.createElement("p");
    description.textContent = crop.description;

    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(description);

    results.appendChild(card);
  });

  const note = document.createElement("p");
  note.className = "muted";
  note.textContent =
    "هذه معلومات تعريفية أولية وليست جدول مواعيد أو توصية زراعية معتمدة.";
  results.appendChild(note);
}

/* تشغيل التطبيق */
function initializeApp() {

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

  const fontButton = document.getElementById("fontBtn");

  if (fontButton) {
    fontButton.addEventListener("click", () => {
      document.body.classList.toggle("large-text");
    });
  }

  const searchInput = document.getElementById("cropSearch");
  const governorateInput = document.getElementById("cropGovernorate");

  if (searchInput) {
    searchInput.addEventListener("input", renderCrops);
  }

  if (governorateInput) {
    governorateInput.addEventListener("change", renderCrops);
  }

  renderCrops();
  updateClock();

  setInterval(updateClock, 1000);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .catch(error => {
          console.log("Service Worker:", error);
        });
    });
  }
}

initializeApp();

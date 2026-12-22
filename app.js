const copticMonths = ["توت","بابه","هاتور","كيهك","طوبه","أمشير","برمهات","برموده","بشنس","بؤونه","أبيب","مسرى","النسيء"];
const seasonByMonth = ["الفيضان (آخت)","الفيضان (آخت)","الفيضان (آخت)","الفيضان (آخت)","النماء (برت)","النماء (برت)","النماء (برت)","النماء (برت)","الحصاد (شمو)","الحصاد (شمو)","الحصاد (شمو)","الحصاد (شمو)","أيام النسيء"];

function getCopticDate(date) {
  // Coptic New Year is 11 September in Gregorian years, or 12 September
  // in the Gregorian year preceding a Coptic leap year.
  const y = date.getFullYear();
  let start = new Date(y, 8, 11);
  if (date < start) {
    const previousCopticYear = y - 284;
    const previousIsLeap = previousCopticYear % 4 === 3;
    start = new Date(y, 8, previousIsLeap ? 12 : 11);
  }
  const dayIndex = Math.floor((date - start) / 86400000);
  const monthIndex = Math.floor(dayIndex / 30);
  const day = (dayIndex % 30) + 1;
  return {day, monthIndex: Math.min(monthIndex, 12), month: copticMonths[Math.min(monthIndex, 12)]};
}
function updateClock() {
  const now = new Date();
  document.getElementById("time").textContent = new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now);
  const greg = new Intl.DateTimeFormat("ar-EG-u-nu-latn",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(now);
  document.getElementById("gregorian").textContent = greg;
  const hijri = new Intl.DateTimeFormat("ar-EG-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(now);
  const c = getCopticDate(now);
  const copticText = `${c.day} ${c.month}`;
  document.getElementById("hijri").textContent = hijri;
  document.getElementById("coptic").textContent = copticText;
  document.getElementById("monthName").textContent = c.month;
  document.getElementById("seasonName").textContent = seasonByMonth[c.monthIndex];
  document.getElementById("calGreg").textContent = greg;
  document.getElementById("calHijri").textContent = hijri;
  document.getElementById("calCoptic").textContent = copticText;
}
function showTab(tab) {
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===tab));
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));
document.getElementById("fontBtn").addEventListener("click",()=>{
  document.body.classList.toggle("large-text");
});
updateClock();
setInterval(updateClock,1000);
if ("serviceWorker" in navigator) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}

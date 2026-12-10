(function () {
  var currentLang = "en";
  var langSelect = document.getElementById("lang-select");
  var timeNode = document.getElementById("system-time");
  var dateNode = document.getElementById("system-date");

  var translations = {
    en: {
      brandSub: "Console utility interface",
      themeLabel: "Theme",
      langLabel: "Lang",
      hostStatus: "HOST INTERFACE READY",
      heroTitle: "System <span>Console</span>",
      introText: "Wobkot exploit host interface for supported PS4 firmware. Runtime output and process messages will appear in the console below.",
      metaPlatform: "Platform",
      metaFirmware: "Firmware range",
      metaOutput: "Output",
      metaOutputVal: "Live runtime console",
      metaClock: "System clock",
      termTitle: "EXECUTION LOG",
      termTag: "WOBKOT / SYSTEM",
      termFootLeft: "● Console output",
      termFootRight: "Keep this page open while running",
      footerText: "Wobkot PS4 Exploit Host · Interface refresh",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      months: [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ]
    },
    id: {
      brandSub: "Antarmuka utilitas konsol",
      themeLabel: "Tema",
      langLabel: "Bahasa",
      hostStatus: "ANTARMUKA HOST SIAP",
      heroTitle: "Konsol <span>Sistem</span>",
      introText: "Antarmuka host exploit Wobkot untuk firmware PS4 yang didukung. Output runtime dan pesan proses akan muncul di konsol di bawah ini.",
      metaPlatform: "Platform",
      metaFirmware: "Rentang firmware",
      metaOutput: "Keluaran",
      metaOutputVal: "Konsol runtime langsung",
      metaClock: "Jam sistem",
      termTitle: "LOG EKSEKUSI",
      termTag: "WOBKOT / SISTEM",
      termFootLeft: "● Output konsol",
      termFootRight: "Biarkan halaman ini tetap terbuka saat berjalan",
      footerText: "Wobkot PS4 Exploit Host · Pembaruan antarmuka",
      days: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
      months: [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
      ]
    }
  };

  function updateSystemClock() {
    if (!timeNode || !dateNode) return;
    var now = new Date();
    var hours = String(now.getHours()).padStart(2, "0");
    var minutes = String(now.getMinutes()).padStart(2, "0");
    var seconds = String(now.getSeconds()).padStart(2, "0");
    var dict = translations[currentLang] || translations.en;

    timeNode.textContent = hours + ":" + minutes + ":" + seconds;
    if (currentLang === "id") {
      dateNode.textContent = dict.days[now.getDay()] + ", " + now.getDate() + " " +
        dict.months[now.getMonth()] + " " + now.getFullYear();
    } else {
      dateNode.textContent = dict.days[now.getDay()] + ", " + dict.months[now.getMonth()] + " " +
        now.getDate() + ", " + now.getFullYear();
    }
  }

  function applyLanguage(lang) {
    if (!translations[lang]) lang = "en";
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);
    if (langSelect) langSelect.value = lang;

    var dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    updateSystemClock();
    try {
      localStorage.setItem("wobkot_lang", lang);
    } catch (e) {}
  }

  if (langSelect) {
    langSelect.addEventListener("change", function () {
      applyLanguage(this.value);
    });
  }

  try {
    var savedLang = localStorage.getItem("wobkot_lang");
    if (savedLang) applyLanguage(savedLang);
    else updateSystemClock();
  } catch (e) {
    updateSystemClock();
  }

  window.setInterval(updateSystemClock, 1000);
})();
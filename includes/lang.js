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
      brandSub: "Interface utilitaire de console",
      themeLabel: "Thème",
      langLabel: "Langue",
      hostStatus: "INTERFACE HÔTE PRÊTE",
      heroTitle: "<span>Console</span> système",
      introText: "Interface hôte d'exploitation Wobkot pour les firmwares PS4 pris en charge. Les sorties d'exécution et les messages de processus s'afficheront dans la console ci-dessous.",
      metaPlatform: "Plateforme",
      metaFirmware: "Plage de firmwares",
      metaOutput: "Sortie",
      metaOutputVal: "Console d'exécution en temps réel",
      metaClock: "Horloge système",
      termTitle: "JOURNAL D'EXÉCUTION",
      termTag: "WOBKOT / SYSTÈME",
      termFootLeft: "● Sortie console",
      termFootRight: "Gardez cette page ouverte pendant l'exécution",
      footerText: "Hôte d'exploitation PS4 Wobkot · Actualisation de l'interface",
      days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
      months: [
        "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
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
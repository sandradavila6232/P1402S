(function () {
  var themes = {
    "wobkot-cyan": {
      scheme: "dark", bg: "#080d18",
      g1: "rgba(49, 108, 190, .22)", g2: "rgba(34, 211, 196, .12)",
      panel: "rgba(17, 26, 43, .82)", panel2: "rgba(12, 20, 35, .62)",
      line: "rgba(148, 163, 184, .15)", muted: "#8290a8", text: "#e8eef9", soft: "#93a1b8",
      accent: "#42e8e0", aBg: "rgba(66, 232, 224, .09)", aBorder: "rgba(66, 232, 224, .35)", aGlow: "rgba(66, 232, 224, .12)",
      dot: "#63e6a5", tBg: "rgba(8, 13, 24, .92)", tHead: "rgba(20, 31, 50, .72)",
      tBody: "linear-gradient(145deg, rgba(12, 20, 35, .7), rgba(5, 10, 19, .95))", tText: "#c6d2e4"
    },
    "ps4-blue": {
      scheme: "dark", bg: "#050b1f",
      g1: "rgba(0, 112, 209, .32)", g2: "rgba(56, 189, 248, .15)",
      panel: "rgba(11, 23, 54, .82)", panel2: "rgba(8, 17, 42, .65)",
      line: "rgba(96, 165, 250, .2)", muted: "#7fa4d8", text: "#eff6ff", soft: "#9ec2f5",
      accent: "#38bdf8", aBg: "rgba(56, 189, 248, .12)", aBorder: "rgba(56, 189, 248, .4)", aGlow: "rgba(0, 112, 209, .25)",
      dot: "#4ade80", tBg: "rgba(4, 10, 28, .94)", tHead: "rgba(12, 28, 66, .75)",
      tBody: "linear-gradient(145deg, rgba(8, 18, 45, .8), rgba(3, 8, 22, .96))", tText: "#dbeafe"
    },
    "goldhen": {
      scheme: "dark", bg: "#120d05",
      g1: "rgba(245, 158, 11, .24)", g2: "rgba(217, 119, 6, .12)",
      panel: "rgba(33, 24, 10, .82)", panel2: "rgba(24, 17, 7, .65)",
      line: "rgba(251, 191, 36, .18)", muted: "#b59b6d", text: "#fef3c7", soft: "#d6be92",
      accent: "#fbbf24", aBg: "rgba(251, 191, 36, .12)", aBorder: "rgba(251, 191, 36, .4)", aGlow: "rgba(245, 158, 11, .2)",
      dot: "#fbbf24", tBg: "rgba(15, 11, 4, .94)", tHead: "rgba(38, 28, 12, .75)",
      tBody: "linear-gradient(145deg, rgba(25, 18, 8, .8), rgba(10, 7, 2, .96))", tText: "#fde68a"
    },
    "matrix": {
      scheme: "dark", bg: "#030b04",
      g1: "rgba(34, 197, 94, .2)", g2: "rgba(16, 185, 129, .1)",
      panel: "rgba(7, 22, 10, .85)", panel2: "rgba(5, 16, 7, .7)",
      line: "rgba(74, 222, 128, .2)", muted: "#589c6b", text: "#dcfce7", soft: "#86efac",
      accent: "#22c55e", aBg: "rgba(34, 197, 94, .12)", aBorder: "rgba(34, 197, 94, .45)", aGlow: "rgba(34, 197, 94, .2)",
      dot: "#4ade80", tBg: "rgba(2, 8, 3, .95)", tHead: "rgba(8, 26, 12, .8)",
      tBody: "linear-gradient(145deg, rgba(5, 18, 8, .85), rgba(1, 5, 2, .98))", tText: "#4ade80"
    },
    "crimson": {
      scheme: "dark", bg: "#140608",
      g1: "rgba(225, 29, 72, .25)", g2: "rgba(244, 63, 94, .12)",
      panel: "rgba(36, 12, 17, .82)", panel2: "rgba(26, 8, 12, .65)",
      line: "rgba(251, 113, 133, .18)", muted: "#b57a84", text: "#ffe4e6", soft: "#fda4af",
      accent: "#fb7185", aBg: "rgba(251, 113, 133, .12)", aBorder: "rgba(251, 113, 133, .4)", aGlow: "rgba(225, 29, 72, .22)",
      dot: "#fb7185", tBg: "rgba(16, 5, 7, .94)", tHead: "rgba(42, 14, 20, .75)",
      tBody: "linear-gradient(145deg, rgba(28, 9, 13, .8), rgba(11, 3, 5, .96))", tText: "#fecdd3"
    },
    "cyberpunk": {
      scheme: "dark", bg: "#0d0618",
      g1: "rgba(236, 72, 153, .28)", g2: "rgba(6, 182, 212, .22)",
      panel: "rgba(24, 13, 44, .82)", panel2: "rgba(18, 9, 34, .65)",
      line: "rgba(244, 114, 182, .22)", muted: "#a584c4", text: "#fdf2f8", soft: "#f5d0fe",
      accent: "#f472b6", aBg: "rgba(244, 114, 182, .12)", aBorder: "rgba(244, 114, 182, .45)", aGlow: "rgba(236, 72, 153, .25)",
      dot: "#22d3ee", tBg: "rgba(10, 5, 20, .94)", tHead: "rgba(30, 16, 54, .78)",
      tBody: "linear-gradient(145deg, rgba(20, 10, 38, .82), rgba(7, 3, 14, .97))", tText: "#f0abfc"
    },
    "dracula": {
      scheme: "dark", bg: "#191a21",
      g1: "rgba(189, 147, 249, .22)", g2: "rgba(255, 121, 198, .12)",
      panel: "rgba(40, 42, 54, .85)", panel2: "rgba(33, 34, 44, .7)",
      line: "rgba(98, 114, 164, .3)", muted: "#6272a4", text: "#f8f8f2", soft: "#bd93f9",
      accent: "#bd93f9", aBg: "rgba(189, 147, 249, .12)", aBorder: "rgba(189, 147, 249, .4)", aGlow: "rgba(189, 147, 249, .18)",
      dot: "#50fa7b", tBg: "rgba(25, 26, 33, .95)", tHead: "rgba(40, 42, 54, .85)",
      tBody: "linear-gradient(145deg, rgba(33, 34, 44, .85), rgba(21, 22, 28, .97))", tText: "#f8f8f2"
    },
    "nord": {
      scheme: "dark", bg: "#242933",
      g1: "rgba(136, 192, 208, .2)", g2: "rgba(129, 161, 193, .14)",
      panel: "rgba(46, 52, 64, .85)", panel2: "rgba(59, 66, 82, .65)",
      line: "rgba(129, 161, 193, .22)", muted: "#81a1c1", text: "#eceff4", soft: "#d8dee9",
      accent: "#88c0d0", aBg: "rgba(136, 192, 208, .12)", aBorder: "rgba(136, 192, 208, .4)", aGlow: "rgba(136, 192, 208, .16)",
      dot: "#a3be8c", tBg: "rgba(36, 41, 51, .94)", tHead: "rgba(46, 52, 64, .85)",
      tBody: "linear-gradient(145deg, rgba(46, 52, 64, .85), rgba(30, 34, 42, .96))", tText: "#e5e9f0"
    },
    "emerald": {
      scheme: "dark", bg: "#05140f",
      g1: "rgba(16, 185, 129, .24)", g2: "rgba(52, 211, 153, .12)",
      panel: "rgba(10, 33, 25, .82)", panel2: "rgba(7, 24, 18, .65)",
      line: "rgba(52, 211, 153, .18)", muted: "#6ea894", text: "#ecfdf5", soft: "#a7f3d0",
      accent: "#34d399", aBg: "rgba(52, 211, 153, .12)", aBorder: "rgba(52, 211, 153, .4)", aGlow: "rgba(16, 185, 129, .2)",
      dot: "#34d399", tBg: "rgba(4, 16, 12, .94)", tHead: "rgba(12, 38, 29, .78)",
      tBody: "linear-gradient(145deg, rgba(8, 26, 20, .82), rgba(3, 12, 9, .96))", tText: "#d1fae5"
    },
    "sunset": {
      scheme: "dark", bg: "#160a07",
      g1: "rgba(249, 115, 22, .25)", g2: "rgba(234, 88, 12, .14)",
      panel: "rgba(38, 18, 12, .82)", panel2: "rgba(28, 13, 8, .65)",
      line: "rgba(251, 146, 60, .2)", muted: "#b88672", text: "#fff7ed", soft: "#fed7aa",
      accent: "#fb923c", aBg: "rgba(251, 146, 60, .12)", aBorder: "rgba(251, 146, 60, .4)", aGlow: "rgba(249, 115, 22, .2)",
      dot: "#4ade80", tBg: "rgba(18, 8, 5, .94)", tHead: "rgba(44, 21, 14, .78)",
      tBody: "linear-gradient(145deg, rgba(30, 14, 9, .82), rgba(12, 5, 3, .96))", tText: "#ffedd5"
    },
    "amoled": {
      scheme: "dark", bg: "#000000",
      g1: "rgba(255, 255, 255, .06)", g2: "rgba(56, 189, 248, .06)",
      panel: "rgba(12, 12, 14, .9)", panel2: "rgba(8, 8, 10, .85)",
      line: "rgba(255, 255, 255, .14)", muted: "#71717a", text: "#fafafa", soft: "#a1a1aa",
      accent: "#38bdf8", aBg: "rgba(56, 189, 248, .1)", aBorder: "rgba(56, 189, 248, .35)", aGlow: "rgba(56, 189, 248, .15)",
      dot: "#4ade80", tBg: "#000000", tHead: "rgba(18, 18, 20, .9)",
      tBody: "linear-gradient(145deg, #070708, #000000)", tText: "#e4e4e7"
    },
    "synthwave": {
      scheme: "dark", bg: "#170b2b",
      g1: "rgba(255, 126, 219, .24)", g2: "rgba(54, 249, 246, .18)",
      panel: "rgba(36, 19, 64, .82)", panel2: "rgba(27, 14, 50, .68)",
      line: "rgba(255, 126, 219, .22)", muted: "#9d82c7", text: "#fdf4ff", soft: "#e9d5ff",
      accent: "#36f9f6", aBg: "rgba(54, 249, 246, .12)", aBorder: "rgba(54, 249, 246, .42)", aGlow: "rgba(54, 249, 246, .2)",
      dot: "#ff7edb", tBg: "rgba(19, 9, 36, .94)", tHead: "rgba(42, 22, 74, .78)",
      tBody: "linear-gradient(145deg, rgba(29, 15, 52, .84), rgba(12, 5, 24, .97))", tText: "#f3e8ff"
    },
    "ocean": {
      scheme: "dark", bg: "#04131c",
      g1: "rgba(2, 132, 199, .26)", g2: "rgba(20, 184, 166, .15)",
      panel: "rgba(9, 30, 43, .82)", panel2: "rgba(6, 22, 32, .66)",
      line: "rgba(56, 189, 248, .18)", muted: "#6c9bb5", text: "#f0f9ff", soft: "#bae6fd",
      accent: "#2dd4bf", aBg: "rgba(45, 212, 191, .12)", aBorder: "rgba(45, 212, 191, .4)", aGlow: "rgba(20, 184, 166, .2)",
      dot: "#2dd4bf", tBg: "rgba(3, 15, 22, .94)", tHead: "rgba(11, 35, 50, .78)",
      tBody: "linear-gradient(145deg, rgba(7, 25, 36, .82), rgba(2, 11, 16, .96))", tText: "#ccfbf1"
    },
    "royal": {
      scheme: "dark", bg: "#10091d",
      g1: "rgba(147, 51, 234, .26)", g2: "rgba(192, 132, 252, .14)",
      panel: "rgba(27, 16, 48, .82)", panel2: "rgba(20, 11, 36, .66)",
      line: "rgba(192, 132, 252, .2)", muted: "#9880bd", text: "#faf5ff", soft: "#e9d5ff",
      accent: "#c084fc", aBg: "rgba(192, 132, 252, .12)", aBorder: "rgba(192, 132, 252, .4)", aGlow: "rgba(147, 51, 234, .22)",
      dot: "#c084fc", tBg: "rgba(13, 7, 24, .94)", tHead: "rgba(32, 19, 56, .78)",
      tBody: "linear-gradient(145deg, rgba(22, 13, 40, .82), rgba(9, 4, 18, .96))", tText: "#f3e8ff"
    },
    "toxic": {
      scheme: "dark", bg: "#0b1104",
      g1: "rgba(132, 204, 22, .22)", g2: "rgba(163, 230, 53, .12)",
      panel: "rgba(21, 31, 9, .84)", panel2: "rgba(15, 23, 6, .68)",
      line: "rgba(163, 230, 53, .2)", muted: "#849e5c", text: "#f7fee7", soft: "#d9f99d",
      accent: "#a3e635", aBg: "rgba(163, 230, 53, .12)", aBorder: "rgba(163, 230, 53, .42)", aGlow: "rgba(132, 204, 22, .2)",
      dot: "#a3e635", tBg: "rgba(9, 14, 3, .95)", tHead: "rgba(25, 36, 11, .8)",
      tBody: "linear-gradient(145deg, rgba(17, 25, 7, .84), rgba(6, 10, 2, .97))", tText: "#ecfccb"
    },
    "monokai": {
      scheme: "dark", bg: "#1e1f1c",
      g1: "rgba(249, 38, 114, .18)", g2: "rgba(166, 226, 46, .12)",
      panel: "rgba(39, 40, 34, .86)", panel2: "rgba(32, 33, 28, .72)",
      line: "rgba(117, 113, 94, .28)", muted: "#75715e", text: "#f8f8f2", soft: "#cfcfc2",
      accent: "#a6e22e", aBg: "rgba(166, 226, 46, .12)", aBorder: "rgba(166, 226, 46, .4)", aGlow: "rgba(166, 226, 46, .16)",
      dot: "#f92672", tBg: "rgba(26, 27, 23, .95)", tHead: "rgba(45, 46, 39, .85)",
      tBody: "linear-gradient(145deg, rgba(35, 36, 30, .86), rgba(20, 21, 18, .97))", tText: "#f8f8f2"
    },
    "sakura": {
      scheme: "dark", bg: "#170b12",
      g1: "rgba(244, 114, 182, .22)", g2: "rgba(251, 207, 232, .12)",
      panel: "rgba(38, 18, 30, .82)", panel2: "rgba(28, 13, 22, .66)",
      line: "rgba(249, 168, 212, .2)", muted: "#b5829e", text: "#fdf2f8", soft: "#fbcfe8",
      accent: "#f9a8d4", aBg: "rgba(249, 168, 212, .12)", aBorder: "rgba(249, 168, 212, .4)", aGlow: "rgba(244, 114, 182, .2)",
      dot: "#f9a8d4", tBg: "rgba(19, 9, 15, .94)", tHead: "rgba(44, 21, 35, .78)",
      tBody: "linear-gradient(145deg, rgba(30, 14, 24, .82), rgba(13, 6, 10, .96))", tText: "#fce7f3"
    },
    "arctic-light": {
      scheme: "light", bg: "#f1f5f9",
      g1: "rgba(14, 165, 233, .14)", g2: "rgba(59, 130, 246, .1)",
      panel: "rgba(255, 255, 255, .88)", panel2: "rgba(248, 250, 252, .85)",
      line: "rgba(15, 23, 42, .12)", muted: "#64748b", text: "#0f172a", soft: "#475569",
      accent: "#0284c7", aBg: "rgba(2, 132, 199, .1)", aBorder: "rgba(2, 132, 199, .35)", aGlow: "rgba(2, 132, 199, .15)",
      dot: "#10b981", tBg: "#0f172a", tHead: "#1e293b",
      tBody: "linear-gradient(145deg, #0f172a, #090d16)", tText: "#e2e8f0"
    },
    "solarized-light": {
      scheme: "light", bg: "#fdf6e3",
      g1: "rgba(38, 139, 210, .12)", g2: "rgba(42, 161, 152, .1)",
      panel: "rgba(238, 232, 213, .88)", panel2: "rgba(253, 246, 227, .85)",
      line: "rgba(101, 123, 131, .2)", muted: "#657b83", text: "#073642", soft: "#586e75",
      accent: "#268bd2", aBg: "rgba(38, 139, 210, .12)", aBorder: "rgba(38, 139, 210, .38)", aGlow: "rgba(38, 139, 210, .15)",
      dot: "#859900", tBg: "#002b36", tHead: "#073642",
      tBody: "linear-gradient(145deg, #002b36, #001f27)", tText: "#93a1a1"
    },
    "slate-mono": {
      scheme: "dark", bg: "#0f1115",
      g1: "rgba(148, 163, 184, .14)", g2: "rgba(203, 213, 225, .08)",
      panel: "rgba(24, 27, 34, .85)", panel2: "rgba(18, 20, 26, .7)",
      line: "rgba(148, 163, 184, .18)", muted: "#8892a0", text: "#f1f5f9", soft: "#cbd5e1",
      accent: "#e2e8f0", aBg: "rgba(226, 232, 240, .1)", aBorder: "rgba(226, 232, 240, .35)", aGlow: "rgba(226, 232, 240, .14)",
      dot: "#e2e8f0", tBg: "rgba(11, 13, 17, .95)", tHead: "rgba(28, 31, 39, .82)",
      tBody: "linear-gradient(145deg, rgba(18, 20, 26, .85), rgba(8, 9, 12, .97))", tText: "#cbd5e1"
    }
  };

  function applyTheme(name) {
    var validName = themes[name] ? name : "wobkot-cyan";
    var t = themes[validName];
    var root = document.documentElement;

    root.style.colorScheme = t.scheme;
    root.style.setProperty("--bg", t.bg);
    root.style.setProperty("--bg-glow-1", t.g1);
    root.style.setProperty("--bg-glow-2", t.g2);
    root.style.setProperty("--panel", t.panel);
    root.style.setProperty("--panel-2", t.panel2);
    root.style.setProperty("--line", t.line);
    root.style.setProperty("--muted", t.muted);
    root.style.setProperty("--text", t.text);
    root.style.setProperty("--text-soft", t.soft);
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--accent-bg", t.aBg);
    root.style.setProperty("--accent-border", t.aBorder);
    root.style.setProperty("--accent-glow", t.aGlow);
    root.style.setProperty("--status-dot", t.dot);
    root.style.setProperty("--term-bg", t.tBg);
    root.style.setProperty("--term-head", t.tHead);
    root.style.setProperty("--term-body", t.tBody);
    root.style.setProperty("--term-text", t.tText);

    var metaTheme = document.getElementById("meta-theme-color");
    var themeSelect = document.getElementById("theme-select");
    if (metaTheme) metaTheme.setAttribute("content", t.bg);
    if (themeSelect) themeSelect.value = validName;

    try {
      localStorage.setItem("wobkot_theme", validName);
    } catch (e) {}
  }

  // Terapkan langsung sebelum body dirender (mencegah kedipan tema)
  var initialTheme = "wobkot-cyan";
  try {
    var savedTheme = localStorage.getItem("wobkot_theme");
    if (savedTheme && themes[savedTheme]) initialTheme = savedTheme;
  } catch (e) {}
  applyTheme(initialTheme);

  // Pasang event listener & sinkronkan dropdown saat DOM siap
  document.addEventListener("DOMContentLoaded", function () {
    var themeSelect = document.getElementById("theme-select");
    if (themeSelect) {
      themeSelect.value = initialTheme;
      themeSelect.addEventListener("change", function () {
        applyTheme(this.value);
      });
    }
  });
})();
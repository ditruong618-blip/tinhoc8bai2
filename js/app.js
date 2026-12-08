/* =========================================================
   APP CONTROLLER – Scrollspy, Progress, XP & Preferences
   ========================================================= */
window.LESSON_APP = (function () {
  const D = window.LESSON_DATA;
  const STORAGE_KEY = D.meta.storageKey;

  let store = loadStore();
  let fontScale = Number(store.fontScale) || 1;

  const CHECKPOINTS_LIST = [
    "act1a", "act1b", "act2a", "cp2b", "act3a", "act3b", "mission4", "tab1", "tab2", "shield"
  ];

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      // Ignore storage quota errors in restricted mode
    }
  }

  function getSaved(key, fallback) {
    if (store.data && Object.prototype.hasOwnProperty.call(store.data, key)) {
      return store.data[key];
    }
    return fallback;
  }

  function setSaved(key, value) {
    if (!store.data) store.data = {};
    store.data[key] = value;
    saveStore();
  }

  function toast(msg, kind) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast" + (kind ? " is-" + kind : "");
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function getXP() {
    return Number(store.xp) || 0;
  }

  function markCheckpoint(key, bonus, label) {
    if (!store.checkpoints) store.checkpoints = {};
    if (store.checkpoints[key]) return;
    store.checkpoints[key] = true;
    store.xp = getXP() + (bonus || 20);
    saveStore();
    updateProgressUI();
    toast(`+${bonus} XP: ${label}`, "success");
  }

  function markSimUsed(key) {
    if (!store.sims) store.sims = {};
    if (store.sims[key]) return;
    store.sims[key] = true;
    store.xp = getXP() + 10;
    saveStore();
    updateProgressUI();
  }

  function isMissionDone(id) {
    const cp = store.checkpoints || {};
    if (id === "zone-0") return true;
    if (id === "zone-1") return Boolean(cp.act1a && cp.act1b);
    if (id === "zone-2") return Boolean(cp.act2a && cp.cp2b);
    if (id === "zone-3") return Boolean(cp.act3a && cp.act3b);
    if (id === "zone-4") return Boolean(cp.mission4);
    if (id === "zone-5") return Boolean(cp.tab1 || cp.tab2);
    if (id === "zone-6") return Boolean(cp.shield);
    return false;
  }

  function updateProgressUI() {
    const cp = store.checkpoints || {};
    const doneCp = CHECKPOINTS_LIST.filter((k) => cp[k]).length;
    const pct = Math.round((doneCp / CHECKPOINTS_LIST.length) * 100);

    const fill = document.getElementById("progress-fill");
    const pctText = document.getElementById("progress-percent");
    const xpVal = document.getElementById("xp-value");
    const railXp = document.getElementById("rail-xp-count");
    const railDone = document.getElementById("rail-done-count");

    if (fill) fill.style.width = pct + "%";
    if (pctText) pctText.textContent = pct + "%";
    if (xpVal) xpVal.textContent = String(getXP());
    if (railXp) railXp.textContent = getXP() + " XP";

    const missionsCompleted = ["zone-1", "zone-2", "zone-3", "zone-4", "zone-5", "zone-6"].filter(isMissionDone).length;
    if (railDone) railDone.textContent = `${missionsCompleted}/6`;

    document.querySelectorAll(".rail-link").forEach((link) => {
      const mId = link.dataset.mission;
      const done = mId !== "zone-0" && isMissionDone(mId);
      link.classList.toggle("is-done", done);
      const dot = link.querySelector(".rail-dot");
      if (dot) dot.textContent = done ? "✓" : link.dataset.num;
    });

    document.querySelectorAll(".mobile-mission-chip").forEach((chip) => {
      const mId = chip.dataset.mission;
      chip.classList.toggle("is-done", mId !== "zone-0" && isMissionDone(mId));
    });
  }

  function buildNavigation() {
    const railList = document.getElementById("rail-list");
    const mobileStrip = document.getElementById("mobile-mission-strip");

    if (railList) {
      railList.innerHTML = D.missions.map((m, i) => `
        <li>
          <a href="#${m.id}" class="rail-link ${i === 0 ? "is-active" : ""}" data-mission="${m.id}" data-num="${i}">
            <span class="rail-dot">${i}</span>
            <span><strong>${m.short}:</strong> ${m.title}</span>
          </a>
        </li>
      `).join("");
    }

    if (mobileStrip) {
      mobileStrip.innerHTML = D.missions.map((m, i) => `
        <a href="#${m.id}" class="mobile-mission-chip ${i === 0 ? "is-active" : ""}" data-mission="${m.id}">${m.short}</a>
      `).join("");
    }
  }

  function initScrollspy() {
    const sections = document.querySelectorAll(".learning-zone[data-mission]");
    if (!sections.length) return;

    function setActive(id) {
      document.querySelectorAll(".rail-link").forEach((a) => a.classList.toggle("is-active", a.dataset.mission === id));
      document.querySelectorAll(".mobile-mission-chip").forEach((a) => a.classList.toggle("is-active", a.dataset.mission === id));
    }

    if ("IntersectionObserver" in window) {
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(entry.target.dataset.mission);
            }
          });
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
      );
      sections.forEach((sec) => navObs.observe(sec));

      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      document.querySelectorAll(".reveal-ready").forEach((el) => revealObs.observe(el));
    } else {
      document.querySelectorAll(".reveal-ready").forEach((el) => el.classList.add("is-visible"));
    }
  }

  function initControls() {
    const btnDown = document.getElementById("btn-font-down");
    const btnUp = document.getElementById("btn-font-up");
    const label = document.getElementById("font-scale-label");
    const btnRestart = document.getElementById("btn-restart-lesson");

    function applyFontScale() {
      document.documentElement.style.setProperty("--font-scale", String(fontScale));
      if (label) label.textContent = Math.round(fontScale * 100) + "%";
      store.fontScale = fontScale;
      saveStore();
    }
    applyFontScale();

    if (btnDown) {
      btnDown.addEventListener("click", () => {
        fontScale = Math.max(0.9, Math.round((fontScale - 0.05) * 100) / 100);
        applyFontScale();
      });
    }
    if (btnUp) {
      btnUp.addEventListener("click", () => {
        fontScale = Math.min(1.25, Math.round((fontScale + 0.05) * 100) / 100);
        applyFontScale();
      });
    }

    if (btnRestart) {
      btnRestart.addEventListener("click", () => {
        if (window.confirm("Bạn muốn xoá tiến trình hiện tại và ôn tập lại từ đầu?")) {
          localStorage.removeItem(STORAGE_KEY);
          window.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(() => window.location.reload(), 250);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    buildNavigation();
    initControls();
    window.SIMULATIONS.initAll();
    window.INTERACTIONS.initAll();
    updateProgressUI();
    initScrollspy();
  });

  return {
    getSaved,
    setSaved,
    markCheckpoint,
    markSimUsed,
    getXP,
    toast
  };
})();

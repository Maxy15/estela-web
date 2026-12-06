// Menú móvil, baja estimulación y fases de la crisis. Todas las páginas se leen completas sin esto.
// Script clásico (no módulo) para que también funcione abriendo el HTML con doble clic.
(function () {
const root = document.documentElement;
const STORAGE_KEY = "estela-tema";

function systemPrefersDark() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function currentTheme() {
  return root.getAttribute("data-theme") || (systemPrefersDark() ? "dark" : "light");
}

// "Baja estimulación": fondo noche y nada se mueve. Se recuerda en este navegador.
function setupStimToggle() {
  const buttons = document.querySelectorAll("[data-theme-toggle]");
  const update = () => {
    const on = currentTheme() === "dark";
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(on)));
  };
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      update();
    })
  );
  update();
}

function setupMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;
  const close = menu.querySelector("[data-menu-close]");
  const focusables = () => menu.querySelectorAll("a[href], button:not([disabled])");

  const open = () => {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    close.focus();
  };
  const shut = () => {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    toggle.focus();
  };

  toggle.addEventListener("click", open);
  close.addEventListener("click", shut);
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return shut();
    if (e.key !== "Tab") return;
    const f = focusables();
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => {
    if (e.matches && !menu.hidden) shut();
  });
}

// Fases de una crisis: pestañas accesibles. Sin JS se leen las cuatro, una bajo otra.
function setupTabs() {
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
    const select = (i, focus) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i, false));
      t.addEventListener("keydown", (e) => {
        const n = tabs.length;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); select((i + 1) % n, true); }
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); select((i - 1 + n) % n, true); }
        else if (e.key === "Home") { e.preventDefault(); select(0, true); }
        else if (e.key === "End") { e.preventDefault(); select(n - 1, true); }
      });
    });
    const start = Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"));
    select(start, false);
  });
}

setupStimToggle();
setupMenu();
setupTabs();
})();

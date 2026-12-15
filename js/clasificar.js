// Simulación de clasificación de cartas (página Saberes).
// Muestra el gesto del organizador físico: mover cartas entre «No me sirve», «Quiero probar»
// y «Me sirve». No guarda nada: al recargar o reiniciar, todo vuelve a «Por clasificar».
// Se puede usar arrastrando (mouse, dedo o lápiz) o eligiendo la carta y luego la sección
// (clic, toque, Enter o Espacio). Esc suelta la carta elegida.
(function () {
const sorter = document.querySelector("[data-sorter]");
if (!sorter) return;

const zones = Array.from(sorter.querySelectorAll("[data-zone]"));
const pool = zones[0].querySelector("[data-zone-list]");
const status = sorter.querySelector("[data-sorter-status]");
const resetBtn = sorter.querySelector("[data-sorter-reset]");
const cards = Array.from(sorter.querySelectorAll("[data-card]"));
const original = cards.map((c) => c.parentElement);

let picked = null;   // carta elegida con clic o teclado
let drag = null;     // arrastre en curso
let skipClick = false;

const zoneName = (zone) => zone.querySelector("[data-zone-list]").getAttribute("aria-label");
const cardText = (card) => card.querySelector("strong").textContent;

function announce(msg) {
  // Vaciar primero para que el lector repita un mensaje igual al anterior
  status.textContent = "";
  window.setTimeout(() => { status.textContent = msg; }, 30);
}

function updateCounts() {
  zones.forEach((zone) => {
    const n = zone.querySelectorAll("[data-card]").length;
    zone.querySelector("[data-count]").textContent = "(" + n + ")";
  });
}

function setPicking(on) {
  sorter.classList.toggle("is-picking", on);
  zones.forEach((zone) => {
    zone.querySelector("[data-zone-btn]").setAttribute("aria-disabled", String(!on));
  });
}

function pick(card) {
  if (picked) picked.setAttribute("aria-pressed", "false");
  picked = card;
  if (card) {
    card.setAttribute("aria-pressed", "true");
    announce("Elegiste «" + cardText(card) + "». Ahora elige una sección.");
  }
  setPicking(Boolean(card));
}

function moveTo(card, zone, keepFocus) {
  const list = zone.querySelector("[data-zone-list]");
  const item = card.parentElement;
  if (item.parentElement !== list) list.appendChild(item);
  pick(null);
  updateCounts();
  if (keepFocus) card.focus();
  announce("«" + cardText(card) + "» quedó en " + zoneName(zone) + ".");
}

// Elegir con clic, toque o teclado
cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (skipClick) { skipClick = false; return; }
    pick(picked === card ? null : card);
  });
});

// Con una carta elegida, toda la caja recibe el clic (el botón del título es la vía de teclado)
zones.forEach((zone) => {
  zone.addEventListener("click", (e) => {
    if (e.target.closest("[data-card]")) return;
    const fromButton = Boolean(e.target.closest("[data-zone-btn]"));
    if (!picked) {
      if (fromButton) announce("Primero elige una carta.");
      return;
    }
    moveTo(picked, zone, true);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && picked) {
    const card = picked;
    pick(null);
    card.focus();
    announce("Soltaste la carta sin moverla.");
  }
});

// Arrastrar (pointer events: mouse, dedo y lápiz)
function zoneAt(x, y) {
  const el = document.elementFromPoint(x, y);
  return el ? el.closest("[data-zone]") : null;
}

function clearOver() {
  zones.forEach((z) => z.classList.remove("is-over"));
}

sorter.addEventListener("pointerdown", (e) => {
  const card = e.target.closest("[data-card]");
  if (!card || e.button > 0) return;
  drag = { card, id: e.pointerId, x: e.clientX, y: e.clientY, ghost: null, dx: 0, dy: 0 };
});

window.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.ghost) {
    // Pequeño umbral para no confundir un toque con un arrastre
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    const rect = drag.card.getBoundingClientRect();
    drag.dx = drag.x - rect.left;
    drag.dy = drag.y - rect.top;
    drag.ghost = drag.card.cloneNode(true);
    drag.ghost.removeAttribute("data-card");
    drag.ghost.setAttribute("aria-hidden", "true");
    drag.ghost.classList.add("carta-mini--ghost");
    drag.ghost.style.width = rect.width + "px";
    document.body.appendChild(drag.ghost);
    drag.card.classList.add("is-dragging");
    if (picked && picked !== drag.card) pick(null);
    setPicking(true);
  }
  e.preventDefault();
  drag.ghost.style.left = e.clientX - drag.dx + "px";
  drag.ghost.style.top = e.clientY - drag.dy + "px";
  clearOver();
  const zone = zoneAt(e.clientX, e.clientY);
  if (zone) zone.classList.add("is-over");
});

function endDrag(e, cancelled) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag;
  drag = null;
  if (!d.ghost) return; // fue un toque: lo maneja el evento click
  d.ghost.remove();
  d.card.classList.remove("is-dragging");
  clearOver();
  skipClick = true;
  window.setTimeout(() => { skipClick = false; }, 0);
  const zone = cancelled ? null : zoneAt(e.clientX, e.clientY);
  if (zone) {
    moveTo(d.card, zone, false);
  } else {
    pick(null);
  }
}
window.addEventListener("pointerup", (e) => endDrag(e, false));
window.addEventListener("pointercancel", (e) => endDrag(e, true));

// Reiniciar: todas las cartas vuelven a «Por clasificar», en su orden original
resetBtn.addEventListener("click", () => {
  pick(null);
  original.forEach((item) => pool.appendChild(item));
  updateCounts();
  announce("Las cartas volvieron a «Por clasificar».");
});

updateCounts();
})();

// Comunidad (página Saberes): formulario de aportes y votación del próximo mazo.
// Sin cuentas ni seguimiento. Script clásico (no módulo): funciona también con doble clic.
// data/comunidad.json solo se lee desde un servidor; sin él la página se lee igual.
(function () {
const CONFIG = window.ESTELA_CONFIG || {};
const SCRIPT_URL = document.currentScript ? document.currentScript.src : location.href;
const DATA_URL = new URL("../data/comunidad.json", SCRIPT_URL);
const MAX = 280;

const $ = (sel, ctx = document) => ctx.querySelector(sel);

function safeStorage(op, key, value) {
  try {
    if (op === "get") return localStorage.getItem(key);
    if (op === "set") localStorage.setItem(key, value);
  } catch (e) {}
  return null;
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
}

async function loadData() {
  try {
    const res = await fetch(DATA_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error(res.status);
    return await res.json();
  } catch (e) {
    return null;
  }
}

// Envío a un endpoint (Google Apps Script que escribe en la hoja de cálculo).
// Apps Script no responde con cabeceras CORS: se envía como texto plano en modo no-cors
// y se da por recibido si la red no falla. Sin endpoint, modo prototipo: no se envía nada.
// Deja en la consola del navegador qué se envió y cómo terminó.
function log(msg, data) {
  try { console.info("[Estela] " + msg, data === undefined ? "" : data); } catch (e) {}
}

async function send(endpoint, payload) {
  if (!endpoint) {
    log("Modo prototipo: no hay endpoint configurado, no se envió nada.", payload);
    return { ok: true, prototype: true };
  }
  log("Enviando " + payload.tipo + "…", payload);
  try {
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    // Con no-cors no se puede leer la respuesta: si llegamos aquí, Google recibió el envío.
    log("Enviado (" + payload.tipo + "). Revisa la hoja para confirmar la fila.");
    return { ok: true };
  } catch (e) {
    console.error("[Estela] No se pudo enviar (" + payload.tipo + "):", e);
    return { ok: false };
  }
}

/* ---------- Formulario: un saber o unas palabras ---------- */
function setupForm() {
  const form = $("#form-aporte");
  if (!form) return;
  const confirmation = $("#aporte-confirmacion");
  const texto = $("#texto");
  const textoLabel = $("#texto-label");
  const famField = $("#campo-familia");
  const auth = $("#autorizacion");
  const counter = $("#texto-contador");
  const submit = $("#aporte-enviar");
  const sendError = $("#aporte-error-envio");

  const COPY = {
    saber: { label: "Lo que me ha servido", ph: "Por ejemplo, qué haces cuando sientes que viene una crisis" },
    palabras: { label: "Unas palabras para quien está empezando", ph: "Lo que te habría gustado escuchar al principio" },
  };

  const tipo = () => (form.querySelector("input[name=tipo]:checked") || {}).value || "saber";
  const syncTipo = () => {
    const t = tipo();
    textoLabel.textContent = COPY[t].label;
    texto.placeholder = COPY[t].ph;
    famField.hidden = t !== "saber";
  };
  const setError = (fieldEl, input, on) => {
    fieldEl.classList.toggle("field--error", on);
    if (on) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  };
  const count = () => { counter.textContent = texto.value.length + " / " + MAX; };

  form.querySelectorAll("input[name=tipo]").forEach((r) => r.addEventListener("change", syncTipo));
  texto.addEventListener("input", () => {
    count();
    if (texto.value.trim()) setError($("#campo-texto"), texto, false);
  });
  auth.addEventListener("change", () => { if (auth.checked) setError($("#campo-autorizacion"), auth, false); });
  syncTipo();
  count();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    sendError.hidden = true;
    const okTexto = texto.value.trim().length > 0;
    const okAuth = auth.checked;
    setError($("#campo-texto"), texto, !okTexto);
    setError($("#campo-autorizacion"), auth, !okAuth);
    if (!okTexto) return texto.focus();
    if (!okAuth) return auth.focus();
    if ($("#hp", form).value) return; // trampa para bots: nadie humano la ve

    const t = tipo();
    const payload = {
      tipo: t,
      familia: t === "saber" ? $("#familia").value : "",
      texto: texto.value.trim().slice(0, MAX),
      firma: $("#firma").value.trim().slice(0, 40),
      autorizacion: true,
      fecha: new Date().toISOString(),
    };

    submit.disabled = true;
    const result = await send(CONFIG.SABERES_ENDPOINT, payload);
    submit.disabled = false;
    if (!result.ok) { sendError.hidden = false; return; }
    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  });

  const again = $("#aporte-otro");
  if (again) {
    again.addEventListener("click", (e) => {
      e.preventDefault();
      form.reset();
      syncTipo();
      count();
      confirmation.hidden = true;
      form.hidden = false;
      texto.focus();
    });
  }
}

/* ---------- Votación ---------- */
function setupVote(data) {
  const body = $("#votacion-cuerpo");
  if (!body) return;
  const dates = $("[data-vote-fechas]");
  const c = data && data.convocatoria;
  if (!c) return; // sin datos se conserva la versión estática de la página

  const message = (title, text) => {
    body.innerHTML = "";
    const box = document.createElement("div");
    box.className = "message";
    box.tabIndex = -1;
    if (title) { const h = document.createElement("h3"); h.textContent = title; box.append(h); }
    const p = document.createElement("p"); p.textContent = text; box.append(p);
    body.append(box);
    return box;
  };

  if (c.estado === "cerrada") {
    if (dates) dates.textContent = "Cerró el " + formatDate(c.cierre);
    const box = message(null, "Esta convocatoria cerró el " + formatDate(c.cierre) + "." + (c.elegida ? " El tema elegido fue " : ""));
    if (c.elegida) { const s = document.createElement("strong"); s.textContent = c.elegida + "."; box.querySelector("p").append(s); }
    if (c.resultados) renderResults(body, c, safeStorage("get", "estela-voto-" + c.id));
    return;
  }
  if (c.estado !== "abierta") {
    if (dates) dates.hidden = true;
    message(null, "Por ahora no hay votaciones abiertas. Puedes seguir compartiendo saberes.");
    return;
  }

  if (dates) dates.textContent = "Abierta hasta el " + formatDate(c.cierre);
  const key = "estela-voto-" + c.id;
  const previous = safeStorage("get", key);
  if (previous) {
    message(null, "Ya enviaste tu elección en esta convocatoria. Gracias.");
    renderChosen(body, c, previous);
    return;
  }

  // Opciones desde el JSON
  const form = $("#form-voto");
  const list = $("#voto-lista");
  list.innerHTML = "";
  c.opciones.forEach((opt, i) => {
    const label = document.createElement("label");
    label.className = "vote-option";
    const input = document.createElement("input");
    input.type = "radio"; input.name = "voto"; input.value = opt; input.id = "voto-" + i;
    const mark = document.createElement("span"); mark.className = "vote-option__mark"; mark.setAttribute("aria-hidden", "true");
    const text = document.createElement("span"); text.className = "vote-option__text"; text.textContent = opt;
    label.append(input, mark, text);
    list.append(label);
  });

  const err = $("#voto-error");
  form.addEventListener("change", () => { err.hidden = true; });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const chosen = form.querySelector("input[name=voto]:checked");
    if (!chosen) { err.hidden = false; return form.querySelector("input[name=voto]").focus(); }
    const btn = $("#voto-enviar"); btn.disabled = true;
    const result = await send(CONFIG.VOTOS_ENDPOINT, { tipo: "voto", convocatoria: c.id, opcion: chosen.value, fecha: new Date().toISOString() });
    btn.disabled = false;
    if (!result.ok) { $("#voto-error-envio").hidden = false; return; }
    safeStorage("set", key, chosen.value);
    const box = message("Gracias por elegir", "Tu elección quedó registrada. Al cierre publicaremos el tema del próximo mazo.");
    renderChosen(body, c, chosen.value);
    box.focus();
  });
}

function renderChosen(body, c, chosen) {
  const list = document.createElement("ul");
  list.className = "vote-list";
  list.style.marginTop = "var(--space-md)";
  list.setAttribute("aria-label", "Opciones de la convocatoria");
  c.opciones.forEach((opt) => {
    const li = document.createElement("li");
    li.className = "vote-option";
    const text = document.createElement("span"); text.className = "vote-option__text"; text.textContent = opt;
    li.append(text);
    if (opt === chosen) {
      li.style.background = "var(--selected)";
      li.style.borderColor = "var(--color-violeta)";
      const you = document.createElement("span"); you.className = "vote-option__you"; you.textContent = "Tu elección";
      li.append(you);
    }
    list.append(li);
  });
  body.append(list);
}

// Solo se muestran resultados reales: los que trae data/comunidad.json al cerrar.
function renderResults(body, c, chosen) {
  const total = Object.values(c.resultados).reduce((a, b) => a + b, 0) || 1;
  const wrap = document.createElement("div");
  wrap.style.marginTop = "var(--space-md)";
  c.opciones.forEach((opt) => {
    const n = c.resultados[opt] || 0;
    const pct = Math.round((n / total) * 100);
    const row = document.createElement("div");
    row.className = "vote-result";
    const head = document.createElement("div"); head.className = "vote-result__row";
    const name = document.createElement("span"); name.textContent = opt + (opt === chosen ? " · Tu elección" : "");
    const p = document.createElement("span"); p.className = "vote-result__pct"; p.textContent = pct + " %";
    head.append(name, p);
    const bar = document.createElement("span"); bar.className = "vote-result__bar";
    const fill = document.createElement("span"); fill.className = "vote-result__fill"; fill.style.width = pct + "%";
    bar.append(fill);
    row.append(head, bar);
    wrap.append(row);
  });
  body.append(wrap);
}

setupForm();
loadData().then(setupVote);
})();

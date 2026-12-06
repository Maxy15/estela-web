/**
 * Estela: recibe los aportes (saberes o palabras) y los votos de la web
 * y los guarda en la hoja de cálculo a la que está vinculado este script.
 * Pasos en docs/google-sheets.md.
 */
const HOJA_SABERES = "Saberes";
const HOJA_VOTOS = "Votos";

// Las columnas Estado y Notas son para quien revisa: la web solo escribe "Pendiente".
const COLUMNAS_SABERES = ["Fecha", "Tipo", "Familia", "Texto", "Firma", "Autorización", "Estado", "Notas"];
const COLUMNAS_VOTOS = ["Fecha", "Convocatoria", "Opción"];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    console.log("Recibido: " + d.tipo, d);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (d.tipo === "saber" || d.tipo === "palabras") {
      if (d.autorizacion !== true) throw new Error("Sin autorización");
      const hoja = obtenerHoja(ss, HOJA_SABERES, COLUMNAS_SABERES);
      hoja.appendRow([
        new Date(d.fecha || Date.now()),
        d.tipo === "saber" ? "Saber" : "Palabras",
        limpiar(d.familia, 40),
        limpiar(d.texto, 280),
        limpiar(d.firma, 40) || "Anónimo",
        "Sí",
        "Pendiente",
        "",
      ]);
    } else if (d.tipo === "voto") {
      const hoja = obtenerHoja(ss, HOJA_VOTOS, COLUMNAS_VOTOS);
      hoja.appendRow([new Date(d.fecha || Date.now()), limpiar(d.convocatoria, 40), limpiar(d.opcion, 80)]);
    } else {
      throw new Error("Tipo desconocido");
    }
    console.log("Guardado: " + d.tipo);
    return respuesta({ ok: true });
  } catch (err) {
    console.error(err);
    return respuesta({ ok: false, error: String(err) });
  }
}

// Usa la pestaña si existe; si no, la crea con sus encabezados.
function obtenerHoja(ss, nombre, columnas) {
  let hoja = ss.getSheetByName(nombre);
  if (!hoja) {
    hoja = ss.insertSheet(nombre);
    hoja.appendRow(columnas);
    hoja.setFrozenRows(1);
  }
  return hoja;
}

// Recorta y evita que un texto que empieza con = + - @ se ejecute como fórmula en la hoja.
function limpiar(v, max) {
  const s = String(v == null ? "" : v).trim().slice(0, max || 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

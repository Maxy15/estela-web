// Configuración del modo prototipo y endpoints.

const APP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwakWumY-F-Tpn_fsM7wj78xllfxyPDx_ucbKD1300fCfSHq-vOoctsK1_aAPnOxBBtaQ/exec"

window.ESTELA_CONFIG = {
  // Dejar vacío = modo prototipo: valida, muestra la confirmación y no envía nada.
  // Para guardar en Google Sheets: publica apps-script/Code.gs como aplicación web
  // (ver docs/google-sheets.md) y pega aquí la URL que termina en /exec.
  SABERES_ENDPOINT: APP_SCRIPT_URL,
  VOTOS_ENDPOINT: APP_SCRIPT_URL,
};

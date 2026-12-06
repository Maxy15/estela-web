# Conectar la web a Google Sheets

La web se entrega en **modo prototipo**: valida y muestra la confirmación, pero no guarda nada hasta que pegues la URL de una aplicación web de Google Apps Script en `js/config.js`. Los aportes y los votos llegan a una hoja de cálculo, sin servidores ni cuentas para quien participa.

Hoja de Estela: https://docs.google.com/spreadsheets/d/1StQtwztXgpTTjEYuq3aij3LzdoMAFTKqWrfvtEkBDY4/edit

## Pestañas y encabezados

Escribe estos encabezados en la fila 1 de cada pestaña (o deja que el script cree las pestañas solo con el primer envío). Los nombres de las pestañas deben ser exactamente **Saberes** y **Votos**.

**Saberes**

| Fecha | Tipo | Familia | Texto | Firma | Autorización | Estado | Notas |
|---|---|---|---|---|---|---|---|
| Fecha y hora del envío | `Saber` o `Palabras` | Alivio, Sentidos, Alimentación, Preparación, Vida diaria, Cuidado o No lo tengo claro (vacío si son palabras) | Lo que escribió la persona, hasta 280 caracteres | Nombre de pila o `Anónimo` | Siempre `Sí` (sin autorización no se envía) | La web escribe `Pendiente`; quien revisa lo cambia a `Aprobado`, `Descartado` o `En carta` | Para quien revisa |

**Votos**

| Fecha | Convocatoria | Opción |
|---|---|---|
| Fecha y hora | id de la convocatoria, por ejemplo `2026-01` | Tema elegido |

Sugerencia: en la columna Estado, usa **Datos → Validación de datos** con la lista `Pendiente, Aprobado, Descartado, En carta`.

## Conectar (unos 5 minutos)

1. Abre la hoja de Estela y ve a **Extensiones → Apps Script**. El script tiene que crearse desde la hoja para quedar vinculado a ella.
2. Borra el contenido y pega `apps-script/Code.gs`. Guarda.
3. **Implementar → Nueva implementación → Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
4. Autoriza el acceso cuando Google lo pida y copia la URL que termina en `/exec`.
5. Pega la URL en `js/config.js` (puede ser la misma para los dos):

```js
window.ESTELA_CONFIG = {
  SABERES_ENDPOINT: "https://script.google.com/macros/s/XXXX/exec",
  VOTOS_ENDPOINT:   "https://script.google.com/macros/s/XXXX/exec",
};
```

> Si cambias `Code.gs`, crea una **nueva versión** de la implementación (Implementar → Gestionar implementaciones → editar → Nueva versión); la URL no cambia.

## Cómo funciona y límites

- El navegador envía JSON como texto plano con `fetch` en modo `no-cors`, porque Apps Script no devuelve cabeceras CORS. Por eso la web da el envío por recibido si la red no falla; no puede leer la respuesta del script. Haz una prueba real después de conectar y confirma que la fila aparece en la hoja.
- El voto único se limita por navegador (`localStorage`). Es una consulta, no una elección formal.
- Un campo oculto (`#hp`) descarta envíos de bots simples. No es protección fuerte.
- Los textos que empiezan con `=`, `+`, `-` o `@` se guardan con una comilla delante para que la hoja no los ejecute como fórmula.
- La hoja contiene lo que las personas escriben y sus nombres de pila. Compártela solo con quien revisa los aportes.

## Revisar los envíos (logs)

- **En el navegador:** abre la consola (Cmd + Opción + J en Chrome). Cada envío deja líneas que empiezan con `[Estela]`: qué se envió, si se mandó o si falló la red. En modo prototipo dice que no se envió nada.
- **En Google:** en Apps Script, menú **Ejecuciones**. Cada envío aparece con «Recibido» y «Guardado», o con el error si algo falló.
- Si la web no parece tomar un cambio en `js/config.js`, recarga forzando con Cmd + Shift + R: el navegador puede tener guardada la versión anterior.

## Convocatorias y resultados

`data/comunidad.json` controla la votación:

- Para cerrar una votación: `"estado": "cerrada"`, `"elegida": "Viajes"` y `"resultados": { "Viajes": 34, "Celebraciones": 12, ... }` (conteos sacados de la pestaña Votos). Solo entonces la web muestra resultados.
- Sin convocatoria abierta: `"estado": "sin-convocatoria"`.
- Nueva convocatoria: cambia `id`, `cierre` y `opciones`.

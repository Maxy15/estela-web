# Estela: web

Web del sistema Estela, un sistema físico para vivir con migraña organizado en cuatro ejes: Reconocer, Compartir, Cuidar y Pertenecer. La web explica el sistema, educa al entorno y permite que la comunidad aporte saberes y vote temáticas de futuros mazos.

> La comunidad no existe para sustituir el sistema físico, sino para hacerlo crecer.

## Antes de cualquier tarea

Lee estos archivos. Son la fuente de verdad y esta guía no los repite:

| Archivo | Qué contiene |
|---|---|
| `PRODUCT.md` | Públicos, propósito, voz, anti-referencias y principios |
| `DESIGN.md` | Colores, tipografía, componentes y reglas visuales (formato de Impeccable) |
| `docs/planificacion.md` | Arquitectura, contenido por página, Comunidad en detalle y decisiones |
| `docs/contenido.md` | Todos los textos de la web, en orden |

Si algo de esta guía contradice a esos archivos, pregunta antes de seguir.

## Tecnología

- **HTML, CSS y JavaScript sin frameworks.** Sin React, Vue, Tailwind, jQuery, bundlers ni `npm`. Sin paso de compilación: los archivos que se escriben son los que se publican.
- **JavaScript en scripts clásicos** con `defer`, en archivos separados, sin código en línea en el HTML (así también funciona abriendo el HTML con doble clic).
- **Nada desde CDN.** La tipografía Lato va en `assets/fonts/` (woff2, pesos 300, 400, 700 y 900) y se carga con `@font-face` y `font-display: swap`.
- **Mejora progresiva.** Todas las páginas se leen completas sin JavaScript. El JS solo agrega el menú móvil, la baja estimulación, las pestañas de fases y el formulario y la votación de Saberes.
- **Rutas relativas** en enlaces, imágenes, CSS y JS, para que funcione en cualquier hosting estático (GitHub Pages, Netlify) aunque no esté en la raíz del dominio.

## Estructura

```
/
├── index.html                  Inicio
├── sistema/index.html          El sistema
├── migrana/index.html          Entender la migraña
├── saberes/index.html          Saberes (muestra de mazos, comunidad y votación)
├── acompanar/index.html        Aprender a acompañar
├── recursos/index.html         Recursos
├── css/
│   ├── tokens.css              Variables de DESIGN.md (modo claro y baja luz)
│   ├── base.css                Reset mínimo, tipografía, grilla, utilidades
│   └── components.css          Componentes de DESIGN.md
├── js/
│   ├── config.js               Configuración del modo prototipo y endpoints
│   ├── theme-init.js           Aplica la baja estimulación antes de pintar
│   ├── main.js                 Menú móvil, baja estimulación y pestañas de fases (todas las páginas)
│   └── comunidad.js            Formulario de aportes y votación (página Saberes)
├── data/
│   └── comunidad.json          Convocatoria vigente
├── apps-script/Code.gs         Recibe aportes y votos en Google Sheets (ver docs/google-sheets.md)
├── assets/
│   ├── fonts/                  Lato woff2
│   ├── img/                    Fotografías (ver "Imágenes")
│   ├── icons/                  Pictogramas de los ejes y otros íconos en SVG
│   └── pdf/                    Recursos descargables
├── docs/
│   ├── planificacion.md
│   └── contenido.md
├── PRODUCT.md
├── DESIGN.md
└── CLAUDE.md
```

Cada carpeta de página tiene su `index.html`, así la URL queda limpia (`/saberes/`). La cabecera y el pie se repiten en cada HTML: mantenlos idénticos. Si cambias uno, cámbialo en las seis páginas.

El menú es: El sistema · La migraña · Saberes · Acompañar · Recursos, más el interruptor «Baja estimulación».

## CSS

- `tokens.css` traduce el frontmatter de `DESIGN.md` a variables CSS. La paleta son **solo cinco colores** (noche #050a30, papel #f8f6f1, violeta #a855f7, rojo #ff3b5c, naranjo #fe8a01); cualquier tono intermedio se define ahí como `color-mix()` de esos cinco. Sin blanco ni negro puros. Ningún otro archivo escribe un color hexadecimal, un tamaño de fuente o un espaciado a mano: siempre usa las variables.
- **Baja estimulación** (fondo noche, sin movimiento): se activa con `prefers-color-scheme: dark` o con `[data-theme="dark"]` en `<html>`. El selector del menú guarda la elección en `localStorage` (`estela-tema`) y tiene prioridad sobre la preferencia del sistema. Envuelve el acceso a `localStorage` en `try/catch`.
- **Movimiento:** con `prefers-reduced-motion: reduce` no hay ninguna transición ni animación.
- Diseño pensado primero para celular. Puntos de quiebre: 640 px, 960 px y 1280 px.
- Clases en minúsculas con guiones, nombradas como los componentes de `DESIGN.md` (`.axis-mark`, `.vote-option`, `.stat-item`).

## Contenido

- **Usa los textos de `docs/contenido.md` tal como están.** No los reescribas, no los acortes y no agregues texto propio. Si un texto no cabe en el diseño, avisa en vez de editarlo.
- **Nunca inventes información médica, cifras ni fuentes.** Cada dato sobre migraña lleva su fuente debajo, en texto pequeño, como indica `contenido.md`.
- **Marcas `[PENDIENTE: …]`:** muéstralas en la página dentro de `<span class="pendiente">`, con borde punteado en texto secundario, para que se vean a simple vista. No las borres ni las rellenes.
- **Marcas `[REVISAR]`:** usa el texto, pero agrega un comentario HTML `<!-- REVISAR -->` antes del bloque.
- Idioma: `<html lang="es-CL">`. Español de Chile, tratamiento de tú.

## Imágenes

- Nombres en `assets/img/`: `sistema-completo.jpg`, `tarjeta-registro.jpg`, `cartas-archivador.jpg`, `dispositivo-cuidado.jpg`, `distintivo.jpg`, y `edicion-[nombre].jpg` para los mazos.
- Si una foto aún no existe, usa un recuadro con la proporción final (4:3 para las piezas, como en los wireframes), fondo `--slot` y el texto "Foto pendiente: [nombre]". No uses fotos de stock ni imágenes generadas.
- `assets/img/cielo.svg` es la ilustración del hero (cielo con la estrella y su estela), dibujada con la paleta.
- Todas las imágenes llevan `alt` (desde `contenido.md`), `width` y `height`, y `loading="lazy"` salvo la del hero.
- Pictogramas de los ejes en SVG en línea, con `aria-hidden="true"` porque el nombre del eje va como texto al lado.

## Comunidad (modo prototipo)

La web se entrega como **prototipo**: los formularios funcionan en pantalla, pero no guardan datos hasta que se conecte un servicio.

`js/config.js` (`window.ESTELA_CONFIG`, con `SABERES_ENDPOINT` y `VOTOS_ENDPOINT`; vacío = modo prototipo). Para guardar en Google Sheets, ver `docs/google-sheets.md`.

**Formulario de aportes** (un saber o unas palabras; familia; texto de hasta 280 caracteres; firma opcional; autorización obligatoria)
- Es un `<form>` real con `<label>` visibles, validación nativa (`required`) y mensajes de error propios en texto (los de `contenido.md`), asociados con `aria-describedby`.
- Si el endpoint está vacío, al enviar valida y reemplaza el formulario por la confirmación. Si hay endpoint, envía con `fetch` (POST, JSON) y muestra la confirmación o un error en texto.
- El campo "Familia" solo aparece si se elige "Un saber".
- La confirmación recibe el foco al aparecer, para que el lector de pantalla la anuncie.

**Votación**
- Radios nativos dentro de un `<fieldset>` con `<legend>`.
- Un voto por convocatoria y por navegador: guarda `estela-voto-[id]` en `localStorage`. Si ya votó, muestra el mensaje correspondiente de `contenido.md`.
- **No muestres resultados inventados.** Antes del cierre solo se agradece. Los resultados se muestran únicamente si `data/comunidad.json` trae la convocatoria con `"estado": "cerrada"` y sus resultados.


`data/comunidad.json` trae solo la convocatoria (`id`, `titulo`, `estado`, `cierre`, `opciones`, `resultados`, `elegida`).

Un JSON no se puede leer con `fetch` abriendo el HTML directo desde el disco: prueba siempre con un servidor local (ver "Probar"). Si el `fetch` falla, la página igual se lee completa y la votación se muestra con las opciones escritas en el HTML.

## Reglas que no se negocian

1. **Lo físico primero.** No agregues funcionalidades que reemplacen un componente físico: nada de registro digital del dolor, cartas interactivas o clasificables, catálogo completo de saberes ni versión digital del dispositivo. La tarjeta y el dispositivo se muestran como ilustraciones estáticas; Saberes muestra solo tres cartas por mazo. Si se te ocurre algo nuevo, aplica la regla de diseño de `docs/planificacion.md` y pregunta.
2. **Sin redes sociales ni gamificación.** Sin cuentas, perfiles, comentarios, "me gusta", notificaciones, rachas ni puntos.
3. **Baja estimulación.** Sin blanco puro, sin degradados ni brillos en la estructura de la página (en especial con el violeta; solo se permiten dentro de figuras de objetos como el pin, ver `DESIGN.md`), sin sombras, sin parallax, sin carruseles ni video en reproducción automática. Nada parpadea.
4. **Una acción principal por página**, con el botón primario.
5. **Accesibilidad AA:** contraste según `DESIGN.md`, foco visible, todo usable con teclado, HTML semántico (`header`, `nav`, `main`, `section` con encabezado, `footer`), un solo `h1` por página, enlace "Saltar al contenido" al inicio.
6. **Sin seguimiento.** Nada de analytics, píxeles ni scripts de terceros.

## Probar

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Antes de dar una página por terminada, revisa:
- Anchos de 375, 768 y 1280 px, sin desbordes horizontales.
- Navegación completa con teclado (Tab, Shift+Tab, Enter, Espacio, Esc para cerrar el menú).
- Modo de baja luz y modo claro.
- Con movimiento reducido activado, sin animaciones.
- Saberes: enviar el formulario vacío, sin autorización y completo; votar, recargar y comprobar el mensaje de "ya votaste".
- Sin errores en la consola.

## Flujo de trabajo con Impeccable

1. `/impeccable shape` por página, para acordar la estructura antes de escribir código.
2. `/impeccable craft` para construirla.
3. `/impeccable critique` y `/impeccable audit` al terminar cada página.
4. `/impeccable polish` al final.

Orden sugerido: tokens y componentes base → Inicio → El sistema → Comunidad → Acompañar → La migraña → Recursos.

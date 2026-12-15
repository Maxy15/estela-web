---
name: Estela
description: La web que hace crecer el sistema físico Estela para vivir con migraña.
colors:
  noche: "#050a30"
  papel: "#f8f6f1"
  violeta: "#a855f7"
  rojo: "#ff3b5c"
  naranjo: "#fe8a01"
typography:
  display:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.75rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
  lead:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 300
    lineHeight: 1.5
  body:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.08em"
  stat:
    fontFamily: "Lato, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.5rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
  full: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
  4xl: "96px"
  5xl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.noche}"
    textColor: "{colors.papel}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.noche}"
    textColor: "{colors.papel}"
  button-secondary:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.noche}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "13px 27px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.noche}"
  link:
    textColor: "{colors.noche}"
    typography: "{typography.body}"
  section-label:
    textColor: "{colors.noche}"
    typography: "{typography.label}"
  input-text:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.noche}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: "14px 16px"
  vote-option:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.noche}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "18px 20px"
  vote-option-selected:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.noche}"
  impact-stat:
    textColor: "{colors.noche}"
    typography: "{typography.stat}"
  axis-marker:
    textColor: "{colors.noche}"
    typography: "{typography.title}"
  tag:
    backgroundColor: "{colors.naranjo}"
    textColor: "{colors.noche}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  nav:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.noche}"
    typography: "{typography.body-sm}"
    height: "72px"
  footer:
    backgroundColor: "{colors.noche}"
    textColor: "{colors.papel}"
    typography: "{typography.body-sm}"
    padding: "64px 0"
  health-notice:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.noche}"
    typography: "{typography.body-sm}"
    padding: "16px 0"
---

# Design System: Estela

## Overview

**Creative North Star: "La sala en penumbra"**

Estela se diseña como una habitación con la luz bajada: papel cálido en vez de blanco, tinta casi negra, mucho aire y color solo donde algo importa. Es el espacio al que alguien con migraña podría entrar sin entrecerrar los ojos, y donde alguien de su entorno puede leer con calma cómo acompañar. La serenidad no es decoración: es la condición para que el sitio sea usable por cuerpos sensibles a la luz y al movimiento.

La web comparte familia visual con la memoria del proyecto: la misma paleta, Lato como única tipografía, jerarquía tipográfica fuerte, figuras y datos con fuente. La estructura de cada página sigue los wireframes de Paulina (`feedback/Bienestar Mayor Website/`). Se lee como una publicación editorial, no como una app. Las fotografías de los componentes físicos (tarjeta, cartas, dispositivo, distintivo) son la imagen principal: el objeto real siempre está en primer plano, porque la web existe para hacer crecer el sistema físico y no para reemplazarlo.

El sistema rechaza el azul clínico de las apps de salud, la interfaz de red social (perfiles, comentarios, "me gusta"), la gamificación, los degradados violetas con brillo típicos de la estética de IA y el cliché visual de la migraña (personas tomándose la cabeza, rayos, rojos pulsantes).

**Layout.** Grilla de 12 columnas, contenido hasta 1200 px y texto corrido en una columna de máximo 66 caracteres. Márgenes laterales de 24 px en celular y 48 px en escritorio. Separación entre secciones de 96 a 128 px en escritorio y 64 px en celular. Las secciones alternan composiciones (foto a sangre, texto a una columna, dos columnas asimétricas) para que dos secciones seguidas nunca repitan la misma estructura. Diseño pensado primero para celular.

**Movimiento.** Casi quieto. Solo transiciones de opacidad y desplazamientos de hasta 8 px, 200 ms, `ease-out`. Nada se anima en bucle, nada se reproduce solo, no hay parallax ni carruseles automáticos. Con `prefers-reduced-motion: reduce` no hay ninguna animación.

**The Low-Light Rule.** El fondo nunca es blanco puro (#ffffff). Ningún campo de color saturado (violeta, rojo o naranjo) ocupa más de un tercio de la pantalla visible.

**The Object-First Rule.** La imagen protagonista de cada página es una fotografía de un componente físico real. Nunca fotos de stock ni ilustraciones genéricas de dolor.

**Key Characteristics:**
- Papel cálido y tinta noche; tres acentos escasos y planos.
- Una sola familia tipográfica (Lato) con contraste fuerte de pesos: 900 en display, 300 en entradillas y cifras.
- Secciones numeradas al estilo editorial de la memoria.
- Plano, sin sombras: la profundidad viene de las fotografías y de las líneas finas.
- Movimiento mínimo y siempre opcional.
- Modo de baja luz opcional con fondo noche.

## Colors: la paleta de Estela

Cinco colores y nada más. Paulina entregó la paleta real en `feedback/paleta.png`; la versión anterior de este archivo tenía variantes inventadas (violeta profundo, rojo profundo, grafito, lila, niebla) que se eliminaron. Los tonos intermedios que la interfaz necesita (texto secundario, líneas, fondos hundidos) se obtienen **mezclando** estos cinco con `color-mix()` en `css/tokens.css`, nunca agregando un color nuevo. Sin blanco puro ni negro puro.

- **Noche** (#050a30): tinta de todo el texto en modo claro, botón principal, fondo del pie, de las bandas de cierre y del modo baja estimulación.
- **Papel** (#f8f6f1): fondo de la web en modo claro y texto sobre noche (al 90 %, para bajar el brillo).
- **Violeta** (#a855f7): color de identidad. Pictogramas de los ejes, logo, subrayado de enlaces, página activa del menú, foco, selección, barras de datos y hover del botón principal (con texto noche). **Nunca como texto pequeño sobre papel** (3,9:1).
- **Rojo** (#ff3b5c): dolor e intensidad. La fase de cefalea, la burbuja marcada en la tarjeta, el número activo del dispositivo, el borde del aviso de urgencia y el ícono de error. Nunca como texto.
- **Naranjo** (#fe8a01): el más escaso. Fase de aura, punto de estado de la convocatoria. Nunca como texto.

Mezclas en uso (modo claro): texto secundario = noche 72 % sobre papel (7,5:1); líneas = noche 15 %; banda hundida = noche 5 % sobre papel; recuadro de foto = noche 9 %; seleccionado = violeta 16 % sobre papel. En baja estimulación se invierten: papel 90 % sobre noche para el texto, papel 66 % para el secundario.

**The Ink-on-Accent Rule.** Sobre violeta, rojo o naranjo el texto es siempre noche.

**The Flat Violet Rule.** El violeta es siempre plano en la estructura de la página: fondos, bandas, tarjetas, botones, bordes y texto. Nunca degradados ni resplandores ahí.

**The Pin Exception.** Los degradados se permiten solo dentro de figuras e ilustraciones de objetos, como el pin del distintivo, para imitar los colores del objeto real (noche, violeta y rojo, mezclados desde la paleta). Nunca en la estructura de la página, nunca con resplandor ni brillo.

**The Four Axes Rule.** Los cuatro ejes comparten el violeta y se distinguen por nombre y pictograma (los de `feedback/iconos.png`): el logo de Estela (Reconocer), nodos conectados (Compartir), anillos concéntricos (Cuidar), círculo punteado con centro (Pertenecer).

## Typography

**Display Font:** Lato (Helvetica Neue, Arial, sans-serif)
**Body Font:** Lato (Helvetica Neue, Arial, sans-serif)
**Label Font:** Lato en mayúsculas con tracking amplio

Una sola familia, la misma de la memoria, trabajada por contraste de pesos: Black (900) para títulos que se sostienen solos, Light (300) para entradillas y cifras grandes, Regular (400) para leer y Bold (700) para etiquetas y subtítulos. Se cargan solo los pesos 300, 400, 700 y 900, con `font-display: swap`.

### Hierarchy
- **Display** (900, clamp(2.75rem, 6vw, 4.75rem), 1.02): titular del hero y título de cada página. Máximo dos líneas.
- **Headline** (700, clamp(2rem, 4vw, 3rem), 1.1): títulos de sección ("Comparte lo que sabes", "Construyamos el próximo mazo").
- **Title** (700, 1.375rem, 1.25): subtítulos de módulo, nombres de los ejes y de los componentes.
- **Lead** (300, clamp(1.25rem, 2vw, 1.5rem), 1.5): entradilla bajo cada título y preguntas de la comunidad.
- **Body** (400, 1.125rem, 1.65): texto corrido. Máximo 66 caracteres por línea.
- **Body small** (400, 1rem, 1.55): botones, menú, pies de foto, fuentes.
- **Small** (400 o 700, 0.875rem): fuentes de datos, nombre del eje, familia de una carta, ayudas de formulario.
- **Stat** (300, clamp(3rem, 7vw, 5.5rem), 1): cifras de impacto y datos sobre migraña. Siempre con una línea de contexto y su fuente debajo.

**The Light Number Rule.** Las cifras grandes van en Light (300), nunca en Black. El peso pesado se reserva para las palabras; los números se presentan con calma.

**The Sentence Case Rule.** Títulos en tipo oración ("Aprender a acompañar"), nunca todo en mayúsculas. Las mayúsculas son solo para etiquetas en tamaño label.

## Elevation

Plano. No hay sombras en ningún estado de reposo ni de interacción. La profundidad se construye con:

- **Fotografías** de los componentes físicos, que aportan volumen, textura y luz real.
- **Líneas finas** de 1 px de noche al 15 % para separar secciones, filas de recursos y opciones de votación.
- **Capas tonales:** papel sobre papel con un borde, o violeta tenue para lo seleccionado.
- En modo de baja luz, las tarjetas pasan de noche a noche elevada.

El único elemento con anillo visible es el foco: contorno de 2 px violeta profundo con 3 px de separación (en modo de baja luz, violeta).

**The No-Shadow Rule.** Si algo necesita destacarse, se resuelve con tamaño, peso, posición o una línea, nunca con sombra ni desenfoque.

## Components

### Navigation
- Barra de 72 px sobre el fondo, logo (estrella violeta, papel en baja estimulación, + «Estela») a la izquierda, cinco enlaces en texto secundario y el interruptor **Baja estimulación** (píldora con switch). Página activa: texto noche en Bold y subrayado violeta de 2 px.
- Bajo 1024 px: ícono de menú; el menú se abre a pantalla completa sobre **noche**, con los enlaces en Lato Black grande, la página activa subrayada en violeta y el interruptor debajo de una línea. Aparece con fundido de 150 ms. Esc lo cierra.

### Buttons
Píldoras, alto mínimo 48 px, Lato Bold 1rem. Principal: fondo noche, texto papel; hover violeta con texto noche. Secundario: borde noche, transparente. Sobre banda noche: fondo papel. Deshabilitado: borde punteado, texto secundario, con una nota PENDIENTE que explica por qué. Uno principal por página.

### Eje (pictograma + nombre)
Pictograma violeta de 20 px y nombre del eje en Small Bold, sobre el título de cada pieza. Los SVG están en `assets/icons/` y en línea en el HTML.

### Piezas (Inicio) y piezas a dos columnas (El sistema)
- Inicio: cuatro columnas en escritorio, una en celular: foto 4:3, eje, nombre, una línea, «Ver pieza →».
- El sistema: foto 4:3 y texto alternando de lado; bandas papel y hundida alternadas. «Cómo se usa» es una lista numerada con círculos de borde noche, separada por líneas finas.

### Cifras
Tarjetas con borde fino y radio 12 px: número en Lato Light (stat, en una línea), contexto en body y fuente en Small al pie. Cuatro en fila en escritorio, dos en tablet, una en celular.

### Barras de datos
Etiqueta, pista de noche al 9 % y relleno violeta plano, valor en Bold con cifras tabulares. En celular el valor va junto a la etiqueta y la barra debajo.

### Fases de una crisis
Pestañas (`role="tablist"`, flechas del teclado) con una barra de color por fase: pródromo violeta, aura naranjo, cefalea rojo, postdromo secundario. La fase activa se invierte (fondo noche). Sin JavaScript se leen las cuatro fases una bajo otra.

### Cartas de saberes
Figura del frente de la carta impresa (`.carta`), en proporción 5:7 y radio 12 px. Lleva el degradado de su mazo según The Pin Exception (tokens `--carta-alivio`, `--carta-prevencion` y `--carta-alimentos`, mezclados desde la paleta, con la franja central siempre oscura). Texto papel: la primera parte en Black y desde «puede» en Light; la estrella y «Estela» arriba. Alivio va de rojo a índigo, Prevención de naranjo a índigo y magenta, Alimentos de violeta a índigo y naranjo. En Saberes se agrupan por mazo: nombre a la izquierda, tres cartas a la derecha. En Inicio llevan el nombre del mazo debajo, en Small.

### Organizador de saberes (simulación)
Solo en Saberes, pedido por Paulina (dic 2026). Muestra el gesto del organizador físico: una fila «Por clasificar» con las nueve cartas en miniatura (`.carta-mini`, la carta en chico, 5:7) y tres cajas separadas, una por categoría («No me sirve», «Quiero probar», «Me sirve»), con fondo hundido y borde de 2 px. Se usa arrastrando, o eligiendo la carta y luego la caja (clic en cualquier parte de la caja, toque o teclado con el botón del título). Con una carta elegida, las cajas se marcan con borde violeta punteado. No guarda nada: «Reiniciar clasificación» y recargar la página devuelven todo al inicio. Sin JavaScript solo se ven el texto y la foto.

### Fotografías
Un solo marco (`.photo-frame`): 4:3 para las horizontales y 4:5 para las verticales (máximo 440 px), con radio de 12 px. Ninguna foto ocupa todo el ancho: en los encabezados de El sistema, La migraña, Saberes y Acompañar va al lado del título, a media columna, apoyada en el borde derecho. En El sistema y Acompañar, las fotos de cada pieza se apoyan en el borde exterior del contenedor. Los archivos ya vienen aclarados desde los originales, para que todas tengan una luminosidad pareja. Cada pieza usa una foto distinta en Inicio (tarjeta-registro, tarjetas-mazos, cuidado-horizontal, distintivo-solo) y en El sistema (tarjeta-billetera, tarjetas-clasificadas, cuidado-vertical, distintivo-puesto). Los archivos están en `assets/img/`, en 1600 px y en 800 px (`srcset`). Los originales están en `fotos-originales/`, que no se publica.

### Diagrama de las fases de una crisis
En La migraña, bajo «Más que un dolor de cabeza». Una curva de intensidad en SVG en línea (zonas mezcladas de naranjo y rojo con el fondo, línea roja profunda y números 1 a 4 sobre la curva), y debajo los seis tramos como lista con texto real. En escritorio los tramos se alinean con las zonas de la curva; en celular se apilan. Las fichas de ícono llevan tinta noche.

### Ilustraciones de piezas
Tarjeta de registro y dispositivo de cuidado dibujados en SVG en línea (texto en Lato), estáticos, sobre noche. Son ejemplos, no herramientas: el registro y el dispositivo son físicos.

### Formulario de comunidad
Panel con fondo hundido y radio 20 px. Elección «Un saber / Unas palabras» en píldoras; campos con borde de texto secundario y radio 6 px; foco violeta; contador «0 / 280». Error: borde rojo de 2 px y mensaje en texto noche Bold con un círculo rojo «!». Al enviar, el formulario se reemplaza por la confirmación, que recibe el foco.

### Votación
Lista vertical de opciones a ancho completo, radio nativo estilizado. Seleccionada: violeta al 16 % y borde violeta de 2 px. Estado de la convocatoria con un punto naranjo. Resultados solo cuando `data/comunidad.json` los trae al cerrar.

### Aviso de urgencia
Recuadro con borde rojo de 2 px y viñetas rojas, en Acompañar.

### Descargables
Tarjetas en grilla de dos: vista previa 5:3, nombre, descripción, botón.

### Footer
Fondo noche con una línea fina arriba. Aviso de salud en un recuadro noche elevado; columna «Estela» (proyecto y contacto) y columna «Navegación» en vertical. Sin fuentes.

### Modo baja estimulación
Fondo noche, texto papel al 90 %, secundario papel al 66 %, bandas hundidas con papel al 4 %. Fotos al 88 % de brillo. Sin transiciones ni animaciones. Se activa por `prefers-color-scheme: dark` o con el interruptor, y se recuerda en `localStorage` (`estela-tema`).

## Do's and Don'ts

### Do:
- **Do** usar papel (#f8f6f1) como fondo y noche (#050a30) como texto en todo el modo claro.
- **Do** mantener violeta, rojo y naranjo juntos bajo el 10 % de cada pantalla.
- **Do** dejar el texto en noche (o su mezcla al 72 %): los acentos no son color de texto.
- **Do** poner una fotografía real de un componente físico como imagen principal de cada página.
- **Do** acompañar cada cifra con su fuente en texto pequeño.
- **Do** dar a cada página una sola acción principal con el botón primario.
- **Do** respetar `prefers-reduced-motion` y `prefers-color-scheme`.
- **Do** distinguir los cuatro ejes con número, nombre y pictograma.

### Don't:
- **Don't** usar blanco puro (#ffffff) ni fondos de color saturado que ocupen más de un tercio de la pantalla.
- **Don't** usar degradados, resplandores, neón ni glassmorphism en la estructura de la página (fondos, bandas, tarjetas, botones, texto), sobre todo con el violeta: nada de estética genérica de IA. La única excepción son los degradados dentro de figuras de objetos, como el pin (ver The Pin Exception).
- **Don't** usar sombras de ningún tipo.
- **Don't** escribir texto en violeta, rojo o naranjo.
- **Don't** agregar colores fuera de los cinco de la paleta; los intermedios salen de mezclarlos.
- **Don't** parecer una app de salud clínica: nada de azul hospital, cruces médicas ni dashboards de síntomas.
- **Don't** parecer una red social: sin perfiles, avatares, comentarios, "me gusta", contadores personales ni feeds.
- **Don't** gamificar: sin puntos, insignias digitales, rachas ni barras de progreso de uso.
- **Don't** armar grillas de tarjetas idénticas con ícono, ni métricas gigantes en el hero al estilo SaaS.
- **Don't** usar fotos de stock de personas tomándose la cabeza, rayos, grietas ni rojos pulsantes para representar la migraña.
- **Don't** reproducir video o animaciones automáticamente, usar parallax ni carruseles automáticos.
- **Don't** convertir en digital lo que ya resuelve un componente físico: ni registro del dolor, ni cartas interactivas, ni catálogo de saberes. La única excepción es la simulación del organizador en Saberes, que es una demostración y no guarda nada.

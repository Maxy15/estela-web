# Product

## Register

brand

La web de Estela es mayoritariamente editorial: cinco de sus seis páginas son para leer y comprender. El diseño **es** parte de lo que comunica. La única excepción funcional es Comunidad (formulario, votación y resultados), que debe sentirse parte del mismo relato editorial y no como una app incrustada.

## Users

**Personas que viven con migraña** y usan, o van a usar, el sistema físico Estela. Llegan para entender cómo funciona el sistema, descargar la tarjeta mensual de consolidación, aportar un saber o votar la temática del próximo mazo. Muchas tienen sensibilidad a la luz, al movimiento y al exceso de estímulos, incluso fuera de una crisis. Entran, hacen algo concreto y se van.

**El entorno:** parejas, familiares, amistades, cuidadores y compañeros de trabajo o estudio. Llegan porque alguien les mostró el dispositivo de cuidado o el distintivo y quieren saber cómo responder. No tienen migraña, no conocen el vocabulario y necesitan indicaciones claras y concretas.

**La organización que adopta Estela.** Administra la comunidad: revisa los saberes recibidos, abre y cierra votaciones y publica nuevas ediciones. No necesariamente sabe programar.

**Público general** que se encuentra con el distintivo y quiere saber qué significa.

Contexto de uso: principalmente en celular, en momentos tranquilos (no durante una crisis), en español de Chile.

## Product Purpose

La comunidad no existe para sustituir el sistema físico, sino para hacerlo crecer.

Estela es un sistema físico organizado en cuatro ejes: **Reconocer** (tarjeta de registro semanal y consolidación mensual), **Compartir** (cartas y archivador de saberes), **Cuidar** (dispositivo de comunicación de necesidades) y **Pertenecer** (distintivo). La web no es un quinto eje ni una versión digital de los componentes: explica el sistema, educa al entorno y permite que la comunidad aporte saberes y decida las temáticas de los próximos mazos.

Éxito significa:
- Una persona aporta un saber o vota en menos de tres minutos, sin crear una cuenta, y se va sabiendo qué pasará con su aporte.
- Alguien del entorno termina Aprender a acompañar sabiendo qué hacer y qué evitar durante una crisis, y qué significa cada señal del dispositivo.
- Los aportes se convierten en cartas y ediciones nuevas, y la comunidad puede verlo en "De tu experiencia a nuevas cartas".

## Brand Personality

Serena, cercana y colectiva.

- **Serena:** baja estimulación, ritmo pausado, mucho aire. Nunca urgente ni alarmista.
- **Cercana:** habla de tú, en español claro de Chile, desde la experiencia y no desde la autoridad médica. "Estela también se construye contigo."
- **Colectiva:** usa la primera persona plural para invitar ("Construyamos el próximo mazo"). La comunidad es protagonista, no la marca.

Voz:
- Lenguaje centrado en la persona: "personas que viven con migraña", nunca "migrañosos", "pacientes" ni "quienes sufren".
- Sin victimizar ni dramatizar el dolor, y sin minimizarlo ("es solo un dolor de cabeza").
- Sin promesas de cura ni de alivio garantizado.
- Las invitaciones son verbos concretos: Conoce, Descubre, Comprende, Contribuye, Aprende, Explora.

## Anti-references

La web de Estela no debe parecerse a:

- **Apps de salud clínicas:** azul hospital, íconos médicos, tono de prospecto, dashboards de síntomas.
- **Apps de seguimiento de migraña:** gráficos de registro, calendarios de crisis, rachas. El registro es físico y así se queda.
- **Redes sociales:** perfiles, seguidores, comentarios, "me gusta", feeds infinitos, notificaciones, contadores personales.
- **Gamificación:** puntos, insignias digitales, rankings, barras de progreso para motivar el uso.
- **Estética genérica de IA:** degradados violetas, brillos, neón, glassmorphism, fondos oscuros con luces. La paleta tiene violeta y por eso este riesgo es real: el violeta se usa plano, nunca en degradé ni con resplandor.
- **Landing de startup SaaS:** métricas gigantes en el hero, grillas de tarjetas idénticas con ícono, testimonios en carrusel.
- **Wellness genérico:** pastel en degradé, fotos de stock de personas sonriendo con té y velas.
- **El cliché visual de la migraña:** fotos de stock de una persona tomándose la cabeza, rayos, grietas, imágenes rojas pulsantes o distorsionadas.

## Design Principles

1. **Lo físico primero.** La web amplía, conecta o hace evolucionar el sistema físico; nunca lo reemplaza. Si una funcionalidad sustituye una experiencia ya resuelta por un componente, no entra. Las fotografías de los objetos reales son la imagen principal del sitio.
2. **Entrar, aportar y salir.** Nada está diseñado para retener. No hay cuentas, notificaciones ni bucles de enganche. Cada página tiene una sola acción principal.
3. **Baja estimulación.** La web se diseña para cuerpos sensibles a la luz y al movimiento: fondo papel en vez de blanco puro, acentos escasos, sin parpadeos, sin reproducción automática, movimiento mínimo y opcional.
4. **Editorial antes que app.** Se lee como una publicación cuidada, con la misma familia visual que la memoria del proyecto: aire, jerarquía tipográfica clara, figuras y datos con fuente.
5. **Comprender sin diagnosticar.** Explica la experiencia de vivir con migraña sin dar indicaciones médicas. Cada dato tiene fuente y se deriva a organizaciones y profesionales.
6. **Visibilizar sin exponer.** La participación es anónima por defecto. Nadie tiene que contar más de lo que quiere para aportar.

## Accessibility & Inclusion

- **Base:** WCAG 2.2 AA en todas las páginas, con `lang="es-CL"`.
- **Fotosensibilidad:** nada parpadea más de tres veces por segundo. Sin video ni animaciones en reproducción automática, sin parallax, sin carruseles automáticos.
- **Movimiento:** respetar `prefers-reduced-motion`; con esa preferencia activa no hay ninguna animación de desplazamiento.
- **Luz:** fondo papel (#f8f6f1), nunca blanco puro. Campos de color saturado acotados (ver `DESIGN.md`). Se propone un modo de baja luz opcional que respete `prefers-color-scheme`.
- **Contraste:** el texto de cuerpo usa noche (#0b0b1f) o las variantes profundas de los acentos (#7d2ae8, #c4123a). El violeta (#a855f7) y el rojo (#ff3b5c) solo en texto grande. El naranjo (#ff8a00) nunca como texto sobre papel.
- **Lectura:** texto base de 18 px, líneas de máximo 66 caracteres, lenguaje claro y oraciones cortas.
- **Formularios:** pocos campos, etiquetas visibles (no solo placeholder), errores escritos en texto y no solo en color, confirmación clara al enviar.
- **Teclado y lectores de pantalla:** foco visible en todos los elementos, HTML semántico primero y ARIA solo como apoyo. Las imágenes de los componentes tienen texto alternativo que describe qué son y para qué sirven.
- **Color:** la información nunca depende solo del color. Los cuatro ejes se distinguen por número, nombre y pictograma.

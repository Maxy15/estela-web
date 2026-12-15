# Contenido de la web de Estela

Textos de las seis páginas, en el orden en que aparecen. Claude Code debe usarlos tal cual.

Versión de diciembre de 2026, reescrita a partir del feedback de Paulina: estructura de sus wireframes (`feedback/Bienestar Mayor Website/`), comentarios en `feedback/comentarios.pdf` y voz del prototipo «Estela · migraña» (artifact de referencia). La versión anterior quedó superada.

**Marcas en el texto**
- `[PENDIENTE: …]` falta información que solo tiene el equipo de Estela. En la web se muestra como texto provisorio visible, nunca se inventa.
- `[REVISAR]` es un borrador que conviene confirmar.
- Cada dato lleva su fuente debajo, en texto pequeño. Si la fuente tiene página web, el nombre enlaza a ella; si no, va como texto.

**Voz:** frases cortas y concretas, de tú, en español de Chile. Nombrar cosas reales (la tarjeta, la burbuja, la puerta, el velador) en vez de conceptos. Sin promesas, sin dramatizar, sin «no es X, es Y».

---

## Elementos globales

### Menú
Estela (logo, va al inicio) · El sistema · La migraña · Saberes · Acompañar
(La página Recursos se eliminó en diciembre de 2026.)
Interruptor: **Baja estimulación** (fondo noche y nada se mueve; se recuerda en el navegador).

### Pie de página
**Aviso de salud:** Estela acompaña, pero no reemplaza la atención médica. Si tus crisis cambian, se vuelven más frecuentes o aparece un dolor distinto al habitual, consulta con un profesional de salud.

**Estela**
Proyecto de título, Escuela de Diseño UC, 2026.
Desarrollado por Paulina Tobar y Max Yáñez
Contacto: paulina.tobar@uc.cl

**Navegación** (en vertical): El sistema · La migraña · Saberes · Acompañar

Sin fuentes en el pie: van bajo cada dato.

---

## 0. Inicio

### Hero
**Título:** Estela
**Bajada:** Sistema para reconocer, compartir y cuidar la experiencia de la migraña.
**Texto:** La migraña se vive en soledad y en silencio, pero puede volverse visible cuando se reconoce, se comparte y se cuida junto a otros.
**Botones:** Explorar saberes → `/saberes` (principal) · Qué es la migraña → `/migrana`
**Imagen:** ilustración del cielo con la estrella de Estela y su estela (decorativa).

### Cuatro gestos, un sistema
En celular, la foto del sistema y las cuatro piezas van en bandas de fondo distinto; en escritorio se leen como una sola sección.
**Texto:** Estela se usa antes, durante y alrededor de la crisis.
Cada pieza: foto, eje, nombre, una línea y «Ver pieza →» a `/sistema#eje`.
- **Reconocer · Tarjeta de registro.** Una presión por día marca la intensidad y el medicamento.
- **Compartir · Archivo de saberes.** Cartas de saberes entre pares, que cada persona clasifica a su manera.
- **Cuidar · Dispositivo de cuidado.** Discos que giran para mostrar cuánto duele y qué necesitas.
- **Pertenecer · Distintivo.** Una estrella para reconocerse entre pares sin decirlo.

### Más que un dolor de cabeza
Las cuatro cifras (ver «Cifras») y el botón **Conocer la migraña** → `/migrana`.

### Saberes compartidos
**Texto:** Lo que las personas con migraña aprenden viviéndola y se pasan entre ellas.
Seis cartas en una fila, dos por mazo, con el diseño de la carta impresa y el nombre del mazo debajo: Aplicar frío en la frente puede aliviar la presión (Alivio) · Evitar saltarse comidas puede disminuir algunas crisis (Prevención) · Beber agua en sorbos pequeños puede resultar más tolerable (Alimentos) · Meter los pies en agua caliente puede dar alivio (Alivio) · Recibir luz natural por la mañana puede regular el sueño (Prevención) · Tomar té matcha puede reconfortar (Alimentos).
**Botón:** Ver más saberes → `/saberes`

### Cierre
**Título:** Comparte lo que te ha servido
**Texto:** Tu saber puede acompañar a alguien que recién empieza.
**Botón:** Compartir un saber → `/saberes#comunidad`

---

## Cifras (solo en Inicio)

- **+1.000 M** personas viven con migraña en el mundo. *Fuente: Ashina et al., 2021*
- **10,4 %** de la población en Chile, más de dos millones de personas. *Fuente: Lisicki et al., 2026*
- **3 de 4** personas con migraña son mujeres. *Fuente: Casas-Limón et al., 2024*
- **8va** causa de años vividos con discapacidad en el mundo. *Fuente: GBD 2023 Headache Collaborators, 2025*

---

## 1. El sistema

**Título:** El sistema
**Entradilla:** Cuatro piezas que acompañan antes, durante y después de la crisis. Cada una responde a un gesto.

Cada pieza: foto (4:3), eje, nombre, una línea y «Cómo se usa» en pasos.

### Reconocer · Tarjeta de registro
Una presión por día marca la intensidad y el medicamento.
1. **Antes de la crisis.** Escribe en la tarjeta los nombres de tus medicamentos y la fecha.
2. **Durante la crisis.** Presiona la burbuja de la intensidad y la del medicamento que tomaste.
3. **Después de la crisis.** Traspasa lo que marcaste en la tarjeta semanal a la tarjeta de registro mensual.
(Sin botón de descarga: Recursos se eliminó. La acción principal de la página es «Ver una muestra de las cartas».)

### Compartir · Archivo de saberes
Cartas de saberes entre pares, que cada persona clasifica a su manera.
1. **Antes de la crisis.** Arma el organizador de saberes.
2. **Durante la crisis.** Si quieres, prueba un saber de la categoría «Quiero probar».
3. **Después de la crisis.** Clasifica las cartas según te sirvieron o no durante la crisis.
**Botón:** Ver una muestra de las cartas → `/saberes`

### Cuidar · Dispositivo de cuidado
Discos que giran para mostrar cuánto duele y qué necesitas.
1. **Antes de la crisis.** Arma el dispositivo y ordena los mensajes de cuidado como prefieras.
2. **Durante la crisis.** Deja a la vista el mensaje que necesitas y cuelga el dispositivo en la puerta o en el lugar que elegiste.
3. **Después de la crisis.** Quita el dispositivo y conversa con la persona que te cuidó.
**Botón:** Ver las señales del dispositivo → `/acompanar#dispositivo`

### Pertenecer · Distintivo
Una estrella para reconocerse entre pares sin decirlo.
Foto: distintivo-puesto (el pin en la correa de una bolsa de tela).
1. **Antes de la crisis.** Pon el distintivo en el lugar que quieras.
(Durante y después: sin instrucciones.)

---

## 2. La migraña

**Título:** La migraña
Foto junto al título: tarjeta-registro.
**Entradilla:** Una enfermedad neurológica crónica y cíclica que se vive con todo el cuerpo, aunque no se vea.

### Más que un dolor de cabeza
La migraña es una enfermedad neurológica crónica y cíclica. Sus crisis traen dolor de cabeza junto a náuseas y una sensibilidad intensa a la luz, al sonido y a los olores. Una sola crisis puede durar horas o días.
Como no deja marcas visibles, al entorno le cuesta reconocerla. Por eso tiende a minimizarse, y quien la vive termina explicando una y otra vez algo que se siente con todo el cuerpo.
**Diagrama** (de `assets/fases-crisis.svg`, redibujado con la paleta y con texto real): Una crisis empieza antes del dolor y termina después de él.
- Entre crisis · Días sin dolor · **40 %** presenta síntomas en días sin dolor.
- 1 · Pródromo · Hasta 48 h antes del dolor · Fatiga, bostezos o dificultad para concentrarse.
- 2 · Aura · 15 a 45 minutos · Alteración visual o sensorial. La vive cerca de un tercio de las personas.
- 3 · Cefalea · 4 a 72 horas · Dolor agudo y pulsátil, de intensidad moderada a severa.
- 4 · Postdromo · Varios días · La “resaca” de la migraña: fatiga o niebla mental.
- Entre crisis · Días sin dolor · Miedo a la próxima crisis o cefalalgiafobia.
Sin fuente visible, a pedido del equipo. [REVISAR: el 40 % y «un tercio» no tienen fuente publicada]

### Las fases de una crisis
No todas las personas viven las cuatro, y la duración cambia de una crisis a otra.
Cuatro tarjetas, una por fase, con su ficha de color del diagrama. Cada una dice qué puede pasar y, bajo «Con Estela», la pieza que acompaña esa fase (texto tomado de «Cómo se usa» en El sistema) y un enlace «Ver pieza».
- **Pródromo.** Señales previas, como cansancio, bostezos, cambios de ánimo, rigidez de cuello o antojos. Reconocerlas permite prepararse. · Con Estela: Archivo de saberes. Si quieres, prueba un saber de la categoría «Quiero probar».
- **Aura.** Alteraciones visuales o sensoriales temporales, como destellos, zigzags, puntos ciegos u hormigueo. Solo algunas personas la tienen. · Con Estela: Dispositivo de cuidado. Deja a la vista el mensaje que necesitas y cuelga el dispositivo en la puerta o en el lugar que elegiste.
- **Cefalea.** El dolor principal, a menudo pulsátil y de un lado, con náuseas y sensibilidad a la luz, al sonido y a los olores. Moverse lo empeora. · Con Estela: Tarjeta de registro. Presiona la burbuja de la intensidad y la del medicamento que tomaste.
- **Postdromo.** La recuperación. Cansancio, dificultad para concentrarse y sensación de resaca. La crisis también se vive después del dolor. · Con Estela: Archivo de saberes. Clasifica las cartas según te sirvieron o no durante la crisis.
*Fuente: The Migraine Trust, Stages of a migraine attack*

### Afecta mucho más que la cabeza
Áreas de la vida que se ven afectadas, según personas con migraña en Chile.
Relaciones interpersonales 76,5 % · Empleo 74 % · Cuidado personal 63,2 % · Trabajo doméstico 56 % · Trámites personales o familiares 49 % · Estudios 35,9 %
*Fuente: Fundación Club de la Migraña, Encuesta anual 2025 (n = 2.231)*

### Registrar para reconocerse
Anotar cada crisis ayuda a ver patrones que la memoria no retiene. Pero registrar justo cuando el cuerpo está en crisis es casi imposible.
- **54 %** quiere registrar sus crisis · **10 %** lo hace de manera constante
*Fuente: Encuesta exploratoria de Estela, personas con migraña frecuente (n = 151)*

**Ilustración estática** de la tarjeta (ejemplo de una semana). Filas: Fuerte, Media y Leve con la estrella de Estela (rojo de cefalea, color de postdromo y beige de pródromo); Medicamento 1 con un rombo violeta y Medicamento 2 con un cuadrado naranjo, ambos de puntas redondeadas. Lo no registrado va en oscuro. Ejemplo: lunes fuerte (marcadas fuerte, media y leve) con medicamento 1, miércoles media (marcadas media y leve) con medicamento 2, viernes leve. Resumen: 3 días con migraña · 1 fuerte · 1 media · 1 leve. Pie: La tarjeta es física: una presión por día, sin pantallas en plena crisis.
**Botón (principal):** Conocer la tarjeta de registro → `/sistema#reconocer`

### Por qué vale la pena
Sección aparte, después de «Registrar para reconocerse». Las tres razones van en tarjetas, en fila de tres.
- **Reconocer patrones.** Ver cuándo aparecen las crisis, qué las acompaña y cómo responde cada una al tratamiento.
- **Llegar a la consulta con algo concreto.** Frecuencia, intensidad y medicamento en vez de un “creo que fueron varias”.
- **Validar el propio dolor.** Lo que queda anotado deja de depender de que alguien más lo crea.

---

## 3. Saberes

**Título:** Saberes compartidos
**Entradilla:** Lo que a una persona le sirve no siempre le sirve a otra.
Foto junto al título: tarjetas-mazos.

### Una muestra de cada mazo
Tres cartas por familia de saberes

Cada carta se dibuja como la carta impresa: degradado del mazo, estrella y «Estela» arriba, la primera parte en Black y desde «puede» en Light.

**Alivio**
- Meter los pies en agua caliente puede dar alivio
- Aplicar frío en la frente puede aliviar la presión
- Presionar suavemente la ceja puede aliviar el dolor local

**Prevención**
- Mantener un consumo estable de cafeína puede servir
- Recibir luz natural por la mañana puede regular el sueño
- Evitar saltarse comidas puede disminuir algunas crisis

**Alimentos**
- Beber agua en sorbos pequeños puede resultar más tolerable
- Tomar té matcha puede reconfortar
- Tomar electrolitos puede ayudar durante una crisis

**Nota:** Los saberes vienen del co-diseño de Estela y de la encuesta de saberes compartidos. Son experiencias entre pares, no indicaciones médicas.
**Botón:** Ir al sistema → `/sistema#compartir`

### Clasifica tus cartas (`id="clasificar"`)
Pedido por Paulina (dic 2026): simulación del organizador físico. No guarda nada.
Después de una crisis, cada carta vuelve al organizador según cómo te fue con ella: «No me sirve», «Quiero probar» o «Me sirve».
Foto: tarjetas-clasificadas.
**Pruébalo con las cartas de muestra**
Arrastra una carta a una sección. También puedes tocarla o seleccionarla y después elegir la sección. Es solo una muestra: no se guarda nada.
Una fila «Por clasificar» y tres cajas separadas: No me sirve · Quiero probar · Me sirve (cada una con su número de cartas; vacía dice «Arrastra cartas aquí»).
**Botón:** Reiniciar clasificación
Mensajes para lector de pantalla: «Elegiste «[carta]». Ahora elige una sección.» · «[carta]» quedó en [sección]. · «Primero elige una carta.» · «Soltaste la carta sin moverla.» · «Las cartas volvieron a «Por clasificar».»

### Comunidad (`id="comunidad"`)
Encontrarse con alguien que describe el mismo dolor confirma que lo vivido es real. Aquí puedes dejar un saber o unas palabras para quien recién empieza a convivir con la migraña.

**Formulario** (sin publicaciones a la vista: nada de feed)
1. **Quiero compartir:** Un saber · Unas palabras
2. **Familia** (solo si es un saber): Alivio · Prevención · Alimentos · No lo tengo claro
3. **Lo que me ha servido** (o, si son palabras: **Unas palabras para quien está empezando**). Obligatorio, máximo 280 caracteres, contador «0 / 280».
   Ejemplos en el campo: «Por ejemplo, qué haces cuando sientes que viene una crisis» / «Lo que te habría gustado escuchar al principio»
4. **Firma (opcional).** Ayuda: Tu nombre de pila, si quieres que aparezca en la carta. Vacío = anónimo.
5. **Autorización (obligatoria):** Autorizo a Estela a adaptar lo que escribí y publicarlo en futuras cartas.

**Botón (principal):** Compartir
**Bajo el botón:** Los aportes se publican después de una revisión. No publicamos indicaciones sobre medicamentos, dosis ni tratamientos: eso lo decide tu equipo de salud.
**Errores:** «Escribe algo antes de enviarlo.» · «Para enviarlo necesitamos tu autorización.» · «No pudimos enviarlo. Revisa tu conexión e inténtalo de nuevo.»
**Confirmación:** **Gracias por compartir.** Lo vamos a leer junto a los demás aportes. Si se convierte en carta, aparecerá en una próxima edición del mazo. No tienes que hacer nada más. · Enlace: Compartir otra cosa

### Construyamos el próximo mazo (`id="votacion"`)
¿Sobre qué tema te gustaría encontrar nuevas cartas?
Estado (dinámico): Abierta hasta el [fecha de cierre de `data/comunidad.json`]
Opciones desde `data/comunidad.json`. **Botón:** Enviar mi elección
- Tras votar: **Gracias por elegir.** Tu elección quedó registrada. Al cierre publicaremos el tema del próximo mazo. (La opción elegida dice «Tu elección».)
- Ya votó en este navegador: Ya enviaste tu elección en esta convocatoria. Gracias.
- Cerrada: Esta convocatoria cerró el [fecha]. El tema elegido fue **[tema]**.
- Sin convocatoria: Por ahora no hay votaciones abiertas. Puedes seguir compartiendo saberes.

---

## 4. Acompañar

**Título:** Acompañar
Foto junto al título: cuidado-horizontal.
**Entradilla:** Una guía para quienes están cerca de una persona con migraña: pareja, familia, amistades, colegas.

### Antes, durante y después
Acompañar no es resolver. Es creerle, preguntar qué necesita y respetar la respuesta.
- **Antes de la crisis:** Pregunta qué le ayuda durante una crisis. · Pregunta qué señales tiene antes de que empiece. · Acuerden cómo puedes ayudar sin que tenga que explicarlo en ese momento.
- **Durante la crisis:** Apaga o atenúa las luces, baja el volumen y evita olores fuertes. · Acerca agua y el tratamiento que ya usa, indicado por su equipo de salud. · Habla poco y en voz baja. No le pidas que explique cómo se siente.
- **Después de la crisis:** La recuperación también cuesta: puede durar uno o dos días más. · Retoma la conversación cuando haya pasado: qué sirvió y qué no. · No le hagas sentir culpa por los planes que se cancelaron.
*Fuentes: HealthyWomen; The Migraine Trust*

### Si acompañas a alguien con migraña
- **Pregunta antes, no durante.** Acuerden fuera de la crisis qué ayuda y qué no.
- **Baja la luz y el ruido.** El cuerpo en crisis está hipersensible. Menos estímulos ya es cuidado.
- **Ofrece sin insistir.** Agua, algo frío, el remedio. Déjalo cerca y respeta la respuesta.
- **“Quédate” y “déjame sola” valen igual.** La necesidad puede cambiar de una crisis a otra, incluso dentro de la misma.
- **Ayuda con lo práctico.** Cancelar un compromiso, avisar en el trabajo, hacerse cargo de lo pendiente.
- **Cree lo que te dice.** Que no se vea no significa que no duela.

### Lo que te dice el dispositivo (`id="dispositivo"`)
Ilustración estática del disco (intensidad 6, «Necesito silencio»).
Se prepara cuando no hay crisis y se deja en la puerta o el velador. Durante el dolor basta con girarlo para que sepas cuánto duele, del 1 al 10, y qué necesita, sin tener que explicarlo. Los mensajes son personalizables para ajustarse a las necesidades de cada persona migrañosa.
Tu misión es leer la señal y responder con lo que la persona migrañosa necesite. Estos son algunos de los mensajes que se pueden utilizar:
Necesito silencio · No prendas la luz · Quédate conmigo · Necesito estar sola · Puedes entrar en silencio · Tráeme agua · Tráeme hielo · Ayúdame con mi remedio · Ayúdame a cancelar algo · Necesito comer algo · Llévame al médico
[REVISAR: confirmar que la escala 1–10 y los once mensajes son los del dispositivo final]

### Si ves este distintivo
Foto: distintivo-puesto (el pin en la correa de una bolsa de tela).
Quien lleva la estrella de Estela vive con migraña. No significa que necesite ayuda en ese momento ni que quiera hablar del tema. Significa que su experiencia existe y que hay otras personas que la reconocen.

### Cuándo buscar atención urgente
Llama al SAMU 131 o ve a un servicio de urgencia si aparece:
- Un dolor de cabeza repentino y explosivo, o “el peor de su vida”.
- Debilidad o adormecimiento en una parte del cuerpo, dificultad para hablar, confusión o desmayo.
- Pérdida de la visión.
- Fiebre alta con rigidez del cuello.
- Dolor de cabeza después de un golpe fuerte en la cabeza.
- Síntomas nuevos o distintos a sus crisis habituales.
*Fuentes: MedlinePlus; University Hospitals Sussex NHS*

---

## 5. Recursos

Eliminada en diciembre de 2026. Las fuentes van bajo cada dato; los descargables quedan para más adelante.

# Planificación de la web de Estela

> **Premisa:** la comunidad no existe para sustituir el sistema físico, sino para hacerlo crecer.

Este documento ordena qué es la web de Estela, qué contiene cada página, qué hay que programar y qué queda por decidir. Lo acompañan `PRODUCT.md` (estrategia) y `DESIGN.md` (sistema visual), que son los que lee el skill Impeccable.

---

## 1. Propósito

Estela es un sistema físico para vivir con migraña, organizado en cuatro ejes:

| Eje | Componente físico | Qué resuelve |
|---|---|---|
| **Reconocer** | Tarjeta de registro semanal y consolidación mensual | Registrar y reconocer el dolor |
| **Compartir** | Cartas y archivador de saberes | Explorar, probar y clasificar estrategias |
| **Cuidar** | Dispositivo de comunicación de necesidades | Comunicar necesidades concretas al entorno |
| **Pertenecer** | Distintivo | Visibilizar y expresar pertenencia |

La web **no es un quinto eje** ni una versión digital de los componentes. Cumple tres funciones:

1. **Explicar** el sistema y la experiencia de la migraña.
2. **Educar al entorno** sobre cómo acompañar.
3. **Hacer crecer Estela** con la participación de la comunidad (nuevos saberes, nuevos mazos, nuevas ediciones).

### Regla de diseño (filtro para cualquier funcionalidad nueva)

> Si una funcionalidad digital **reemplaza** una experiencia que ya está resuelta intencionalmente mediante un componente físico, no se incorpora. Si la **amplía, la conecta o permite su evolución**, tiene sentido dentro de Estela.

Preguntas para aplicarla:

- ¿Esto ya lo hace un componente físico? Si sí, ¿lo reemplaza o lo complementa?
- ¿Obliga a la persona a volver a la web de forma constante? Si sí, se descarta.
- ¿Crea perfiles, seguidores, comentarios o métricas personales? Si sí, se descarta.
- ¿Ayuda a que el sistema evolucione (nuevos saberes, temáticas, ediciones)? Si sí, se considera.

---

## 2. Públicos

| Público | Qué busca | Páginas clave |
|---|---|---|
| Personas que viven con migraña y usan (o van a usar) Estela | Entender el sistema, descargar recursos, aportar saberes, votar temáticas | El sistema, Comunidad, Recursos |
| Entorno: parejas, familiares, amistades, cuidadores, compañeros de trabajo y estudio | Saber cómo acompañar, entender el dispositivo y el distintivo | Acompañar, La migraña |
| Organización que adopta Estela | Administrar convocatorias, revisar saberes, publicar ediciones | Comunidad (panel de gestión) |
| Público general que se encuentra con el distintivo | Entender qué significa y qué es la migraña | Inicio, La migraña, Acompañar |

---

## 3. Arquitectura de información

Cinco páginas principales más el inicio. Cada una responde a una necesidad distinta y no duplica contenidos.

```
Estela (Inicio)
├── El sistema ............ Conocer Estela
├── La migraña ............ Informarse
├── Comunidad ............. Participar
├── Acompañar ............. Comprender y cuidar
└── Recursos .............. Complementar el uso
```

| # | Etiqueta en el menú | Título de la página | Ruta | Necesidad | Acción principal |
|---|---|---|---|---|---|
| 0 | Inicio | Estela | `/` | Presentación y acceso | Conoce Estela |
| 1 | El sistema | El sistema | `/sistema` | Conocer Estela | Descubre cómo funciona |
| 2 | La migraña | Entender la migraña | `/migrana` | Informarse | Comprende la experiencia |
| 3 | Comunidad | Comunidad Estela | `/comunidad` | Participar | Contribuye a Estela |
| 4 | Acompañar | Aprender a acompañar | `/acompanar` | Comprender y cuidar | Aprende a acompañar |
| 5 | Recursos | Recursos | `/recursos` | Complementar el uso | Explora los recursos |

**Nomenclatura:** en el menú van las etiquetas cortas ("La migraña", "Acompañar") y en el título de cada página la versión larga ("Entender la migraña", "Aprender a acompañar"). Así se unifican las dos formas que aparecían en el documento original.

**Elementos globales:**

- Cabecera con logo, menú de cinco ítems y acceso destacado a Comunidad.
- Pie con los cuatro ejes, enlaces a organizaciones de apoyo, aviso de que la web no reemplaza la atención médica y datos de la organización que administra Estela.

---

## 4. Contenido de cada página

### 0. Inicio

**Objetivo:** presentar Estela y despertar interés por conocer el sistema.

| Orden | Módulo | Contenido | Necesita |
|---|---|---|---|
| 1 | Hero | Fotografía del sistema completo y propuesta de valor | Foto del sistema completo, frase de propuesta de valor |
| 2 | Por qué nace Estela | Texto breve sobre el origen | Texto (3 a 4 líneas) |
| 3 | Los cuatro ejes | Reconocer, Compartir, Cuidar, Pertenecer, con su componente | Foto o pictograma de cada componente, una línea por eje |
| 4 | Vivir con migraña | Introducción a la experiencia, con enlace a La migraña | Un dato y una frase |
| 5 | Comunidad | Invitación a participar, con la convocatoria vigente | Estado de la convocatoria |
| 6 | Acompañar | Acceso a herramientas para el entorno | Texto breve |

**Acción principal:** Conoce Estela → `/sistema`

### 1. El sistema

**Objetivo:** explicar qué es Estela, cómo funciona y cómo se relacionan sus componentes.

| Orden | Módulo | Contenido |
|---|---|---|
| 1 | Origen y propósito | Por qué existe el proyecto |
| 2 | El sistema completo | Fotografía de todos los componentes juntos |
| 3 | Reconocer | Tarjeta de registro semanal y consolidación mensual |
| 4 | Compartir | Cartas y archivador de saberes |
| 5 | Cuidar | Dispositivo de comunicación de necesidades |
| 6 | Pertenecer | Distintivo y su significado |
| 7 | Cómo se relacionan | Esquema de la relación entre los cuatro componentes |
| 8 | Instrucciones | Acceso a los instructivos (enlace a Recursos) |

**Acción principal:** Descubre cómo funciona.

### 2. Entender la migraña

**Objetivo:** educar y visibilizar la complejidad de vivir con migraña. No es una enciclopedia médica, sino una introducción a la experiencia desde la que nace Estela.

| Orden | Módulo |
|---|---|
| 1 | ¿Qué es la migraña? |
| 2 | Más que un dolor de cabeza |
| 3 | Síntomas y manifestaciones |
| 4 | La experiencia sensorial y corporal |
| 5 | Impacto en la vida cotidiana |
| 6 | Mitos y realidades |
| 7 | Fuentes confiables y organizaciones de apoyo |

**Criterio editorial:** cada dato lleva su fuente. Se pueden reutilizar las cifras y fuentes ya citadas en el marco teórico de la memoria.

**Acción principal:** Comprende la experiencia.

### 3. Comunidad

**Objetivo:** favorecer el crecimiento de Estela mediante la participación y el codiseño continuo. Es la única página con funcionalidad nueva; se detalla en la sección 5.

**Acción principal:** Contribuye a Estela.

### 4. Aprender a acompañar

**Objetivo:** entregar herramientas al entorno de las personas que viven con migraña. Está pensada para parejas, familiares, amistades y cuidadores.

| Orden | Módulo |
|---|---|
| 1 | ¿Qué significa acompañar? |
| 2 | Cómo actuar durante una crisis |
| 3 | Qué hacer y qué evitar |
| 4 | Cómo respetar las necesidades individuales |
| 5 | Comprender las señales del dispositivo de cuidado |
| 6 | Reconocer el significado del distintivo |
| 7 | Ejemplos de acompañamiento en casa, trabajo y estudio |

**Acción principal:** Aprende a acompañar.

### 5. Recursos

**Objetivo:** dar continuidad al uso de Estela mediante materiales complementarios.

| Recurso | Formato |
|---|---|
| Tarjeta mensual de consolidación de registros | PDF imprimible |
| Instructivos de uso de los componentes | PDF o página |
| Material de sensibilización sobre migraña | PDF |
| Recursos para compartir con el entorno | PDF o imagen |
| Enlaces a organizaciones y fuentes de apoyo | Enlaces |

**No incluye:** los mazos completos descargables ni versiones digitales interactivas de los componentes físicos.

**Acción principal:** Explora los recursos.

---

## 5. Comunidad en detalle

La comunidad tiene un propósito concreto: una persona puede entrar, aportar un saber, participar en una decisión y retirarse. **No se busca que esté conectada constantemente.**

La página se divide en tres dimensiones:

### 01 / Aportar: "Comparte lo que sabes"

Formulario permanente de recopilación de saberes.

> ¿Qué estrategia, hábito o descubrimiento te ha ayudado a vivir con migraña?

| Campo | Tipo | Obligatorio | Nota |
|---|---|---|---|
| Tu saber | Texto largo | Sí | Pregunta principal |
| ¿En qué temática encaja? | Selección: Trabajo y estudio, Viajes, Celebraciones, Descanso y recuperación, Comunicación con el entorno, Otra | No | Ayuda a agrupar para futuros mazos |
| ¿Cuándo te sirve? | Selección: En el día a día, Antes de una crisis, Durante una crisis, Después de una crisis | No | Propuesta, validar con la clasificación de las cartas |
| ¿Cómo quieres aparecer si tu saber llega a una carta? | Anónimo / Nombre de pila | No | Sin cuentas ni perfiles |
| Autorización | Casilla | Sí | Autoriza que Estela adapte y publique el saber |

**Botón:** Compartir mi saber
**Después de enviar:** mensaje de agradecimiento que explica qué pasa con el saber (revisión, agrupación, posible carta) y cuándo se publican novedades. No se muestra el saber publicado al instante.

**Criterio de revisión:** los saberes se adaptan antes de convertirse en carta. Se excluyen los que indiquen dosis, medicamentos o tratamientos, porque esa información corresponde al equipo de salud.

### 02 / Decidir: "Construyamos el próximo mazo"

Votación para definir la temática del próximo mazo.

> ¿Sobre qué temática te gustaría conocer nuevas estrategias?

- Trabajo y estudio
- Viajes
- Celebraciones
- Descanso y recuperación
- Comunicación con el entorno

**Botón:** Enviar mi elección

| Regla | Propuesta |
|---|---|
| Duración | Cada convocatoria tiene fecha de inicio y cierre visibles |
| Un voto por persona | Sin cuentas no se puede asegurar; se limita por navegador. Es una consulta, no una elección formal |
| Resultados | Se muestran después de votar y al cierre de la convocatoria |
| Otras convocatorias | Preguntas abiertas puntuales (por ejemplo, sobre el diseño de una nueva edición) |

### 03 / Conocer el impacto: "De tu experiencia a nuevas cartas"

> Conoce cómo los aportes de la comunidad permiten desarrollar nuevos recursos.

| Indicador | Origen del dato |
|---|---|
| Saberes recibidos | Conteo de envíos del formulario |
| Temáticas exploradas | Actualización manual |
| Nuevas ediciones | Actualización manual |

Debajo: fotografías de los nuevos mazos y ediciones, ordenadas en el tiempo.

### Lo que la comunidad no tiene

Perfiles, seguidores, comentarios, "me gusta", clasificación digital de cartas, catálogo completo de saberes, rankings, notificaciones ni rachas.

---

## 6. Relación de las páginas con los cuatro ejes

| Página | Reconocer | Compartir | Cuidar | Pertenecer |
|---|:---:|:---:|:---:|:---:|
| Inicio | ✓ | ✓ | ✓ | ✓ |
| El sistema | ✓ | ✓ | ✓ | ✓ |
| Entender la migraña | ✓ | | ✓ | ✓ |
| Comunidad | | ✓ | | ✓ |
| Aprender a acompañar | | | ✓ | ✓ |
| Recursos | ✓ | | ✓ | ✓ |

La web funciona de forma transversal: **Pertenecer** está en todas las páginas, porque visitar la web ya es parte de la comunidad.

---

## 7. Límite entre lo físico y lo digital

| Componente | Experiencia física | Complemento digital |
|---|---|---|
| Tarjeta de registro | Registrar y reconocer el dolor | Instrucciones y consolidación mensual imprimible |
| Cartas | Explorar, probar y clasificar saberes | Recopilar nuevos aportes y decidir futuras temáticas |
| Dispositivo de cuidado | Comunicar necesidades concretas | Educar al entorno sobre cómo responder |
| Distintivo | Visibilizar y expresar pertenencia | Difundir su significado y fortalecer el propósito colectivo |

**Ideas que la regla descarta:** registro digital del dolor, app de seguimiento, cartas interactivas, catálogo navegable de saberes, versión digital del dispositivo.

---

## 8. Funcionalidades a programar

| Página | Tipo de contenido | Funcionalidad | Complejidad |
|---|---|---|---|
| Inicio | Estático | Navegación | Baja |
| El sistema | Estático | Navegación e instrucciones | Baja |
| Entender la migraña | Estático | Lectura de contenidos | Baja |
| Comunidad | Dinámico | Formulario, votaciones y resultados | Media |
| Aprender a acompañar | Estático | Lectura de contenidos | Baja |
| Recursos | Actualizable | Descarga de archivos | Baja |

Comunidad es el corazón funcional. El resto son páginas editoriales, lo que deja más tiempo para diseño gráfico y diagramación.

### Opciones técnicas

| Opción | Cómo | A favor | En contra |
|---|---|---|---|
| A. Sitio estático y formularios externos | HTML o Astro, formulario y votación con un servicio externo (Tally, Google Forms) | Rápido, barato, ideal para prototipo | Resultados se actualizan a mano; estética del formulario limitada |
| B. WordPress | Tema propio, plugin de formularios y encuestas | La organización puede administrarlo sin programar | Más mantención y plugins |
| C. Sitio estático y base de datos | Astro con Supabase o similar | Formularios con diseño propio y resultados en vivo | Más desarrollo |

**Recomendación:** para la entrega del proyecto, la opción A (o C si el prototipo debe registrar votos reales). Para una organización que adopte Estela, la opción B, porque no necesita a alguien que programe para publicar novedades.

### Gestión de contenidos

| Tarea | Frecuencia sugerida | Responsable |
|---|---|---|
| Revisar y agrupar saberes recibidos | Mensual | Organización que adopta Estela |
| Abrir y cerrar votaciones | Por convocatoria | Organización |
| Actualizar indicadores de impacto | Al cerrar cada convocatoria | Organización |
| Publicar nuevas ediciones y fotos | Por edición | Organización |
| Actualizar recursos descargables | Cuando cambien | Organización |

---

## 9. Inventario de contenidos y materiales

**Fotografías**
- [ ] Sistema completo (hero de Inicio y El sistema)
- [ ] Tarjeta de registro semanal y consolidación mensual
- [ ] Cartas y archivador de saberes
- [ ] Dispositivo de comunicación de necesidades (en sus distintos estados o señales)
- [ ] Distintivo, en uso
- [ ] Mazos o ediciones (para Impacto; pueden ser prototipos al inicio)

**Textos**
- [ ] Propuesta de valor del hero
- [ ] Por qué nace Estela
- [ ] Una línea por eje
- [ ] Siete módulos de Entender la migraña, con fuentes
- [ ] Siete módulos de Aprender a acompañar
- [ ] Textos de Comunidad (introducción, confirmaciones, criterios de revisión)
- [ ] Aviso de salud ("esta web no reemplaza la atención médica")
- [ ] Política de uso de los saberes recibidos

**Archivos**
- [ ] Tarjeta mensual de consolidación (PDF imprimible)
- [ ] Instructivos de cada componente
- [ ] Material de sensibilización
- [ ] Recursos para compartir con el entorno

---

## 10. Plan de trabajo por fases

| Fase | Entregable | Con Impeccable |
|---|---|---|
| 1. Contenidos | Textos, fotos e inventario completo | Revisar `PRODUCT.md` |
| 2. Estructura | Wireframes de baja fidelidad de las seis páginas | `/impeccable shape` por página |
| 3. Diseño | Páginas editoriales en alta fidelidad | `/impeccable craft` |
| 4. Comunidad | Formulario, votación e impacto funcionando | `/impeccable craft` y luego `/impeccable critique` |
| 5. Pruebas | Pruebas con personas que viven con migraña y con su entorno | `/impeccable audit` (accesibilidad) |
| 6. Ajustes y entrega | Versión final | `/impeccable polish` |

---

## 11. Decisiones pendientes

1. **Quién administra la comunidad.** Idealmente la organización que adopte Estela. Esto define la opción técnica.
2. **Alcance para la entrega:** prototipo conceptual (no guarda aportes ni votos) o web funcional.
3. **Propuesta de valor del hero:** frase final.
4. **Clasificación de los saberes:** confirmar si el formulario usa las mismas categorías que las cartas físicas.
5. **Códigos QR en los componentes físicos:** ¿llevan a Instrucciones o a Acompañar? Conectaría lo físico con lo digital sin reemplazarlo.
6. **Modo de baja luz:** confirmar si se incluye un tema oscuro para personas con sensibilidad a la luz (propuesto en `DESIGN.md`).
7. **Colores por eje:** hay cuatro ejes y tres colores de acento, así que los ejes se distinguen por número, nombre y pictograma, no por color. Confirmar.
8. **Crédito en las cartas:** si se permite firmar con nombre de pila los saberes que llegan a una carta.

---

## 12. Criterios para dar la web por terminada

- [ ] Cada página responde a una sola necesidad y tiene una acción principal.
- [ ] Ninguna funcionalidad reemplaza un componente físico.
- [ ] En Comunidad se puede aportar un saber y votar en menos de 3 minutos, sin crear cuenta.
- [ ] Todos los datos sobre migraña tienen fuente.
- [ ] Contraste AA en todos los textos, navegación con teclado y sin animaciones que parpadeen.
- [ ] Funciona bien en celular.
- [ ] La organización sabe cómo revisar saberes, abrir votaciones y publicar novedades.

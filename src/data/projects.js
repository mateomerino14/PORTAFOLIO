const githubUrl = 'https://github.com/mateomerino14';

export const MEDIA_TYPES = {
  gallery: 'gallery',
  code: 'code',
  model: 'model',
};

const demoNote = 'Capturas de la aplicación corriendo con datos de ejemplo.';

export const PROJECTS = [
  {
    title: 'Sistema de Control de Viáticos',
    isFeatured: true,
    cover: 'projects/viaticos/mis-viajes.webp',
    context: 'Pasantía · MAXAM FANEXA',
    kind: 'Web full stack',
    description: 'Plataforma para gestionar viajes corporativos y la rendición de gastos, desde la solicitud hasta la aprobación y el pago, con flujos por rol.',
    highlights: [
      'Extracción automática de datos de comprobantes con IA',
      'Generación de memorándums, planillas y recibos en PDF y Excel',
      'Resumen de pendientes por correo programado por el administrador',
    ],
    tags: ['React', 'Node.js', 'Express', 'Supabase', 'Gemini', 'Storybook'],
    links: [],
    isPrivateCode: true,
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas del frontend real con datos ficticios.',
        images: [
          {src: 'projects/viaticos/inicio-sesion.webp', caption: 'Inicio de sesión con recuperación de contraseña por código'},
          {src: 'projects/viaticos/mis-viajes.webp', caption: 'Viajes del empleado: borradores, viajes en curso y gasto acumulado'},
          {src: 'projects/viaticos/nuevo-viaje.webp', caption: 'Solicitud de viaje con el presupuesto calculado según el cargo y los días'},
          {src: 'projects/viaticos/detalle-viaje.webp', caption: 'Detalle del viaje en curso con el gasto acumulado y los gastos registrados'},
          {src: 'projects/viaticos/resumen-administrador.webp', caption: 'Resumen del administrador con indicadores por periodo'},
        ],
      },
    ],
  },
  {
    title: 'Sistema Cafebar',
    isFeatured: true,
    cover: 'projects/cafe-bar/mesas.webp',
    context: 'Cliente freelance · Entregado',
    kind: 'Web, escritorio y Python',
    tags: ['React', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Electron', 'Python', 'PyQt', 'SQLite', 'Pandas'],
    versions: [
      {
        label: 'Web y escritorio · 2026',
        context: 'Cliente freelance · Entregado',
        kind: 'Web y escritorio',
        description: 'Sistema de gestión de un café temático con dos versiones: primero una aplicación web con Supabase y luego su conversión a la aplicación de escritorio que usa hoy el local. Cubre caja por mesas, pedidos a cocina, inventario, promociones, empleados y reportes.',
        highlights: [
          'Versión web con React, Node.js y Supabase en la nube',
          'Versión de escritorio con Electron y PostgreSQL embebido, sin costos mensuales ni depender de internet, usable desde celulares y tablets en el Wi-Fi del local',
          'Comandas y tickets en impresoras térmicas y reporte semanal de los productos más vendidos por correo',
        ],
        tags: ['React', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Electron'],
        links: [],
        isPrivateCode: true,
        media: [
          {
            type: MEDIA_TYPES.gallery,
            label: 'Capturas',
            note: demoNote,
            images: [
              {src: 'projects/cafe-bar/inicio-sesion.webp', caption: 'Inicio de sesión con selección rápida del empleado'},
              {src: 'projects/cafe-bar/mesas.webp', caption: 'Caja: mesas libres y ocupadas de cada sección, con cobro directo'},
              {src: 'projects/cafe-bar/registrar-pedido.webp', caption: 'Registro de un pedido por categoría con el total en tiempo real'},
              {src: 'projects/cafe-bar/reporte-productos.webp', caption: 'Reporte de productos vendidos con ingreso, costo y ganancia'},
              {src: 'projects/cafe-bar/configuracion.webp', caption: 'Configuración: respaldos, impresoras y reportes automáticos'},
            ],
          },
        ],
      },
      {
        label: 'Escritorio en Python · 2025',
        context: 'Cliente freelance · Primera versión',
        kind: 'Escritorio en Python',
        description: 'Primera versión del sistema del café, hecha como aplicación de escritorio en Python antes de pasar a las versiones web y de escritorio. Cubre ventas por mesa, cocina, inventario de ingredientes, productos, promociones, empleados con permisos por cargo y reportes.',
        highlights: [
          'Control de stock por ingredientes, con extras y exclusiones en cada pedido',
          'Impresión de tickets y comandas en impresoras térmicas USB y seriales',
          'Reportes en PDF con gráficos, respaldos por correo e importación desde Excel',
        ],
        tags: ['Python', 'PyQt', 'SQLite', 'Pandas'],
        links: [],
        isPrivateCode: true,
        media: [
          {
            type: MEDIA_TYPES.gallery,
            label: 'Capturas',
            note: demoNote,
            images: [
              {src: 'projects/cafe-bar-python/inicio-sesion.webp', caption: 'Inicio de sesión con el carrusel de empleados'},
              {src: 'projects/cafe-bar-python/mesas.webp', caption: 'Mesas de cada salón: ocupadas en rojo, con su mesero y el cobro'},
              {src: 'projects/cafe-bar-python/registrar-pedido.webp', caption: 'Registro de un pedido con productos por categoría y el total'},
              {src: 'projects/cafe-bar-python/reporte-ventas.webp', caption: 'Reporte de ventas detalladas por fecha, mesero, salón y método de pago'},
              {src: 'projects/cafe-bar-python/secciones.webp', caption: 'Administración de los salones del local'},
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Brasa Brava',
    isFeatured: true,
    cover: 'projects/brasa-brava/caja.webp',
    context: 'Cliente freelance · En curso',
    kind: 'Web y escritorio',
    description: 'Sistema interno de un restaurante: caja, cocina, catálogo, stock, mesas, promociones y empleados. El mismo código funciona en la web y como aplicación de escritorio.',
    highlights: [
      'Versión de escritorio con PostgreSQL embebido, sin necesidad de internet',
      'Inicio de sesión por empleado y permisos por cargo',
      'Pruebas automáticas y revisión de estándares en cada Pull Request',
    ],
    tags: ['React', 'Express', 'PostgreSQL', 'Electron', 'Vitest'],
    links: [],
    isPrivateCode: true,
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: demoNote,
        images: [
          {src: 'projects/brasa-brava/inicio-sesion.webp', caption: 'Inicio de sesión con selección rápida del empleado y modo DIRECTORIO'},
          {src: 'projects/brasa-brava/inicio.webp', caption: 'Página principal con el resumen del día de caja, cocina e inventario'},
          {src: 'projects/brasa-brava/caja.webp', caption: 'Caja: pedido de una mesa con productos, combos y promociones del día'},
          {src: 'projects/brasa-brava/cobro.webp', caption: 'Cobro con ticket, efectivo, QR o pago mixto y cálculo del cambio'},
          {src: 'projects/brasa-brava/familia.webp', caption: 'Familia: catálogo de productos y promociones por categoría'},
          {src: 'projects/brasa-brava/promociones.webp', caption: 'Promociones con vigencia, horarios y descuento'},
          {src: 'projects/brasa-brava/inventario.webp', caption: 'Inventario de insumos con cantidades, nivel de aviso y lista por reponer'},
        ],
      },
    ],
  },
  {
    title: 'Observatorio de Precios CBBA',
    isFeatured: true,
    cover: 'projects/observatorio-precios/resumen.webp',
    context: 'Proyecto personal · Sitio en vivo',
    kind: 'Datos y web',
    description: 'Mide cuánto cuesta comer en Cochabamba y qué tiene que ver el dólar. Recolecta cada día unos 58 000 precios de las 5 sucursales de Hipermaxi y los cruza con los precios de mercado de la Defensoría del Pueblo y el tipo de cambio.',
    highlights: [
      'Recolección diaria automática con GitHub Actions, respetando el robots.txt',
      'Historia 2024-2025 extraída de informes en PDF y validada contra los totales publicados',
      'Tres modelos para leer los datos: TF-IDF, k-means y z-score modificado',
    ],
    tags: ['Python', 'PostgreSQL', 'Supabase', 'scikit-learn', 'React', 'TypeScript', 'GitHub Actions'],
    links: [{label: 'Sitio', href: 'https://mateomerino14.github.io/OBSERVATORIO-PRECIOS-CBBA/'}, {label: 'Código', href: `${githubUrl}/OBSERVATORIO-PRECIOS-CBBA`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas del sitio publicado, con datos reales.',
        images: [
          {src: 'projects/observatorio-precios/resumen.webp', caption: 'Resumen: cuánto cuesta la canasta y qué pasó con el dólar'},
          {src: 'projects/observatorio-precios/super-vs-mercado.webp', caption: 'Diferencia de precio entre el supermercado y los mercados'},
          {src: 'projects/observatorio-precios/productos.webp', caption: 'Detalle de un producto con su precio día a día'},
          {src: 'projects/observatorio-precios/modelos.webp', caption: 'Modelos sobre los datos: emparejamiento, grupos y saltos anómalos'},
          {src: 'projects/observatorio-precios/fuentes.webp', caption: 'Fuentes, frecuencia y método de cada número'},
        ],
      },
    ],
  },
  {
    title: 'Barbería',
    isFeatured: true,
    cover: 'projects/barberia/reserva-celular.webp',
    context: 'Proyecto personal · Demo en vivo',
    kind: 'Web full stack',
    description: 'Sistema de reservas para barberías: el cliente saca turno desde el celular sin crear cuenta, y el equipo administra la agenda, los barberos, los servicios y los horarios desde un panel.',
    highlights: [
      'Cálculo de horas libres por servicio y barbero, con días llenos marcados en la reserva',
      'Restricción en la base de datos para que dos personas nunca tomen la misma hora',
      'Enlace para cambiar o cancelar el turno, recordatorio por correo y límites de peticiones',
    ],
    tags: ['C#', '.NET', 'SvelteKit', 'TypeScript', 'PostgreSQL', 'Playwright'],
    links: [{label: 'Demo', href: 'https://barberia-mat13.vercel.app'}, {label: 'Código', href: `${githubUrl}/barberia`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas de la demo publicada, con una barbería de ejemplo.',
        images: [
          {src: 'projects/barberia/ingresar.webp', caption: 'Ingreso del dueño y los barberos al panel'},
          {src: 'projects/barberia/reserva-celular.webp', caption: 'Reserva desde el celular: portada, día y hora, y talón del turno'},
          {src: 'projects/barberia/agenda.webp', caption: 'Agenda del día con el detalle de un turno'},
          {src: 'projects/barberia/servicios.webp', caption: 'Servicios con duración y precio'},
          {src: 'projects/barberia/horarios.webp', caption: 'Horario de atención de la barbería y de cada barbero'},
        ],
      },
    ],
  },
  {
    title: 'Kuntur',
    isFeatured: true,
    cover: 'projects/kuntur/playground.webp',
    context: 'Proyecto personal · Playground en vivo',
    kind: 'Lenguaje y compilador',
    description: 'Lenguaje de programación en español, y también en quechua, pensado para aprender a programar con errores claros y para ver cómo funciona un compilador por dentro.',
    highlights: [
      'Análisis léxico, sintáctico y semántico con deducción de tipos',
      'Intérprete y compilador a WebAssembly escrito byte por byte, sin bibliotecas',
      'Playground web con cada etapa del compilador, ejercicios con corrección automática y extensión para VS Code',
    ],
    tags: ['TypeScript', 'WebAssembly', 'Vitest', 'Compiladores'],
    links: [{label: 'Playground', href: 'https://mateomerino14.github.io/KUNTUR-LENGUAJE/'}, {label: 'Código', href: `${githubUrl}/KUNTUR-LENGUAJE`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas del playground publicado.',
        images: [
          {src: 'projects/kuntur/playground.webp', caption: 'Playground con las etapas del compilador tejidas como un aguayo'},
          {src: 'projects/kuntur/paso-a-paso.webp', caption: 'Ejecución paso a paso con la pila de llamadas y las variables'},
          {src: 'projects/kuntur/errores.webp', caption: 'Errores detectados antes de ejecutar, con sugerencias de nombres'},
          {src: 'projects/kuntur/runasimi.webp', caption: 'El mismo programa escrito en quechua'},
          {src: 'projects/kuntur/ejercicios.webp', caption: 'Ejercicios con corrección automática'},
        ],
      },
    ],
  },
  {
    title: 'Sistema Farmacia',
    isFeatured: true,
    cover: 'projects/sistema-farmacia/reporte-ventas.webp',
    context: 'Proyecto propio · Versión 1.0.1',
    kind: 'Escritorio',
    description: 'Sistema de escritorio para farmacias independientes: inventario por lotes con vencimiento, compras a proveedores, ventas con receta, reportes, respaldos y empleados con permisos. Está preparado para migrar a la web con el mismo núcleo.',
    highlights: [
      'Núcleo de negocio en Rust con SQLite y migraciones versionadas',
      'Lotes con vencimiento (FEFO) y comprobantes con código QR verificable',
      'Reportes en Excel y PDF, respaldos automáticos y resumen diario por correo',
    ],
    tags: ['Tauri', 'Rust', 'Vue', 'TypeScript', 'SQLite'],
    links: [],
    isPrivateCode: true,
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas de la aplicación de escritorio real, con una farmacia de ejemplo y casi un mes de ventas.',
        images: [
          {src: 'projects/sistema-farmacia/inicio-sesion.webp', caption: 'Inicio de sesión con bloqueo tras varios intentos fallidos'},
          {src: 'projects/sistema-farmacia/inicio.webp', caption: 'Pantalla principal con el medallón de la farmacia y los avisos de stock y vencimientos'},
          {src: 'projects/sistema-farmacia/vender.webp', caption: 'Venta con varias presentaciones, receta médica y cobro en efectivo, QR, tarjeta o mixto'},
          {src: 'projects/sistema-farmacia/inventario.webp', caption: 'Inventario con stock por lote, mínimo, precios por presentación y vencimientos'},
          {src: 'projects/sistema-farmacia/compras.webp', caption: 'Historial de compras a proveedores, al contado y a crédito, con la deuda pendiente'},
          {src: 'projects/sistema-farmacia/reporte-ventas.webp', caption: 'Reporte de ventas del mes por día, forma de cobro y producto'},
          {src: 'projects/sistema-farmacia/reporte-ganancia.webp', caption: 'Ganancia y margen calculados con el costo de cada lote vendido'},
          {src: 'projects/sistema-farmacia/vencimientos.webp', caption: 'Lotes por vencer en los próximos 90 días, valorizados al costo'},
        ],
      },
    ],
  },
  {
    title: 'Socavón y Espejo',
    isFeatured: true,
    cover: 'projects/socavon/tio.webp',
    context: 'Proyecto personal · Videojuegos',
    kind: 'Juegos 3D',
    description: 'Dos juegos de terror en primera persona del universo del Manqha Pacha. En Socavón, un minero de 17 años queda atrapado en el Cerro Rico de Potosí mientras lo caza el Tío. En Espejo, una fotógrafa descubre en el salar de Uyuni que algo vive del otro lado de los reflejos.',
    highlights: [
      'Socavón: seis niveles, dos finales e IA del Tío que patrulla, oye, rastrea y se calma con ofrendas',
      'Espejo: cinco niveles, tres finales y un ente que solo se ve por la cámara y en los espejos',
      'Modelos generados con scripts de Blender en Python y versión para Windows en Releases',
    ],
    tags: ['Godot', 'Blender', 'Python'],
    links: [
      {label: 'Código Socavón', href: `${githubUrl}/socavon`},
      {label: 'Descargar Socavón', href: `${githubUrl}/socavon/releases`},
      {label: 'Código Espejo', href: `${githubUrl}/espejo`},
      {label: 'Descargar Espejo', href: `${githubUrl}/espejo/releases`},
    ],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Socavón',
        note: 'Capturas del juego, sin interfaz.',
        images: [
          {src: 'projects/socavon/galeria.webp', caption: 'Una galería de la mina con los rieles hacia el fondo'},
          {src: 'projects/socavon/altar.webp', caption: 'El primer altar, donde se deja la ofrenda al Tío'},
          {src: 'projects/socavon/tio.webp', caption: 'El Tío en la cámara del nivel 4'},
          {src: 'projects/socavon/fichas.webp', caption: 'El tablero de fichas del nivel 5, «Los siete»'},
          {src: 'projects/socavon/bocamina.webp', caption: 'La luz de la bocamina, al final del recorrido'},
        ],
      },
      {
        type: MEDIA_TYPES.gallery,
        label: 'Espejo',
        note: 'Capturas del juego, sin interfaz.',
        images: [
          {src: 'projects/espejo/pasillo.webp', caption: 'El pasillo del hostal de sal en Colchani'},
          {src: 'projects/espejo/reflejo.webp', caption: 'El Q\'ispi aparece solo en el reflejo del espejo'},
          {src: 'projects/espejo/qispi.webp', caption: 'El Q\'ispi visto a través de la cámara'},
          {src: 'projects/espejo/trenes.webp', caption: 'La locomotora en el cementerio de trenes'},
          {src: 'projects/espejo/salar.webp', caption: 'El salar convertido en espejo'},
        ],
      },
    ],
  },
  {
    title: 'Maison Brumaire',
    isFeatured: true,
    cover: 'projects/maison-brumaire/portada.webp',
    context: 'Proyecto personal · Sitio en vivo',
    kind: 'Web 3D',
    description: 'Tienda ficticia de tés franceses contada con una escena 3D que avanza con el scroll: la tetera humea en la bruma, la lata se abre y suelta las hojas, la colección surge de la niebla y la tetera sirve una taza.',
    highlights: [
      'Cámara que interpola entre poses por parada, con ajuste propio para celular',
      'Modelos hechos con scripts de Blender en Python y exportados a glTF',
      'El scroll no vuelve a renderizar componentes: la escena lee el progreso en cada cuadro',
    ],
    tags: ['React', 'TypeScript', 'Three.js', 'Blender', 'Vitest'],
    links: [{label: 'Sitio', href: 'https://mateomerino14.github.io/MAISON-BRUMAIRE/'}, {label: 'Código', href: `${githubUrl}/MAISON-BRUMAIRE`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas del sitio publicado. La marca y los productos son ficticios.',
        images: [
          {src: 'projects/maison-brumaire/portada.webp', caption: 'Portada con la tetera y la taza en la bruma'},
          {src: 'projects/maison-brumaire/lata.webp', caption: 'La lata se abre como un cofre'},
          {src: 'projects/maison-brumaire/hojas.webp', caption: 'Las hojas de té vuelan en espiral'},
          {src: 'projects/maison-brumaire/coleccion.webp', caption: 'La colección de otoño con el carrito de demostración'},
          {src: 'projects/maison-brumaire/ritual.webp', caption: 'El ritual: la tetera sirve el té'},
        ],
      },
    ],
  },
  {
    title: 'Prototipo HTR para código manuscrito',
    isFeatured: true,
    context: 'Paper científico · KU Leuven',
    kind: 'Investigación',
    description: 'Prototipo de mi paper científico con tutoría del Dr. Tom Schrijvers, de KU Leuven, Bélgica: transcribe el código Java y Python escrito a mano en exámenes de la FCyT-UMSS y corrige sus errores léxicos.',
    highlights: [
      'Comparación de TrOCR, PaddleOCR y Tesseract con métricas CER y WER',
      'Segmentación de líneas, prueba piloto y análisis estadístico de errores',
      'Corrección léxica con las palabras reservadas de cada lenguaje e interfaz en Streamlit',
    ],
    tags: ['Python', 'TrOCR', 'PaddleOCR', 'Tesseract', 'Streamlit'],
    links: [],
    isPrivateCode: true,
    media: [
      {
        type: MEDIA_TYPES.code,
        label: 'Código',
        file: 'piloto/metricas.py',
        language: 'Python',
        code: `def levenshtein(a, b):
    if len(a) < len(b):
        a, b = b, a

    fila_anterior = list(range(len(b) + 1))
    for i, elem_a in enumerate(a, start=1):
        fila_actual = [i]
        for j, elem_b in enumerate(b, start=1):
            eliminacion = fila_anterior[j] + 1
            insercion = fila_actual[j - 1] + 1
            sustitucion = fila_anterior[j - 1] + (elem_a != elem_b)
            fila_actual.append(min(eliminacion, insercion, sustitucion))
        fila_anterior = fila_actual

    return fila_anterior[-1]


def cer(referencia, hipotesis):
    return _tasa_error(normalizar(referencia), normalizar(hipotesis))`,
      },
    ],
  },
  {
    title: 'SansiStore',
    cover: 'projects/sansistore/inicio.webp',
    context: 'Procesos Ágiles · Proyecto en equipo',
    kind: 'E-commerce',
    description: 'Tienda en línea de la comunidad UMSS construida por varios equipos con Scrum: catálogo, carrito, pedidos, inventario, vendedores y repartidores. Formé parte del equipo Divinity Minds.',
    highlights: [
      'Carrito de compras sincronizado con Firestore y guardado local para visitantes',
      'Filtro de productos por categorías y mejoras en las tarjetas de producto',
      'Aviso por correo cuando un producto agotado vuelve a tener stock, con Cloud Functions',
    ],
    tags: ['Astro', 'React', 'TypeScript', 'Firebase', 'Tailwind'],
    links: [{label: 'Código', href: 'https://github.com/ProcesosAgilesUMSS/sansistore'}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas del sitio publicado en Vercel.',
        images: [
          {src: 'projects/sansistore/inicio-sesion.webp', caption: 'Inicio de sesión con la cuenta institucional de la UMSS'},
          {src: 'projects/sansistore/inicio.webp', caption: 'Portada con buscador, categorías y ofertas'},
          {src: 'projects/sansistore/filtro-categorias.webp', caption: 'Catálogo con el filtro por categorías'},
          {src: 'projects/sansistore/detalle-producto.webp', caption: 'Detalle de un producto agotado'},
          {src: 'projects/sansistore/carrito.webp', caption: 'Carrito con el resumen de pago'},
        ],
      },
      {
        type: MEDIA_TYPES.code,
        label: 'Código',
        file: 'functions/index.js',
        language: 'JavaScript',
        code: `export const notificarStockDisponible = onDocumentUpdated(
    {
      document: "inventory/{productId}",
      region: "southamerica-east1",
      secrets: [gmailUser, gmailPass],
    },
    async (event) => {
      const before = event.data.before.data();
      const after = event.data.after.data();

      const stockAntes = before.stockAvailable ?? 0;
      const stockDespues = after.stockAvailable ?? 0;

      if (stockAntes > 0 || stockDespues <= 0) {
        return;
      }

      const productId = event.params.productId;
      const subscribersSnap = await db
          .collection("stockAlerts")
          .doc(productId)
          .collection("subscribers")
          .get();`,
      },
    ],
  },
  {
    title: 'EXPRESA · Analizador de comunicación',
    cover: 'projects/expresa/reporte.webp',
    context: 'Inteligencia Artificial · Proyecto en equipo',
    kind: 'Escritorio con IA',
    description: 'Aplicación de escritorio que transcribe la voz con Whisper y analiza la forma de hablar: muletillas, velocidad, pausas, vocabulario, claridad y tono. Genera un reporte con puntuación, recomendaciones y ejercicios. Después de la entrega reestructuré el código y le agregué pruebas.',
    highlights: [
      'Más de 300 muletillas en 10 categorías, con detección por contexto y similitud TF-IDF',
      'Análisis acústico del tono de voz con librosa',
      'Lógica separada de la interfaz, pruebas automáticas e integración continua',
    ],
    tags: ['Python', 'Whisper', 'Tkinter', 'librosa'],
    links: [{label: 'Código', href: `${githubUrl}/ANALIZADOR-DE-COMUNICACION`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas de la aplicación analizando textos de ejemplo.',
        images: [
          {src: 'projects/expresa/audio.webp', caption: 'Pestaña de audio: grabar la voz o elegir un archivo'},
          {src: 'projects/expresa/texto.webp', caption: 'Pestaña de texto con el discurso a analizar'},
          {src: 'projects/expresa/reporte.webp', caption: 'Reporte con la puntuación global y las métricas clave'},
          {src: 'projects/expresa/muletillas.webp', caption: 'Detalle de muletillas por categoría y claridad del discurso'},
          {src: 'projects/expresa/historial.webp', caption: 'Historial de análisis guardados'},
        ],
      },
    ],
  },
  {
    title: 'Despliegue con Ansible en openSUSE',
    cover: 'projects/ansible-aso/tareas.webp',
    context: 'Universidad · Proyecto en equipo',
    kind: 'Infraestructura',
    description: 'Playbook que instala y configura de forma remota Apache, PHP, phpMyAdmin, MariaDB, PostgreSQL, Samba y FTP en un servidor openSUSE 16, con un rol por servicio y las contraseñas cifradas.',
    highlights: [
      'Un rol por servicio, cada uno con su tag para desplegarlo por separado',
      'Contraseñas cifradas con ansible-vault y conexión por llave SSH',
      'Firewall, SELinux y PostgreSQL con conexión remota solo por SSL',
    ],
    tags: ['Ansible', 'Linux', 'PostgreSQL', 'MariaDB'],
    links: [{label: 'Código', href: `${githubUrl}/ANSIBLE_ASO`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Comandos ejecutados en local sobre el repositorio, sin conectarse al servidor.',
        images: [
          {src: 'projects/ansible-aso/estructura.webp', caption: 'Estructura del proyecto con un rol por servicio'},
          {src: 'projects/ansible-aso/inventario.webp', caption: 'Inventario y revisión de sintaxis del playbook'},
          {src: 'projects/ansible-aso/etiquetas.webp', caption: 'Etiquetas para desplegar cada servicio por separado'},
          {src: 'projects/ansible-aso/tareas.webp', caption: 'Tareas de Apache y MariaDB'},
          {src: 'projects/ansible-aso/tareas-2.webp', caption: 'Tareas de PostgreSQL, Samba y FTP'},
        ],
      },
    ],
  },
  {
    title: 'Gestor de portafolios profesionales',
    context: 'Taller de Ingeniería de Software',
    kind: 'Web en equipo',
    description: 'Plataforma para que cada usuario arme su portafolio profesional: datos personales, formación, experiencia, habilidades, proyectos y certificados, con un perfil público y una versión imprimible.',
    highlights: [
      'Equipo de 10 personas con Scrum, ramas por funcionalidad y Pull Requests',
      'Área de certificados, perfil público y recuperación de contraseña',
      'Documentación del frontend y de sus componentes',
    ],
    tags: ['React', 'TypeScript', 'Tailwind', 'Vitest', 'Storybook'],
    links: [{label: 'Código', href: 'https://github.com/gonchi2332/six_seven_frontend'}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas del frontend real con datos ficticios.',
        images: [
          {src: 'projects/gestor-portafolios/inicio-sesion.webp', caption: 'Inicio de sesión'},
          {src: 'projects/gestor-portafolios/portada.webp', caption: 'Portada para buscar y verificar perfiles'},
          {src: 'projects/gestor-portafolios/perfil-publico.webp', caption: 'Perfil público con datos personales y de contacto'},
          {src: 'projects/gestor-portafolios/habilidades.webp', caption: 'Habilidades técnicas con su nivel de dominio'},
          {src: 'projects/gestor-portafolios/certificados.webp', caption: 'Área de certificados en el perfil público'},
        ],
      },
    ],
  },
  {
    title: 'Sitio web del Centro MEMI',
    context: 'Universidad',
    kind: 'Sitio institucional',
    description: 'Sitio web institucional del Centro de Mejoramiento de la Enseñanza de la Matemática e Informática de la FCyT-UMSS: el centro, sus cursos, publicaciones, servicios y la sección ICPC UMSS.',
    highlights: [
      'Diseño mobile first, adaptable a celular, tablet y escritorio',
      'Carrusel de novedades, menú con submenús y filtros de publicaciones',
      'Formularios para registrar cursos, publicaciones, afiches y fotos',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{label: 'Código', href: `${githubUrl}/CENTRO-MEMI-WEBSITE`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Capturas del sitio funcionando con su propio contenido.',
        images: [
          {src: 'projects/centro-memi/inicio.webp', caption: 'Portada con el lema del centro y acceso a la navegación'},
          {src: 'projects/centro-memi/mision-vision.webp', caption: 'Misión, visión y valores del centro'},
          {src: 'projects/centro-memi/cursos.webp', caption: 'Cursos y seminarios con su formulario de registro'},
          {src: 'projects/centro-memi/servicios.webp', caption: 'Servicios que ofrece el centro'},
          {src: 'projects/centro-memi/icpc.webp', caption: 'Sección ICPC UMSS con el registro de afiches'},
        ],
      },
    ],
  },
  {
    title: 'Chat grupal con sockets',
    cover: 'projects/chat-sockets/terminales.webp',
    context: 'Universidad · Redes',
    kind: 'Consola',
    description: 'Chat por consola en el que varios clientes conversan a través de un servidor TCP. Cada mensaje que escribe un cliente llega al resto de los conectados.',
    highlights: [
      'Servidor multihilo con un hilo por cliente conectado',
      'Recepción en segundo plano para leer y escribir al mismo tiempo',
      'Lista de conexiones segura entre hilos y envíos sincronizados por socket',
    ],
    tags: ['Java', 'Sockets TCP', 'Redes'],
    links: [{label: 'Código', href: `${githubUrl}/CHAT-SOCKETS-JAVA`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Servidor y tres clientes ejecutándose en la misma computadora.',
        images: [
          {src: 'projects/chat-sockets/conexion.webp', caption: 'Un cliente elige su nombre y se conecta al chat'},
          {src: 'projects/chat-sockets/servidor.webp', caption: 'El servidor escucha en el puerto 5000 y cuenta los clientes en línea'},
          {src: 'projects/chat-sockets/conversacion.webp', caption: 'Conversación vista desde uno de los clientes'},
          {src: 'projects/chat-sockets/terminales.webp', caption: 'Servidor y tres clientes conversando al mismo tiempo'},
          {src: 'projects/chat-sockets/desconexion.webp', caption: 'Los clientes salen y el servidor cierra cada conexión'},
        ],
      },
      {
        type: MEDIA_TYPES.code,
        label: 'Código',
        file: 'src/ThreadServidor.java',
        language: 'Java',
        code: `@Override
public void run() {
    try {
        while (true) {
            String mensaje = flujo.readUTF();
            enviarTodosDemas(mensaje);
        }
    } catch (IOException e) {
        desconectar();
    }
}

private void enviarTodosDemas(String mensaje) {
    for (Socket user : Servidor.listaUsuarios) {
        if (user != client) {
            enviar(mensaje, user);
        }
    }
}

private void enviar(String mensaje, Socket clienteOtro) {
    synchronized (clienteOtro) {
        try {
            DataOutputStream flujoSalida = new DataOutputStream(clienteOtro.getOutputStream());
            flujoSalida.writeUTF(mensaje);
        } catch (IOException e) {
            System.out.println("Error enviando mensaje");
        }
    }
}`,
      },
    ],
  },
  {
    title: 'Capilla con bibliotecaria en 3D',
    cover: 'projects/capilla/pasillo.webp',
    context: 'Universidad',
    kind: 'Modelado 3D',
    description: 'Escena modelada en Blender: el interior de una capilla convertida en biblioteca, con estanterías, lámpara colgante, puerta de arco y una bibliotecaria al fondo del pasillo.',
    highlights: [
      'Modelado de la arquitectura, el mobiliario y la iluminación interior',
      'Renders con Cycles desde varios puntos de la escena',
      'Modelo exportado a glTF para recorrerlo en vivo en el navegador',
    ],
    tags: ['Blender', 'Three.js'],
    links: [{label: 'Código', href: `${githubUrl}/CAPILLA-BLENDER`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Renders',
        note: 'Renders generados con Cycles a partir del archivo .blend del repositorio.',
        images: [
          {src: 'projects/capilla/pasillo.webp', caption: 'Pasillo central con las estanterías y la bibliotecaria al fondo'},
          {src: 'projects/capilla/lampara.webp', caption: 'Lámpara colgante y vegetación sobre la entrada'},
          {src: 'projects/capilla/bibliotecaria.webp', caption: 'Bibliotecaria con un libro frente a la puerta de arco'},
          {src: 'projects/capilla/estanterias.webp', caption: 'Detalle de las estanterías con libros'},
          {src: 'projects/capilla/recorrido.webp', caption: 'Vista del pasillo desde la puerta de arco'},
        ],
      },
      {
        type: MEDIA_TYPES.model,
        label: 'Modelo 3D',
        src: 'projects/capilla/capilla.glb',
        rotation: [0, Math.PI, 0],
        camera: {position: [-205, 55, 362], target: [-205, 42, 0]},
        lights: [
          {position: [-206, 58, 98], intensity: 2.2, color: '#ffd9a0', decay: 0, distance: 420},
          {position: [-205, 60, -10], intensity: 1.4, color: '#ffe7c2', decay: 0, distance: 260},
        ],
        controls: {minDistance: 40, maxDistance: 380, minAzimuthAngle: -0.08, maxAzimuthAngle: 0.08, minPolarAngle: 1.45, maxPolarAngle: 1.66},
        note: 'Arrastra para girar, rueda o pellizca para acercar.',
      },
    ],
  },
  {
    title: 'Diagramador de flujo SVG',
    cover: 'projects/diagramador/editor.webp',
    context: 'Universidad',
    kind: 'Web interactiva',
    description: 'Editor web para dibujar diagramas de flujo con SVG puro: figuras, conexiones ortogonales con flechas, zoom y edición de texto en línea.',
    highlights: [
      'Conexiones que se recalculan al mover las figuras',
      'Autoguardado local con PouchDB',
      'Importación y exportación de diagramas en JSON',
    ],
    tags: ['JavaScript', 'SVG', 'PouchDB'],
    links: [{label: 'Código', href: `${githubUrl}/DIAGRAMADOR-FLUJO-SVG`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Diagrama de ejemplo cargado con el importador JSON del propio editor.',
        images: [
          {src: 'projects/diagramador/editor-vacio.webp', caption: 'Editor vacío con la paleta de figuras y los modos de trabajo'},
          {src: 'projects/diagramador/construccion.webp', caption: 'Diagrama en construcción con entrada, proceso y decisión'},
          {src: 'projects/diagramador/editor.webp', caption: 'Diagrama completo con decisiones Sí/No y conexiones ortogonales'},
          {src: 'projects/diagramador/edicion-texto.webp', caption: 'Edición del texto de un proceso con el editor en línea'},
          {src: 'projects/diagramador/zoom.webp', caption: 'Zoom sobre la decisión y sus salidas'},
        ],
      },
    ],
  },
  {
    title: 'Landing page Academia Digital Pro',
    context: 'Proyecto web',
    kind: 'Landing page',
    description: 'Landing page de un programa de 12 semanas para crear un primer curso online. La rediseñé con una tipografía editorial, fotos reales y un texto claro sobre qué incluye el programa y cómo inscribirse.',
    highlights: [
      'Tipografía Alegreya y paleta propia en verde pizarra y amarillo lápiz',
      'Programa explicado por etapas, con las semanas que dura cada una',
      'Formulario de inscripción con validación y mensaje de confirmación',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{label: 'Código', href: `${githubUrl}/PRIMERA-LANDING-PAGE`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Capturas',
        note: 'Fotos de Unsplash y video embebido desde YouTube.',
        images: [
          {src: 'projects/landing-academia/inicio.webp', caption: 'Portada con la propuesta, la inscripción y los datos clave del programa'},
          {src: 'projects/landing-academia/programa.webp', caption: 'Programa en cuatro etapas, con las semanas de cada una'},
          {src: 'projects/landing-academia/video.webp', caption: 'Video embebido para conocer más antes de inscribirse'},
          {src: 'projects/landing-academia/incluye.webp', caption: 'Qué incluye el programa, junto a una foto de una clase en línea'},
          {src: 'projects/landing-academia/inscripcion.webp', caption: 'Formulario de inscripción con la confirmación de la reserva'},
        ],
      },
    ],
  },
  {
    title: 'Simulación de sistemas en R',
    context: 'Universidad',
    kind: 'Datos y estadística',
    description: 'Generadores de números pseudoaleatorios implementados desde cero y pruebas estadísticas para validar su calidad.',
    highlights: [
      'Generadores congruenciales y transformación inversa',
      'Pruebas de Póker, Chi-cuadrada y corridas',
      'Simulaciones de Monte Carlo con gráficos de convergencia',
    ],
    tags: ['R', 'Estadística'],
    links: [{label: 'Código', href: `${githubUrl}/ANALISIS-DE-DATOS-EN-SIMULACION-DE-SISTEMAS`}],
    media: [
      {
        type: MEDIA_TYPES.gallery,
        label: 'Gráficos',
        note: 'Gráficos generados al ejecutar las funciones del repositorio con R.',
        images: [
          {src: 'projects/simulacion-r/transformada-inversa.webp', caption: 'Transformada inversa: histograma de 5000 valores generados frente a la densidad teórica'},
          {src: 'projects/simulacion-r/dado-convergencia.webp', caption: 'Convergencia de la frecuencia relativa de cada cara en 5000 lanzamientos de un dado'},
          {src: 'projects/simulacion-r/dado-frecuencias.webp', caption: 'Frecuencia absoluta de cada cara frente al valor esperado'},
          {src: 'projects/simulacion-r/estimacion-pi.webp', caption: 'Estimación de π por Monte Carlo con un generador congruencial mixto'},
          {src: 'projects/simulacion-r/distribucion-tir.webp', caption: 'Distribución acumulada de la TIR de un proyecto en 1000 corridas'},
        ],
      },
      {
        type: MEDIA_TYPES.code,
        label: 'Código',
        file: 'Generados de variables aleatorias.R',
        language: 'R',
        code: `GeneradorCongruencialMixto <- setRefClass("GeneradorCongruencialMixto", fields = list(
  semilla = "numeric",
  multiplicador = "numeric",
  incremento = "numeric",
  modulo = "numeric"
),
methods = list(generarNumeros = function(cantidad) {
  valores <- numeric(cantidad + 1)
  valores[1] <- semilla
  for (i in 2:(cantidad + 1)) {
    valores[i] <- (multiplicador * valores[i - 1] + incremento) %% modulo
  }
  return(valores)
}))`,
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.isFeatured);

export const OTHER_PROJECTS = PROJECTS.filter((project) => !project.isFeatured);

/* ================================================================
   DATOS DEL PORTAFOLIO
   Es el único archivo que necesitas editar. La guía paso a paso está
   en C:\Portafolio\AGREGAR_PROYECTO.md
   Reglas rápidas:
   - Los textos van entre comillas "..." y cada elemento termina en coma.
   - Si un campo no lo usas, déjalo vacío: "" o [].
   - Las rutas de imágenes empiezan en img/ (por ejemplo "img/proyectos/reclamos/tablero.png").
   ================================================================ */

window.PORTAFOLIO = {
  perfil: {
    nombre: "Ariel Cáceres Rosales",
    titular: "Analista de datos",
    herramientasTitular: ["Excel", "SQL Server", "Power BI", "Python"],
    frase: "Transformo datos en decisiones.",
    resumen:
      "Egresado de Ingeniería Industrial de la Universidad Peruana de Ciencias Aplicadas (UPC), con experiencia en los sectores financiero, eléctrico y logístico. " +
      "Consolido información dispersa, construyo reportes y tableros de indicadores y propongo mejoras de procesos " +
      "a partir de los datos.",
    ciudad: "Lima, Perú",
    foto: "img/autor.jpg",
    correo: "ariel.caceres.ingenieria@gmail.com",
    linkedin: "https://www.linkedin.com/in/arielcaceresr/",
    github: "https://github.com/ArielCaceres-Analytics",
    // CV en PDF para descargar. Déjalo vacío ("") para ocultar el botón.
    // Recomendación: una versión sin teléfono ni DNI, guardada como sitio/docs/CV_Ariel_Caceres.pdf
    cv: "",
  },

  sobreMi: [
    "Me formé como ingeniero industrial, por eso veo los datos como parte de un proceso: de dónde vienen, qué tan confiables son y qué decisión deben respaldar.",
    "En mis prácticas he trabajado con operaciones bancarias, atención de solicitudes de clientes y reportes logísticos. En todas encontré lo mismo: información repartida en muchos archivos y poco tiempo para analizarla. Automatizar y ordenar esa información es lo que más disfruto.",
    "Hoy me enfoco en el análisis de datos con Excel, SQL Server y Power BI, y en desarrollar proyectos con datos públicos del Perú que respondan preguntas reales.",
  ],

  formacion: [
    {
      titulo: "Ingeniería Industrial",
      institucion: "Universidad Peruana de Ciencias Aplicadas (UPC)",
      detalle: "Egresado · diciembre de 2026",
      logo: "img/upc.jpg",
    },
    {
      titulo: "Mención Propia en Calidad",
      institucion: "Facultad de Ingeniería · UPC",
      detalle: "15 créditos académicos · julio de 2026",
      logo: "img/upc.jpg",
    },
  ],

  experiencia: [
    {
      cargo: "Practicante Preprofesional de Operaciones Post-Venta — Banca Personas",
      empresa: "Banco Interamericano de Finanzas",
      periodo: "abril de 2026 – actualidad",
      inicio: "2026-04", fin: "",   // fin vacío = trabajo actual
      sector: "Banca",
      herramientas: ["Excel", "VBA"],
      lugar: "Lima (híbrido)",
      funciones: [
        "Ejecuto la liberación de garantías hipotecarias y vehiculares, y de depósitos a plazo condicionados, verificando la documentación y el cumplimiento de los procedimientos internos.",
        "Brindo soporte operativo y análisis de información a ejecutivos comerciales y equipos de atención.",
        "Hago seguimiento del estado de las operaciones y de procesos críticos del área de recaudación de servicios, cuidando los plazos establecidos.",
        "Actualizo datos maestros y cambios en la estructura de cuentas de clientes, resguardando la integridad y trazabilidad de la información.",
      ],
      logro: "Desarrollé una herramienta en Excel (VBA) para verificar garantías, que redujo los tiempos de validación y los errores manuales.",
    },
    {
      cargo: "Practicante Comercial",
      empresa: "Luz del Sur",
      periodo: "octubre de 2025 – marzo de 2026",
      inicio: "2025-10", fin: "2026-03",
      sector: "Sector eléctrico",
      herramientas: ["Sistema corporativo", "Reportes del área"],
      lugar: "Lima",
      funciones: [
        "Gestioné y registré solicitudes de clientes (nuevas conexiones, reclamos y facturación) en el sistema corporativo, asegurando la calidad de la información ingresada.",
        "Organicé, validé y di trazabilidad a documentos, cartas y expedientes comerciales.",
        "Consolidé la información diaria del flujo de atención para la revisión de procesos y los reportes del área.",
      ],
      logro: "Ordené el registro de las solicitudes diarias, lo que redujo errores de ingreso y agilizó la consulta de expedientes del equipo.",
    },
    {
      cargo: "Asistente de Procesos Logísticos",
      empresa: "Reparto Rosales S.R.L.",
      periodo: "septiembre de 2024 – agosto de 2025",
      inicio: "2024-09", fin: "2025-08",
      sector: "Logística",
      herramientas: ["Excel", "Power BI"],
      lugar: "Lima",
      funciones: [
        "Procesé en Excel la información diaria de rutas y pedidos enviada por la operación.",
        "Elaboré reportes y tableros de control en Excel y Power BI para que la gerencia siguiera el rendimiento del equipo.",
        "Crucé bases de datos para construir tableros orientados a la toma de decisiones.",
      ],
      logro: "Centralicé la información logística dispersa en un tablero automatizado, que redujo el tiempo de elaboración de los reportes gerenciales.",
    },
  ],

  // nivel: 1 = Básico, 2 = Intermedio, 3 = Avanzado
  // usos: dónde aplicaste la herramienta (aparece como «Dónde lo usé»). Agrega tus proyectos cuando los termines.
  habilidades: [
    { nombre: "Excel", nivel: 3, detalle: "Tablas dinámicas, Power Query (limpieza y consolidación), macros/VBA, BUSCARX y funciones lógicas, tableros.",
      usos: ["Banco Interamericano de Finanzas: herramienta en VBA para verificar garantías", "Reparto Rosales: procesamiento diario de rutas y pedidos, y tableros de control"] },
    { nombre: "Power BI", nivel: 2, detalle: "Modelado de datos y relaciones, medidas DAX, reportes interactivos y seguimiento de indicadores.",
      usos: ["Reparto Rosales: tablero automatizado para el seguimiento gerencial del equipo"] },
    { nombre: "SQL Server", nivel: 2, detalle: "Consultas en SSMS, filtros, agregaciones con GROUP BY y uniones de tablas (JOIN).",
      usos: ["Certificado Learn SQL Basics for Data Science (UC Davis)", "Práctica con bases de datos bancarias simuladas en Dominio de Datos"] },
    { nombre: "Python", nivel: 1, detalle: "Fundamentos de programación aplicados al análisis de datos.",
      usos: [] },
  ],
  otrasHabilidades: ["Power Automate", "SAP (básico)", "Mejora continua de procesos", "Gestión de indicadores"],
  idiomas: [{ idioma: "Español", nivel: "Nativo" }, { idioma: "Inglés", nivel: "Básico" }],

  certificados: [
    { titulo: "Análisis de Datos con Excel", emisor: "Universidad Nacional de Ingeniería (UNI)", fecha: "julio de 2024", enlace: "" },
    { titulo: "Learn SQL Basics for Data Science", emisor: "University of California, Davis · Coursera", fecha: "junio de 2024", enlace: "" },
    { titulo: "Inteligencia Artificial", emisor: "Coursera", fecha: "", enlace: "" },
    { titulo: "Logística Integrada y Cadena de Abastecimiento", emisor: "Coursera", fecha: "", enlace: "" },
    { titulo: "Marketing en Redes Sociales", emisor: "Coursera", fecha: "", enlace: "" },
  ],

  /* Cómo trabajo: el proceso de análisis que sigo (sección del perfil). */
  metodo: [
    { paso: "Extraer", detalle: "Obtengo los datos desde su fuente original y documento de dónde vienen.", herramientas: ["Excel", "Python"] },
    { paso: "Limpiar", detalle: "Corrijo formatos, duplicados y vacíos, y cuadro los totales contra la fuente.", herramientas: ["Power Query", "Python"] },
    { paso: "Modelar", detalle: "Organizo las tablas y sus relaciones para que el análisis sea confiable.", herramientas: ["SQL Server", "Power BI"] },
    { paso: "Analizar", detalle: "Respondo preguntas de negocio con consultas y medidas verificables.", herramientas: ["SQL Server", "DAX"] },
    { paso: "Visualizar", detalle: "Construyo tableros claros, enfocados en los indicadores que importan.", herramientas: ["Power BI", "Excel"] },
    { paso: "Comunicar", detalle: "Traduzco los hallazgos en recomendaciones concretas para decidir.", herramientas: ["Informe", "Presentación"] },
  ],

  /* ----------------------------------------------------------------
     PROYECTOS (casos de estudio)
     Un proyecto solo se ve en la web cuando publicado: true.
     Mientras esté en false, puedes revisarlo en tu computadora abriendo
     index.html con doble clic: allí aparece con la etiqueta BORRADOR.
     ---------------------------------------------------------------- */
  proyectos: [
    {
      id: "reclamos-telecom",
      publicado: false,
      // Mientras no esté publicado: anunciar: true lo muestra como «En construcción» con su avance.
      anunciar: true,
      etapasCompletadas: 1,   // de 8: problema, extracción, limpieza, modelado, análisis, tablero, conclusiones, presentación
      titulo: "¿Por qué reclaman los usuarios de telecomunicaciones y cuándo tienen razón?",
      subtitulo: "Análisis de los reclamos presentados y resueltos ante las operadoras (OSIPTEL)",
      fecha: "",
      herramientas: ["Excel", "Power Query", "SQL Server", "Power BI"],
      portada: "",
      resultadoClave: "",
      problema: "",
      preguntas: [],
      fuente: { nombre: "OSIPTEL — Plataforma Nacional de Datos Abiertos", enlace: "", licencia: "", periodo: "" },
      datos: [],
      proceso: [
        { paso: "Extracción", detalle: "", captura: "" },
        { paso: "Limpieza y validación", detalle: "", captura: "" },
        { paso: "Modelado", detalle: "", captura: "" },
        { paso: "Análisis en SQL", detalle: "", captura: "" },
        { paso: "Tablero en Power BI", detalle: "", captura: "" },
      ],
      hallazgos: [],
      recomendaciones: [],
      capturas: [],
      aprendizajes: [],
      repositorio: "",
      tablero: "",
    },
    {
      id: "compras-estado",
      publicado: false,
      anunciar: false,
      etapasCompletadas: 0,
      titulo: "¿Quién se lleva las compras del Estado por catálogo electrónico?",
      subtitulo: "Concentración de proveedores y entidades en las órdenes de Perú Compras",
      fecha: "",
      herramientas: ["Python", "SQL Server", "Power BI"],
      portada: "",
      resultadoClave: "",
      problema: "",
      preguntas: [],
      fuente: { nombre: "Perú Compras — Plataforma Nacional de Datos Abiertos", enlace: "", licencia: "", periodo: "" },
      datos: [],
      proceso: [
        { paso: "Extracción", detalle: "", captura: "" },
        { paso: "Limpieza con Python", detalle: "", captura: "" },
        { paso: "Modelado", detalle: "", captura: "" },
        { paso: "Análisis en SQL", detalle: "", captura: "" },
        { paso: "Tablero en Power BI", detalle: "", captura: "" },
      ],
      hallazgos: [],
      recomendaciones: [],
      capturas: [],
      aprendizajes: [],
      repositorio: "",
      tablero: "",
    },
  ],

  /* Mensaje que se muestra en «Proyectos» mientras ninguno esté publicado. */
  proyectosEnCurso: "Primer caso de estudio en desarrollo: análisis de los reclamos de telecomunicaciones en el Perú con datos abiertos de OSIPTEL (Excel, SQL Server y Power BI).",

  /* ----------------------------------------------------------------
     INICIATIVAS
     ---------------------------------------------------------------- */
  iniciativas: [
    {
      titulo: "Dominio de Datos",
      subtitulo: "Plataforma web de entrenamiento en Excel, SQL Server, Power BI y Python",
      anio: "2026",
      rol: "Diseño del producto, definición de contenidos y control de calidad. Desarrollo con asistencia de IA.",
      imagen: "img/iniciativas/dominio-datos.png",
      puntos: [
        "Analicé 195 ofertas laborales en el Perú para identificar las competencias más solicitadas y, a partir de ellas, definí el temario y la ruta de aprendizaje.",
        "Definí la estructura de la plataforma: 51 temas y 1 201 ejercicios por niveles, con pruebas de dominio, simulacros técnicos y proyectos de KPI.",
        "Dirigí el desarrollo con asistencia de IA: revisé cada entrega, levanté observaciones en varias rondas y validé que las respuestas coincidieran con Excel, SQL Server, Power BI y Python.",
      ],
      enlace: "https://ariel-caceres-datos.netlify.app",
    },
  ],
};

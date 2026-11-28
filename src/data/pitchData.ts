export interface PitchExecutedActionDemo {
  label: string;
  detail: string;
  requiresConfirmation?: boolean;
}

export interface PitchReportDemo {
  title: string;
  category: string;
  highlights: string[];
}

export interface PitchUseCase {
  id: 'onboarding' | 'decisions' | 'projects' | 'copilot';
  badge: string;
  label: string;
  question: string;
  summary?: string;
  sourcedClaims: Array<{
    text: string;
    sourceTitle: string;
    sourceMeta: string;
    excerpt: string;
  }>;
  inference?: string;
  missingInfo?: string[];
  executedActions?: PitchExecutedActionDemo[];
  reportPreview?: PitchReportDemo;
}

export interface PitchSlideMeta {
  number: number;
  id: string;
  eyebrow: string;
  title: string;
  duration: string;
  audienceFocus: 'Todos' | 'Clientes B2B' | 'Inversionistas' | 'Técnico / Enterprise';
  speakerNotes: string;
}

export const PITCH_SLIDES: readonly PitchSlideMeta[] = [
  {
    number: 1,
    id: 'cover',
    eyebrow: 'Company Memory Platform',
    title: 'Tu empresa tiene memoria.',
    duration: '0:45 min',
    audienceFocus: 'Todos',
    speakerNotes:
      'Abre con calma y contundencia: "Cada empresa sabe mucho más de lo que recuerda." Presenta UBIKA (aclarando que el nombre es provisional mientras avanza validación de marca) como una Company Memory Platform con copiloto operativo: no es un chatbot genérico, es la memoria conectada y accionable de la organización ya desplegada en producción.',
  },
  {
    number: 2,
    id: 'problem',
    eyebrow: '01 · El problema',
    title: 'La amnesia operativa cuesta tiempo, decisiones repetidas y dependencia crítica.',
    duration: '1:00 min',
    audienceFocus: 'Clientes B2B',
    speakerNotes:
      'Conecta con una realidad universal de startups y empresas medianas: documentos en Drive, notas en Notion, acuerdos en Slack o reuniones y procedimientos en la cabeza de dos personas clave. Cuando alguien rota, entra un nuevo empleado o hay que auditar por qué se tomó una decisión, el contexto ya se perdió.',
  },
  {
    number: 3,
    id: 'why-now',
    eyebrow: '02 · Brecha del mercado',
    title: 'Las herramientas actuales guardan archivos o generan texto, pero no conservan ni ejecutan memoria institucional.',
    duration: '0:50 min',
    audienceFocus: 'Inversionistas',
    speakerNotes:
      'Diferencia claramente a UBIKA de tres categorías conocidas: almacenamiento (guarda archivos sin relaciones), wikis/buscadores (se desactualizan y devuelven listas sin contexto) y chatbots genéricos (inventan respuestas, ignoran permisos RBAC y no pueden actualizar proyectos, procesos ni decisiones reales de forma auditable).',
  },
  {
    number: 4,
    id: 'solution',
    eyebrow: '03 · La solución',
    title: 'Conocimiento conectado. Inteligencia compartida. Acción gobernada.',
    duration: '1:00 min',
    audienceFocus: 'Todos',
    speakerNotes:
      'Explica la propuesta de valor: UBIKA conecta documentos, procesos, proyectos y decisiones en un espacio unificado con búsqueda híbrida pgvector + FTS y un Copiloto Operativo capaz de emitir reportes ejecutivos y ejecutar cambios reales respetando RBAC y RLS. Resalta la regla de confianza: UBIKA nunca inventa evidencia y nunca borra sin confirmación explícita.',
  },
  {
    number: 5,
    id: 'use-cases',
    eyebrow: '04 · Casos de uso operativos',
    title: 'De consultar evidencia verificable a generar reportes y actualizar la operación.',
    duration: '1:45 min',
    audienceFocus: 'Clientes B2B',
    speakerNotes:
      'Recorre las 4 pestañas interactivas: los 3 casos de memoria (Incorporación, Decisiones y Proyectos) más la 4ª pestaña de Copiloto Operativo y Reportes. Señala que el asistente ya ejecuta altas y ediciones en Projects, Decisions y Processes bajo permisos RBAC/RLS, exporta reportes Markdown a Memory en un clic y siempre exige confirmación visual antes de cualquier eliminación.',
  },
  {
    number: 6,
    id: 'product',
    eyebrow: '05 · Producto MVP 0.1 en vivo',
    title: 'Los 6 módulos operativos ya construidos y conectados a datos reales.',
    duration: '1:00 min',
    audienceFocus: 'Clientes B2B',
    speakerNotes:
      'Muestra que el workspace completo ya está operativo en producción en ubika-nine.vercel.app: Onboarding multi-tenant en 3 pasos, Dashboard 100% real, Memory con extracción real PDF/DOCX/TXT/MD y vectores pgvector, UBIKA Assistant con Google Gemini y autoridad operativa, Projects/Decisions/Processes con relaciones N:M y Settings con RBAC y seguridad de cuenta.',
  },
  {
    number: 7,
    id: 'architecture',
    eyebrow: '06 · Arquitectura técnica',
    title: 'SaaS multi-tenant con IA serverless, búsqueda vectorial pgvector y cero lock-in.',
    duration: '1:10 min',
    audienceFocus: 'Técnico / Enterprise',
    speakerNotes:
      'Destaca tres decisiones de ingeniería ya verificadas en producción: 1) Base única Web responsive móvil + App Android compilada con Capacitor 7 (APK real app.ubika.memory), 2) Supabase multi-tenant (16 tablas RLS, 8 migraciones, pgvector 1536 dims + FTS español + Storage privado), 3) Rutas privadas Vercel /api/* con Google Gemini (gemini-flash-lite-latest + gemini-embedding-001) tras adaptadores intercambiables (AIProviderAdapter y MemoryEngineAdapter para Mycelium).',
  },
  {
    number: 8,
    id: 'security',
    eyebrow: '07 · Seguridad y gobierno',
    title: 'Aislamiento multi-tenant y control de autoridad desde la base de datos hasta la IA.',
    duration: '1:00 min',
    audienceFocus: 'Técnico / Enterprise',
    speakerNotes:
      'Para CTOs e inversionistas B2B, subraya que la seguridad gobierna incluso al asistente de IA: 16/16 tablas con RLS, claves compuestas (organization_id, id), validación de JWT y lectura del rol real en servidor (/api/assistant) antes de invocar Gemini, bloqueo estricto de escritura para rol Lector, confirmación obligatoria en UI para eliminaciones y borrado seguro de cuenta que preserva la memoria compartida.',
  },
  {
    number: 9,
    id: 'market-gtm',
    eyebrow: '08 · Mercado y Go-To-Market',
    title: 'Inicio enfocado en operaciones B2B en Latinoamérica, con arquitectura global.',
    duration: '0:55 min',
    audienceFocus: 'Inversionistas',
    speakerNotes:
      'Enfatiza el foco disciplinado: primero startups y empresas medianas (11–250 personas) donde el crecimiento genera caos documental inmediato. Adopción land-and-expand empezando por Operaciones y Dirección, sin exigir reemplazar Google Workspace, Notion o Slack.',
  },
  {
    number: 10,
    id: 'business-model',
    eyebrow: '09 · Modelo de negocio',
    title: 'SaaS B2B recurrente alineado al valor de la memoria organizacional.',
    duration: '0:45 min',
    audienceFocus: 'Inversionistas',
    speakerNotes:
      'Explica la estructura de monetización prevista (suscripción por organización/asientos + capacidad de memoria vectorial indexada, copiloto operativo y conectores). Sé transparente: las tarifas definitivas se calibran con la cohorte de empresas piloto.',
  },
  {
    number: 11,
    id: 'traction-roadmap',
    eyebrow: '10 · Estado real y Roadmap',
    title: '10 de 10 etapas del MVP 0.1 completadas, probadas (58 tests), web en vivo y APK Android compilado.',
    duration: '1:00 min',
    audienceFocus: 'Todos',
    speakerNotes:
      'Aquí generas máxima credibilidad: el 100% del MVP 0.1 (10 de 10 etapas) está completado, verificado con 58 pruebas automatizadas en 14 suites, desplegado en producción en ubika-nine.vercel.app y empaquetado como APK real de Android con Capacitor 7 (app.ubika.memory). Lo siguiente es activar la cohorte piloto y sumar conectores externos en Fase 1.1.',
  },
  {
    number: 12,
    id: 'cta',
    eyebrow: '11 · Próximo paso',
    title: 'Construyamos la memoria operativa de tu organización hoy.',
    duration: '0:45 min',
    audienceFocus: 'Todos',
    speakerNotes:
      'Cierra con dos llamados concretos: para empresas piloto, crear cuenta en menos de un minuto en ubika-nine.vercel.app y validar con documentos y proyectos reales; para inversionistas y aliados, agendar una demo en vivo del Copiloto y revisar el roadmap post-MVP.',
  },
] as const;

export const PITCH_USE_CASES: readonly PitchUseCase[] = [
  {
    id: 'onboarding',
    badge: 'Caso 1 · Recuperación de procesos',
    label: 'Incorporación de personal',
    question: '¿Dónde está documentado el proceso para incorporar un nuevo empleado?',
    sourcedClaims: [
      {
        text: 'El procedimiento vigente está definido en el Manual de Onboarding Operativo (v2.1): 1) Alta de correo y accesos por TI 48 h antes del ingreso, 2) Entrega de equipo y lectura de políticas en Día 1, 3) Asignación de mentor y revisión de objetivos de 30 días en Semana 1.',
        sourceTitle: 'Manual_Onboarding_Operativo_v2.1.pdf',
        sourceMeta: 'Categoría: RRHH y Talento · Estado: Indexado · pgvector + FTS',
        excerpt:
          '“48 horas antes del ingreso, Operaciones solicita aprovisionamiento de cuentas a TI y agenda la sesión de inducción general para el Día 1 a las 09:00…”',
      },
      {
        text: 'El responsable actual del procedimiento es la Coordinación de Personas y Operaciones, vinculada al proceso interno PROC-RRHH-04.',
        sourceTitle: 'Proceso interno: Incorporación de Colaboradores',
        sourceMeta: 'Módulo: Processes · Versión 2 · Vigente',
        excerpt:
          '“Responsable: Coordinación de Personas. Revisión trimestral obligatoria con anexos de checklist TI y firma de confidencialidad.”',
      },
    ],
    inference:
      'Si el ingreso corresponde a un perfil técnico, suele requerirse además acceso a repositorios; sin embargo, ese paso no aparece desglosado en el manual general.',
    missingInfo: [
      'No se encontró un checklist específico para puestos remotos internacionales.',
      'No consta la fecha de última actualización del anexo de seguridad informática.',
    ],
  },
  {
    id: 'decisions',
    badge: 'Caso 2 · Recuperación de decisiones',
    label: 'Acuerdos de reunión',
    question: '¿Qué acordamos en la última reunión sobre el proyecto?',
    sourcedClaims: [
      {
        text: 'En el comité del 18 de noviembre se aprobó priorizar el lanzamiento de la Fase 1 con carga documental y control de permisos RBAC antes de habilitar integraciones de terceros.',
        sourceTitle: 'Decisión DEC-014 · Alcance Fase 1 Operativa',
        sourceMeta: 'Módulo: Decisions · Fecha: 18 nov 2026 · Estado: Aprobada',
        excerpt:
          '“Motivo: reducir riesgo de seguridad y validar trazabilidad documental en piloto real antes de conectar Slack y Drive externos.”',
      },
      {
        text: 'Se designó a Dirección de Operaciones como responsable de validar 10 documentos reales de prueba con el equipo piloto.',
        sourceTitle: 'Acta_Comite_Proyecto_Atlas_18Nov.docx',
        sourceMeta: 'Categoría: Actas · Proyecto: Proyecto Atlas · Pág. 2',
        excerpt:
          '“Acuerdo #3: Dirección de Operaciones entregará el lote inicial de 10 documentos internos antes del cierre de semana.”',
      },
    ],
    inference:
      'El cronograma de integraciones externas queda desplazado a la fase posterior a la validación del piloto.',
    missingInfo: [
      'El acta no registra el presupuesto aprobado para licencias externas en Fase 2.',
    ],
  },
  {
    id: 'projects',
    badge: 'Caso 3 · Estado operativo',
    label: 'Proyectos y pendientes',
    question: 'Resume el estado de nuestros proyectos y los principales pendientes.',
    sourcedClaims: [
      {
        text: 'Proyecto Atlas (Estado: Activo): carga documental, búsqueda semántica y control RBAC completados; pendiente validación de carga masiva de manuales operativos.',
        sourceTitle: 'Proyecto: Atlas [PRJ-001]',
        sourceMeta: 'Módulo: Projects · Estado: Activo · Meta: 15 dic 2026',
        excerpt:
          '“Pendientes abiertos: (1) Subir lote de 10 procedimientos de prueba, (2) Revisar roles de equipo comercial.”',
      },
      {
        text: 'Estandarización de Compras (Estado: En riesgo): requiere aprobación de política de montos límite por Finanzas.',
        sourceTitle: 'Proyecto: Estandarización de Compras [PRJ-004]',
        sourceMeta: 'Módulo: Projects · Estado: En riesgo · Meta: 05 dic 2026',
        excerpt:
          '“Bloqueo actual: pendiente firma de matriz de aprobación por Dirección Financiera.”',
      },
    ],
    inference:
      'El proyecto con mayor riesgo inmediato de calendario es Estandarización de Compras por dependencia de aprobación financiera.',
    missingInfo: [
      'El proyecto “Portal de Proveedores” no tiene fecha objetivo ni responsable asignado en el registro.',
    ],
  },
  {
    id: 'copilot',
    badge: 'Caso 4 · Copiloto operativo + Reportes (En vivo)',
    label: 'Acciones y reportes',
    question:
      'Agrega dos pendientes clave al Proyecto Atlas y genera un reporte ejecutivo para guardar en Memory.',
    summary:
      'Actualicé el Proyecto Atlas añadiendo los dos pendientes solicitados sin alterar sus documentos vinculados, y preparé el reporte ejecutivo en Markdown listo para copiar, descargar o indexar directamente en Memory.',
    executedActions: [
      {
        label: 'Proyecto actualizado · Proyecto Atlas [PRJ-001]',
        detail:
          'Ejecutado bajo RBAC + RLS (+2 pendientes añadidos, documentos vinculados preservados y bitácora registrada).',
      },
      {
        label: 'Protección de borrado · Solo con confirmación explícita',
        detail:
          'Cualquier solicitud de eliminación se detiene en tarjeta roja de confirmación exclusiva para Owner/Admin.',
        requiresConfirmation: true,
      },
    ],
    reportPreview: {
      title: 'Reporte Ejecutivo de Estado Operativo — Noviembre 2026',
      category: 'Dirección · Exportable .md / Guardar en Memory',
      highlights: [
        'Resumen ejecutivo de cartera: 1 proyecto activo (Atlas), 1 proyecto en riesgo (Compras).',
        'Pendientes priorizados con responsables y fechas meta verificadas en Supabase.',
        'Riesgos abiertos y recomendaciones accionables listas para comité semanal.',
      ],
    },
    sourcedClaims: [
      {
        text: 'Catálogo operativo real leído en vivo desde Projects, Decisions, Processes y Memory bajo el rol autenticado.',
        sourceTitle: 'Catálogo multi-tenant + /api/assistant',
        sourceMeta: 'Gemini (gemini-flash-lite-latest) · Rol verificado en servidor',
        excerpt:
          '“Las acciones de escritura se ejecutan vía servicios con RLS; el rol Lector queda bloqueado tanto en API como en cliente.”',
      },
    ],
  },
] as const;

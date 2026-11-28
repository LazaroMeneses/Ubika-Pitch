export interface PitchUseCase {
  id: 'onboarding' | 'decisions' | 'projects';
  badge: string;
  label: string;
  question: string;
  sourcedClaims: Array<{
    text: string;
    sourceTitle: string;
    sourceMeta: string;
    excerpt: string;
  }>;
  inference: string;
  missingInfo: string[];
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
      'Abre con calma y contundencia: "Cada empresa sabe mucho más de lo que recuerda." Presenta UBIKA (aclarando que el nombre es provisional mientras avanza validación de marca) como una Company Memory Platform: no es un chatbot más ni otro disco en la nube, es la memoria operativa conectada de la organización.',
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
    title: 'Las herramientas actuales guardan archivos o generan texto, pero no conservan memoria institucional.',
    duration: '0:50 min',
    audienceFocus: 'Inversionistas',
    speakerNotes:
      'Diferencia claramente a UBIKA de tres categorías que la audiencia ya conoce: almacenamiento (guarda archivos sin relaciones), buscadores de palabras clave (devuelven listas sin contexto) y chatbots genéricos (inventan respuestas cuando no tienen evidencia y carecen de gobierno multi-tenant).',
  },
  {
    number: 4,
    id: 'solution',
    eyebrow: '03 · La solución',
    title: 'Conocimiento conectado. Inteligencia compartida. Sin reemplazar tus herramientas.',
    duration: '1:00 min',
    audienceFocus: 'Todos',
    speakerNotes:
      'Explica la propuesta de valor: UBIKA conecta documentos, procesos, proyectos y decisiones en un espacio unificado donde cada respuesta tiene trazabilidad. Resalta la regla de confianza: UBIKA nunca aparenta saber lo que no puede demostrar.',
  },
  {
    number: 5,
    id: 'use-cases',
    eyebrow: '04 · Casos de uso operativos',
    title: 'Tres preguntas cotidianas que hoy toman horas — resueltas con evidencia verificable.',
    duration: '1:45 min',
    audienceFocus: 'Clientes B2B',
    speakerNotes:
      'Interactúa con las 3 pestañas en pantalla (Incorporación, Decisiones y Estado operativo). Señala explícitamente a la audiencia que es una vista demostrativa del formato de respuesta estructurada de UBIKA: hechos respaldados en verde menta, inferencia marcada en azul eléctrico y vacíos declarados en ámbar.',
  },
  {
    number: 6,
    id: 'product',
    eyebrow: '05 · Producto MVP 0.1',
    title: 'Una plataforma operativa completa, no una ventana de chat aislada.',
    duration: '1:00 min',
    audienceFocus: 'Clientes B2B',
    speakerNotes:
      'Recorre los módulos reales del workspace: Onboarding empresarial que captura contexto, Dashboard basado en datos reales (cero cifras inventadas), Memory con estados reales de procesamiento, UBIKA Assistant con citas, Projects/Decisions/Processes y Settings con RBAC.',
  },
  {
    number: 7,
    id: 'architecture',
    eyebrow: '06 · Arquitectura técnica',
    title: 'Diseñada para escalar como SaaS real y sin dependencia de un único proveedor de IA.',
    duration: '1:10 min',
    audienceFocus: 'Técnico / Enterprise',
    speakerNotes:
      'Destaca tres decisiones de ingeniería de alto nivel: 1) Base de código única Web + Android (React/TS + Capacitor), 2) Multi-tenancy real sobre Supabase (PostgreSQL + pgvector + FTS + Storage privado), 3) Capa MemoryEngineAdapter que desacopla el motor de memoria e integra el grafo Mycelium vía proxy servidor sin vendor lock-in.',
  },
  {
    number: 8,
    id: 'security',
    eyebrow: '07 · Seguridad y gobierno',
    title: 'Aislamiento multi-tenant desde la primera línea de SQL.',
    duration: '1:00 min',
    audienceFocus: 'Técnico / Enterprise',
    speakerNotes:
      'Para CTOs e inversionistas B2B, la seguridad no se agrega al final: 16 tablas con Row Level Security activo, claves foráneas compuestas por organization_id que impiden mezclar datos entre clientes incluso a nivel motor de BD, bucket privado con Signed URLs, bitácora inmutable y 4 roles RBAC.',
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
      'Explica la estructura de monetización prevista (suscripción por organización/asientos + capacidad de memoria indexada y conectores). Sé transparente: las tarifas definitivas se calibran con la cohorte de empresas piloto.',
  },
  {
    number: 11,
    id: 'traction-roadmap',
    eyebrow: '10 · Estado real y Roadmap',
    title: '6 de 10 etapas del MVP 0.1 ya construidas, probadas y desplegadas en producción.',
    duration: '1:00 min',
    audienceFocus: 'Todos',
    speakerNotes:
      'Aquí generas máxima credibilidad: muestras ejecución real verificable hoy en ubika-nine.vercel.app (Auth, Onboarding multi-tenant, 16 tablas RLS, Dashboard real, Settings RBAC con invitaciones y pruebas automatizadas) y exactamente qué sigue en Etapas 7 a 10 (ingesta documental, Assistant híbrido, módulos operativos y APK Android).',
  },
  {
    number: 12,
    id: 'cta',
    eyebrow: '11 · Próximo paso',
    title: 'Construyamos la memoria de tu organización hoy.',
    duration: '0:45 min',
    audienceFocus: 'Todos',
    speakerNotes:
      'Cierra con dos llamados concretos: para empresas, sumarse al programa piloto de operaciones; para inversionistas y aliados, agendar sesión de demo técnica en vivo. Invita a abrir la cuenta directamente desde el botón en pantalla.',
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
        sourceMeta: 'Categoría: RRHH / Operaciones · Estado: Indexed · Sección 2.1',
        excerpt:
          '“48 horas antes del ingreso, Operaciones solicita aprovisionamiento de cuentas a TI y agenda la sesión de inducción general para el Día 1 a las 09:00…”',
      },
      {
        text: 'El responsable actual del procedimiento es la Coordinación de Personas y Operaciones, vinculada al proceso interno PROC-RRHH-04.',
        sourceTitle: 'Proceso interno: Incorporación de Colaboradores',
        sourceMeta: 'Módulo: Processes · Versión 2 · Responsable asignado',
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
        text: 'Proyecto Atlas (Estado: Activo): migración de base multi-tenant y control RBAC completados; pendiente validación de carga masiva de manuales operativos.',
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
      'No existen actas recientes vinculadas al proyecto de automatización contable en los últimos 21 días.',
    ],
  },
] as const;

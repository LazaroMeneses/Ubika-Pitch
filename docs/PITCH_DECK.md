# UBIKA — Pitch Deck Ejecutivo & Guión del Presentador

> **Versión:** MVP 0.1 · Presentación detallada (10–12 minutos)  
> **Audiencia:** Mixta (Clientes Piloto B2B + Inversionistas)  
> **Versión interactiva en vivo:** `https://ubika-nine.vercel.app/pitch` *(soporta Modo Presentación con teclado `←`/`→`, Modo Lectura continua, Guión con tecla `N` e impresión a PDF)*  
> **Nota legal:** **UBIKA** es un nombre provisional sujeto a validación legal y de marca.

---

## Elevator Pitch (30 segundos)

> **“Cada empresa sabe mucho más de lo que recuerda.”**  
> Hoy las decisiones viven en reuniones, los procesos en carpetas dispersas y el contexto en la cabeza de pocas personas. **UBIKA** es una **Company Memory Platform** que conecta el conocimiento operativo de una empresa —documentos, procesos, proyectos y decisiones— en un espacio multi-tenant seguro donde los equipos consultan con evidencia verificable, sin reemplazar sus herramientas actuales ni depender de un único proveedor de IA.

---

## Estructura de 12 Slides + Guión Minuto a Minuto

### Slide 1 — Portada (`0:45 min`)
- **Título:** *Tu empresa tiene memoria.* / *Your company has a memory.*
- **Subtítulo:** *Conocimiento conectado. Inteligencia compartida.*
- **Qué decir:** Presentar la categoría (**Company Memory Platform**) y la idea central: *una empresa no debería olvidar lo que aprende*. Aclarar desde el inicio que no es un chatbot genérico sino infraestructura de memoria operativa.

### Slide 2 — El Problema (`1:00 min`)
- **Título:** *La amnesia operativa cuesta tiempo, decisiones repetidas y dependencia crítica.*
- **4 dolores concretos:**
  1. Conocimiento repartido entre Drive, Notion, Slack, correos y actas locales.
  2. Decisiones tomadas en reuniones cuyo motivo y responsable se pierden semanas después.
  3. Onboarding lento para nuevos integrantes por falta de procedimientos localizables.
  4. Alta dependencia de personas clave cuando cambia un líder o escala un área.
- **Qué decir:** Preguntar a la sala cuántas veces en el último mes perdieron 30 minutos buscando un documento o preguntando *“¿qué acordamos la última vez sobre este proyecto?”*.

### Slide 3 — Por qué las herramientas actuales no lo resuelven (`0:50 min`)
- **Comparativa sobria:**
  - *Carpetas y almacenamiento en la nube:* guardan archivos, pero no relaciones entre procesos, decisiones y proyectos.
  - *Buscadores tradicionales:* encuentran palabras sueltas, no respuestas con contexto operativo.
  - *Chatbots de IA genéricos:* no respetan aislamiento multi-tenant ni permisos internos, mezclan información y responden con seguridad incluso cuando les falta evidencia.

### Slide 4 — La Solución: UBIKA (`1:00 min`)
- **Propuesta de valor:** Conectar el conocimiento que la empresa ya genera en un espacio organizado, seguro y consultable.
- **Los 5 pilares:** Conexión · Memoria · Descubrimiento · Confianza · Acción.
- **Principio de confianza:** UBIKA nunca aparenta saber algo que no puede demostrar.

### Slide 5 — Los 3 Casos de Uso Operativos (`1:45 min` · Interactivo en `/pitch`)
- Mostrar las 3 pestañas interactivas *(claramente identificadas como escenario demostrativo del formato de respuesta)*:
  1. **Recuperación de procesos:** *“¿Dónde está documentado el proceso para incorporar un nuevo empleado?”*
  2. **Recuperación de decisiones:** *“¿Qué acordamos en la última reunión sobre el proyecto?”*
  3. **Estado operativo:** *“Resume el estado de nuestros proyectos y los principales pendientes.”*
- **Punto clave para enfatizar:** Cada respuesta separa visualmente:
  - **Evidencia respaldada por fuentes** (con fragmento citado y referencia al documento),
  - **Inferencia explicitada**,
  - **Información no encontrada** (evitando alucinaciones).

### Slide 6 — Producto y Experiencia del Workspace (`1:00 min`)
- Módulos diseñados para operaciones reales:
  - **Onboarding empresarial** (captura tamaño, área, retos, fuentes y objetivos).
  - **Dashboard operativo real** (indicadores calculados en vivo desde Supabase, cero cifras simuladas).
  - **Memory** (ciclo de vida documental `Uploaded → Processing → Indexed / Failed`).
  - **UBIKA Assistant** (hilos persistidos, citas verificables y permisos respetados).
  - **Projects · Decisions · Processes** (entidades operativas conectadas N:M a documentos).
  - **Settings & RBAC** (gestión de miembros, códigos de invitación y 4 roles).

### Slide 7 — Arquitectura Técnica Escalable (`1:10 min`)
- **Cliente único Web + Android:** React 19 + TypeScript + Vite + Tailwind CSS + Capacitor Android (un solo código base).
- **Backend multi-tenant:** Supabase (PostgreSQL + `pgvector` + FTS español + Auth + Storage privado + Edge Functions).
- **Independencia del motor de IA:** Capa `MemoryEngineAdapter` que mantiene la memoria documental multi-tenant en Supabase y conecta el grafo de **Mycelium (`services/memory-api`)** mediante Edge Function proxy de solo lectura — cero *vendor lock-in*.

### Slide 8 — Seguridad Multi-Tenant y Gobierno (`1:00 min`)
- **Row Level Security (RLS)** habilitado en las **16 tablas** desde el día 1.
- **Claves foráneas compuestas `(organization_id, id)`** que impiden a nivel motor SQL vincular entidades entre organizaciones distintas.
- **Storage privado** (`organization-documents`) servido únicamente con Signed URLs.
- **RBAC completo** (`Owner`, `Admin`, `Miembro`, `Lector`) + protección SQL contra eliminación del último `Owner` + bitácora inmutable `activity_logs`.
- **Cero secretos en cliente** (verificado mediante pruebas automatizadas en cada build).

### Slide 9 — Mercado Objetivo y Go-To-Market (`0:55 min`)
- **ICP inicial:** Empresas medianas y startups B2B (11–250 personas) con conocimiento fragmentado entre Dirección, Operaciones, Tecnología y Comercial.
- **Geografía:** Inicio enfocado en Venezuela y Latinoamérica (comunicación bilingüe ES/EN), con arquitectura SaaS preparada para escala global.
- **Estrategia de entrada:** Pilotos guiados en operaciones internas sin exigir migración traumática de herramientas existentes.

### Slide 10 — Modelo de Negocio SaaS (`0:45 min`)
- **Estructura prevista (a calibrar con la cohorte piloto):**
  - *Starter Operativo:* equipos pequeños centralizando manuales, decisiones y proyectos.
  - *Growth Multi-área:* múltiples departamentos, mayor volumen documental indexado, permisos avanzados y conectores.
  - *Enterprise:* aislamiento reforzado, políticas de retención, integraciones a medida y soporte dedicado.

### Slide 11 — Estado Real Verificable y Roadmap (`1:00 min`)
- **Ya construido y desplegado en producción (Etapas 1–6):**
  - Identidad visual oficial, arquitectura documentada y base React/TS/Vite en Vercel.
  - Esquema Supabase completo (16 tablas, `pgvector`, FTS, RLS y Storage privado).
  - Autenticación persistente, Onboarding de 3 pasos, selector multi-organización.
  - Dashboard conectado 100% a datos reales y Settings RBAC con invitaciones.
  - Suite automatizada de pruebas (`Vitest`) + `typecheck` + `eslint` en verde.
- **Hoja de ruta inmediata (Etapas 7–10):**
  - **Etapa 7:** Carga real a Storage, extracción verificada (PDF/DOCX/TXT/MD) y chunking trazable.
  - **Etapa 8:** UBIKA Assistant híbrido (`pgvector` + FTS) + proxy Mycelium + Modo Demo etiquetado.
  - **Etapa 9:** Módulos operativos completos de Projects, Decisions y Processes.
  - **Etapa 10:** Empaquetado nativo Android con Capacitor y APK de prueba.

### Slide 12 — Llamado a la Acción (`0:45 min`)
- **Para empresas piloto:** 4 semanas de validación operativa con documentos y decisiones reales en un entorno aislado.
- **Para inversionistas y aliados:** Demo técnica en vivo y conversación sobre hoja de ruta y cohorte inicial.
- **Acceso directo en vivo:** `https://ubika-nine.vercel.app/auth/register`.

---

## Guión de Demo en Vivo (3 minutos opcionales tras el Slide 11)

1. Abrir `https://ubika-nine.vercel.app/auth/login` e ingresar con la cuenta del espacio piloto.
2. Mostrar el **Dashboard en vivo**: explicar que cada número (`0` o real) y cada evento de `Actividad reciente` sale en tiempo real de PostgreSQL bajo RLS.
3. Abrir **Settings → Usuarios y roles**: mostrar la tabla real de miembros, la generación de un **código de invitación** y la **Matriz RBAC**.
4. Mostrar el **selector multi-organización** en la barra lateral y explicar cómo cada empresa mantiene memoria y almacenamiento completamente aislados.

---

## Preguntas Frecuentes Anticipadas (Q&A)

1. **¿En qué se diferencia UBIKA de subir PDFs a ChatGPT o Claude?**  
   UBIKA organiza memoria persistente multi-tenant por organización (proyectos, decisiones, procesos y documentos con permisos RBAC/RLS), conserva trazabilidad auditable hacia fragmentos originales, distingue hechos de inferencias/vacíos y no ata la empresa a un único modelo de IA.
2. **¿Cómo evitan fugas de datos entre empresas clientes?**  
   Todas las entidades llevan `organization_id`, todas las tablas exigen Row Level Security en PostgreSQL, las relaciones usan claves foráneas compuestas por organización y los archivos viven en un bucket privado accesible solo con Signed URLs verificadas.
3. **¿Qué pasa si la empresa ya usa Google Drive, Notion o Slack?**  
   UBIKA no reemplaza esas herramientas; se diseñó como capa de memoria conectada que consolida el conocimiento clave y sus relaciones sin forzar una migración destructiva.
4. **¿Qué tan avanzado está el producto hoy?**  
   Seis de diez etapas del MVP 0.1 ya están implementadas, probadas automáticamente y desplegadas en Vercel sobre Supabase real. Las cuatro etapas restantes completan la ingesta documental, el asistente híbrido, los módulos operativos y la app Android.

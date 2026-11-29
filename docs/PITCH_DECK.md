# UBIKA — Pitch Deck Ejecutivo & Guión del Presentador

> **Versión:** MVP 0.1 Completo (Etapas 1–10 + IA Gemini + Copiloto Operativo + APK Android) · Presentación detallada (10–12 minutos)  
> **Audiencia:** Mixta (Clientes Piloto B2B + Inversionistas)  
> **MVP en producción:** `https://ubika-nine.vercel.app`  
> **Pitch interactivo:** Soporta Modo Slides (`←`/`→`), Modo Lectura continua, Guión con tecla `N` e impresión a PDF.  
> **Nota legal:** **UBIKA** es un nombre provisional sujeto a validación legal y de marca.

---

## Elevator Pitch (30 segundos)

> **“Cada empresa sabe mucho más de lo que recuerda.”**  
> Hoy las decisiones viven en reuniones, los procesos en carpetas dispersas y el contexto en la cabeza de pocas personas. **UBIKA** es una **Company Memory Platform** que conecta documentos, procesos, proyectos y decisiones en un espacio multi-tenant con búsqueda semántica (`pgvector`) y un **Copiloto Operativo** que no solo responde con evidencia trazable, sino que genera reportes ejecutivos y actualiza la operación bajo permisos RBAC y RLS — sin reemplazar tus herramientas ni depender de un único proveedor de IA.

---

## Estructura de 12 Slides + Guión Minuto a Minuto

### Slide 1 — Portada (`0:45 min`)
- **Título:** *Tu empresa tiene memoria.* / *Your company has a memory.*
- **Subtítulo:** *Conocimiento conectado. Inteligencia compartida.*
- **Qué decir:** Presentar la categoría (**Company Memory Platform**) y la idea central: *una empresa no debería olvidar lo que aprende*. Destacar que ya existe un MVP en vivo con búsqueda semántica `pgvector`, IA Gemini y copiloto operativo multi-tenant.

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
  - *Buscadores y wikis tradicionales:* dependen de palabras exactas y se desactualizan rápido.
  - *Chatbots de IA genéricos:* mezclan contexto, ignoran permisos RBAC/RLS, inventan respuestas sin respaldo y no ejecutan cambios auditables sobre la operación real.

### Slide 4 — La Solución: UBIKA (`1:00 min`)
- **Propuesta de valor:** Conectar el conocimiento que la empresa ya genera en un espacio organizado, seguro, consultable y accionable.
- **Los 5 pilares:** Conexión · Memoria · Descubrimiento · Confianza · **Acción (reportes y gestión operativa gobernada)**.
- **Principio de confianza:** UBIKA nunca inventa evidencia y nunca borra registros sin confirmación explícita.

### Slide 5 — Casos de Uso Operativos (`1:45 min` · 5 pestañas interactivas)
- Mostrar las 5 pestañas interactivas:
  1. **Recuperación de procesos:** *“¿Dónde está documentado el proceso para incorporar un nuevo empleado?”*
  2. **Recuperación de decisiones:** *“¿Qué acordamos en la última reunión sobre el proyecto?”*
  3. **Estado operativo:** *“Resume el estado de nuestros proyectos y los principales pendientes.”*
  4. **Copiloto Operativo y Reportes (En vivo):** *“Agrega dos pendientes clave al Proyecto Atlas y genera un reporte ejecutivo para guardar en Memory.”*
  5. **Reuniones en Vivo WebRTC + Grafo Vivo:** Videollamada en la plataforma con transcripción en tiempo real por hablante y síntesis automática al colgar hacia Memory, Decisiones, Proyectos y el Grafo Vivo.
- **Punto clave para enfatizar:** Respuestas con fuentes verificables, captura automática mientras el equipo trabaja y acción real bajo RBAC/RLS.

### Slide 6 — Producto MVP 0.1 en Vivo (`1:00 min`)
- **Los 8 módulos operativos ya funcionando en producción:**
  - **Onboarding por Código Único & Organizaciones** (alta en 3 pasos y unión instantánea con un solo código preconfigurado por el Owner).
  - **Dashboard Ejecutivo + Campana Proactiva de Salud (`0–100%`)** (KPIs reales, semilla empresarial en 1 clic y detección proactiva de proyectos en riesgo y decisiones obsoletas).
  - **Memory & Grafo Vivo** (subida privada con SHA-256, extractores PDF/DOCX/TXT/MD, embeddings `pgvector` 1536d y mapa interactivo SVG de entidades conectadas).
  - **Reuniones en Vivo (`WebRTC + IA`)** (salas de videollamada y voz con subtítulos por participante y cierre automático de actas con Gemini).
  - **UBIKA Assistant — Copiloto IA + Voz + `Ctrl+K`** (Google Gemini + búsqueda híbrida `pgvector`/FTS, dictado por micrófono, reportes ejecutivos y acciones operativas).
  - **Projects · Decisions · Processes & Settings RBAC** (`SideDrawer` unificado, vínculos N:M documentales y gobierno exclusivo del Owner sobre roles y departamentos).

### Slide 7 — Arquitectura Técnica Escalable (`1:10 min`)
- **Capa 1 — Cliente único Web Mobile-First + Android:** React 19 + TypeScript + Vite 6 + Tailwind v4 + experiencia móvil nativa (barra inferior de 5 pestañas) lista para Capacitor Android.
- **Capa 2 — Backend multi-tenant:** Supabase (16 tablas con RLS, 8 migraciones SQL, `pgvector` 1536 dims + FTS español, Auth y Storage privado).
- **Capa 3 — IA Serverless & Motor Intercambiable:** Rutas privadas `/api/*` en Vercel con Google Gemini (`gemini-flash-lite-latest` + `gemini-embedding-001`), verificación JWT + rol real en servidor y adaptadores `AIProviderAdapter` + `MemoryEngineAdapter` (proxy Mycelium) — cero *vendor lock-in*.

### Slide 8 — Seguridad Multi-Tenant y Gobierno (`1:00 min`)
- **RLS activo en 16/16 tablas** + **claves foráneas compuestas `(organization_id, id)`** que impiden cruces inter-tenant a nivel SQL.
- **Autoridad de IA gobernada en servidor:** `/api/assistant` lee el rol real desde `organization_members` bajo el JWT del usuario. El rol `Lector` no puede escribir ni desde la API ni desde el cliente; `Owner`/`Admin` confirman manualmente cualquier borrado en UI.
- **Storage privado** (`organization-documents`) servido únicamente con Signed URLs + **bitácora inmutable** `activity_logs` + **cero secretos en cliente** validado en pruebas automatizadas.

### Slide 9 — Mercado Objetivo y Go-To-Market (`0:55 min`)
- **ICP inicial:** Startups en crecimiento y empresas medianas B2B (11–250 personas) con conocimiento fragmentado entre Dirección, Operaciones, Tecnología y Comercial.
- **Geografía:** Entrada enfocada en Venezuela y Latinoamérica (ES/EN), con arquitectura SaaS preparada para escala global.
- **Estrategia de entrada:** Pilotos guiados en operaciones internas sin exigir migración traumática de herramientas existentes (*Land & Expand*).

### Slide 10 — Modelo de Negocio SaaS (`0:45 min`)
- **Estructura prevista (calibrable con la cohorte piloto):**
  - *Starter Operativo:* equipos pequeños centralizando manuales, decisiones, proyectos y copiloto.
  - *Growth Multi-área:* múltiples departamentos, mayor volumen vectorial, conectores externos y auditoría avanzada.
  - *Enterprise:* aislamiento dedicado, elección de proveedor LLM/grafo, políticas de retención, SSO y SLA.

### Slide 11 — Estado Real Verificable y Roadmap (`1:00 min`)
- **MVP 0.1 completado al 100 % (10 de 10 etapas — Web en vivo + APK Android):**
  - Workspace completo en `ubika-nine.vercel.app` con 10/10 servicios desacoplados.
  - 16 tablas Supabase con RLS (8 migraciones), ingesta verificada PDF/DOCX/TXT/MD y vectores `pgvector` (1536d).
  - Google Gemini en vivo vía `/api/*`, Copiloto Operativo con reportes y acciones RBAC, diseño responsive móvil y eliminación segura de cuenta.
  - **App Android nativa con Capacitor 7 (`app.ubika.memory`)**: íconos y splash UBIKA, ciclo de vida nativo y APK debug real compilado con JDK 21.
  - **58 pruebas automatizadas (`Vitest`, 14 suites)** + `typecheck` + `eslint` (0 errores) en verde.
- **Hoja de ruta Post-MVP:**
  - **Fase 1.1 (Pilotos):** Cohorte piloto B2B en Web + Android y distribución interna en Google Play.
  - **Fase 1.2 (Conectores):** Conectores automáticos externos (Google Drive, Notion, Slack) y despliegue productivo del proxy Mycelium.
  - **Fase 1.3 (Enterprise):** Calibración comercial SaaS, SSO corporativo, políticas de retención documental y auditoría ampliada.

### Slide 12 — Llamado a la Acción (`0:45 min`)
- **Para empresas piloto:** Registro directo en menos de un minuto para probar documentos, proyectos y copiloto operativo en un entorno aislado.
- **Para inversionistas y aliados:** Demo técnica en vivo y conversación sobre cohorte inicial y Fase 1.1.
- **Acceso directo en vivo:** `https://ubika-nine.vercel.app/auth/register`.

---

## Guión de Demo en Vivo (3 minutos opcionales tras el Slide 11)

1. Abrir `https://ubika-nine.vercel.app/auth/login` e ingresar al workspace piloto.
2. Mostrar **Dashboard** y **Memory**: subir o inspeccionar un PDF/DOCX ya indexado en fragmentos trazables (`document_chunks`) con apertura vía Signed URL.
3. Abrir **UBIKA Assistant** y ejecutar dos prompts en vivo:
   - *“Agrega 2 pendientes clave a nuestro proyecto activo actual”* → mostrar la tarjeta de acción ejecutada + enlace directo `Ver en Projects`.
   - *“Genera un reporte ejecutivo del estado actual de proyectos y procesos”* → mostrar el reporte Markdown y los botones **Copiar**, **`.md`** y **Guardar en Memory**.
4. Mostrar **Settings → Usuarios y roles** (matriz RBAC y códigos de invitación) y el selector **multi-organización**.

---

## Preguntas Frecuentes Anticipadas (Q&A)

1. **¿En qué se diferencia UBIKA de subir PDFs a ChatGPT o Claude?**  
   UBIKA mantiene memoria institucional persistente multi-tenant (documentos con `pgvector`, proyectos, decisiones y procesos vinculados N:M), aplica permisos RBAC/RLS incluso dentro del servidor de IA, permite ejecutar cambios reales y guardar reportes de vuelta en Memory, y no ata la empresa a un único modelo.
2. **¿Cómo evitan que la IA borre o modifique algo indebido?**  
   El endpoint `/api/assistant` verifica el JWT de Supabase y lee el rol real desde PostgreSQL (`organization_members`). El rol `Lector` no puede escribir; cualquier actualización respeta RLS y queda en `activity_logs`; y toda eliminación se bloquea hasta confirmación manual explícita de un `Owner` o `Admin`.
3. **¿Cómo evitan fugas de datos entre empresas clientes?**  
   Todas las entidades llevan `organization_id`, las 16 tablas exigen Row Level Security, las relaciones usan claves compuestas `(organization_id, id)` y los archivos residen en un bucket privado accesible solo con Signed URLs verificadas.
4. **¿Qué tan avanzado está el producto hoy?**  
   **Las 10 de 10 etapas del MVP 0.1** ya están completadas, cubiertas por **58 pruebas automatizadas (14 suites)**, desplegadas en producción en Vercel sobre Supabase real con Google Gemini y `pgvector` activos, y empaquetadas como APK real de Android con Capacitor 7.

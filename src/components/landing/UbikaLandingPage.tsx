import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpenCheck,
  Captions,
  CheckCircle2,
  Command,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  GitCommitHorizontal,
  KeyRound,
  Library,
  Lock,
  Menu,
  MessageSquareText,
  Mic,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Video,
  X,
  XCircle,
} from 'lucide-react';
import { UBIKA_BRAND_ASSETS } from '@/components/brand/assets';
import { UbikaMark } from '@/components/brand/UbikaMark';
import {
  ArchitectureVisual,
  SecurityVisual,
} from '@/components/pitch/ArchitectureAndSecurityVisuals';
import { UseCaseShowcase } from '@/components/pitch/UseCaseShowcase';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

const APP_URL = 'https://ubika-nine.vercel.app';

const NAV_LINKS = [
  { href: '#por-que', label: 'Por qué UBIKA' },
  { href: '#producto', label: 'Módulos' },
  { href: '#reuniones', label: 'Reuniones IA' },
  { href: '#casos', label: 'Casos en vivo' },
  { href: '#seguridad', label: 'Seguridad & RBAC' },
  { href: '#movil', label: 'Web & Android' },
  { href: '#planes', label: 'Planes' },
] as const;

export function UbikaLandingPage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cloud text-navy selection:bg-electric/15 selection:text-navy">
      {/* =====================================================================
          1. STICKY GLASS HEADER WITH OFFICIAL UBIKA LOGO
      ====================================================================== */}
      <header className="safe-pt sticky top-0 z-50 border-b border-border-subtle/80 bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#" aria-label="Inicio de UBIKA" className="flex items-center gap-2.5">
            <UbikaMark variant="primary-horizontal" sizeClassName="h-7 sm:h-8" />
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-ink-secondary transition-colors hover:text-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 sm:flex">
            <a
              href={`${APP_URL}/auth/login`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-xl border border-border-subtle bg-cloud px-3.5 text-xs font-semibold text-navy transition-colors hover:border-border-strong hover:bg-surface"
            >
              Iniciar sesión
            </a>
            <a
              href={`${APP_URL}/auth/register`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-electric px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-electric-dark"
            >
              <span>Crear cuenta gratis</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-cloud text-navy lg:hidden cursor-pointer"
          >
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-border-subtle bg-surface px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-ink-secondary hover:bg-cloud hover:text-navy"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border-subtle pt-4 sm:hidden">
              <a
                href={`${APP_URL}/auth/login`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-border-subtle bg-cloud text-xs font-semibold text-navy"
              >
                Iniciar sesión
              </a>
              <a
                href={`${APP_URL}/auth/register`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-electric text-xs font-semibold text-white"
              >
                Crear cuenta
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. MONUMENTAL DARK NAVY HERO + INTERACTIVE LIVE WORKSPACE
      ====================================================================== */}
      <section className="relative overflow-hidden bg-[#0B1220] pb-16 pt-12 text-cloud sm:pb-24 sm:pt-20">
        {/* Ambient Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[980px] -translate-x-1/2 rounded-full bg-radial from-electric/25 via-mint/10 to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-md">
              <img
                src={UBIKA_BRAND_ASSETS.svg.appIcon}
                alt="UBIKA Icon"
                className="h-5 w-5 rounded-md"
              />
              <span className="font-mono text-[11px] font-semibold tracking-wide text-mint">
                COMPANY MEMORY PLATFORM · CON GOOGLE GEMINI + PGVECTOR
              </span>
            </div>

            <h1 className="mt-6 font-sans text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl">
              Tu empresa tiene{' '}
              <span className="bg-gradient-to-r from-electric via-sky-400 to-mint bg-clip-text text-transparent">
                memoria viva.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Cada empresa sabe mucho más de lo que recuerda.{' '}
              <strong className="font-semibold text-white">ubika</strong> conecta tus documentos,
              videollamadas de equipo, decisiones, proyectos y procesos en una sola plataforma
              segura, trazable y accionable.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`${APP_URL}/auth/register`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-electric px-6 text-sm font-bold text-white shadow-[0_14px_34px_-8px_rgba(59,130,246,0.55)] transition-all hover:bg-electric-dark sm:w-auto"
              >
                <span>Empezar gratis en UBIKA</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="#producto"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                Explorar los 8 módulos
              </a>
            </div>

            {/* Technical Trust Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-mint" />
                Búsqueda vectorial pgvector (1536d)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-mint" />
                Salas WebRTC con actas automáticas
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-mint" />
                Multi-tenant RLS + App Android
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. PROBLEM VS UBIKA CATEGORY (#por-que)
      ====================================================================== */}
      <section id="por-que" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-electric-dark">
            El fin de la amnesia operativa
          </span>
          <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Guardar archivos o chatear con IA suelta no construye memoria institucional
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Cuando un líder rota, entra alguien nuevo o termina una reunión clave, las herramientas
            aisladas dejan vacíos críticos de contexto.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            {
              tag: 'Drive · Carpetas tradicionales',
              title: 'Archivos estáticos desconectados',
              desc: 'Almacenan PDFs y hojas sueltas, pero nadie sabe qué decisión sigue vigente ni a qué proyecto impacta cada archivo.',
            },
            {
              tag: 'Wikis · Buscadores manuales',
              title: 'Se desactualizan en semanas',
              desc: 'Exigen redactar todo a mano después del trabajo diario y dependen de recordar palabras exactas para encontrar algo.',
            },
            {
              tag: 'Chatbots genéricos de IA',
              title: 'Sin permisos ni trazabilidad',
              desc: 'Ignoran roles empresariales, mezclan información sensible, inventan respuestas y no ejecutan acciones sobre tu operación.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-ink-muted">{item.tag}</span>
                <XCircle className="h-4 w-4 text-neutral-gray" />
              </div>
              <h3 className="mt-3 font-sans text-base font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Official Branded UBIKA Category Card */}
        <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-2xl border border-navy bg-navy p-6 text-cloud shadow-[var(--shadow-elevated)] sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <img
              src={UBIKA_BRAND_ASSETS.svg.appIcon}
              alt="UBIKA"
              className="h-12 w-12 shrink-0 rounded-2xl shadow-md"
            />
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-mint">
                La respuesta · UBIKA Company Memory Platform
              </span>
              <h3 className="font-sans text-lg font-bold text-white sm:text-xl">
                Conocimiento conectado. Inteligencia compartida. Acción gobernada.
              </h3>
              <p className="max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                Une documentos indexados con vectores, reuniones en vivo que se resumen solas,
                proyectos, decisiones y procesos interconectados bajo seguridad multi-tenant RLS.
              </p>
            </div>
          </div>
          <a
            href={`${APP_URL}/auth/register`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-mint px-4 text-xs font-bold text-navy transition-opacity hover:opacity-90"
          >
            Probar plataforma
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* =====================================================================
          4. BENTO GRID: LOS 8 MÓDULOS DE UBIKA (#producto)
      ====================================================================== */}
      <section id="producto" className="border-y border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-electric-dark">
                Ecosistema completo en producción
              </span>
              <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
                8 módulos diseñados para recordar, conectar y ejecutar
              </h2>
            </div>
            <Badge variant="verified">100% Operativo en Web & Android</Badge>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {/* Large Card 1: Memory + Grafo Vivo */}
            <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-cloud p-6 lg:col-span-7">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-cloud">
                    <Network className="h-5 w-5 text-mint" />
                  </span>
                  <span className="rounded-full border border-electric/25 bg-electric/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-electric-dark">
                    Memory + Grafo Vivo SVG
                  </span>
                </div>
                <h3 className="font-sans text-xl font-bold text-navy">
                  Memoria Documental Vectorial y Grafo Relacional
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Sube archivos <strong>PDF, DOCX, TXT y Markdown</strong> con verificación SHA-256
                  y embeddings semánticos de 1536 dimensiones. Cambia en un clic a la pestaña{' '}
                  <strong>Grafo Vivo</strong> para explorar visualmente qué decisiones, procesos y
                  proyectos dependen de cada documento.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {['PDF / DOCX / TXT / MD', 'pgvector 1536d', 'Signed URLs', 'Constelación Interactiva'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-navy"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>

            {/* Card 2: Copiloto Gemini + Voz + Ctrl+K */}
            <div className="flex flex-col justify-between rounded-2xl border border-navy bg-navy p-6 text-cloud lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-electric">
                    <MessageSquareText className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-mint">
                    <Command className="h-3 w-3" /> Ctrl + K · Voz en vivo
                  </span>
                </div>
                <h3 className="font-sans text-xl font-bold text-white">
                  UBIKA Assistant · Copiloto Operativo
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Habla con el micrófono o escribe desde cualquier pantalla con{' '}
                  <code className="text-white">Ctrl+K</code>. Responde con citas verificables,
                  exporta reportes ejecutivos a Memory y crea o actualiza proyectos, decisiones y
                  procesos respetando permisos RBAC.
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-mint">
                <Sparkles className="h-4 w-4" />
                Confirmación humana obligatoria antes de cualquier eliminación
              </div>
            </div>

            {/* Card 3: Campana Proactiva de Salud */}
            <div className="rounded-2xl border border-border-subtle bg-cloud p-6 lg:col-span-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                <Bell className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-sans text-lg font-bold text-navy">
                Campana Proactiva de Salud (0–100%)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Monitorea en segundo plano proyectos en riesgo sin respaldo documental, decisiones
                obsoletas y procesos incompletos, con resolución en 1 clic junto a la IA.
              </p>
            </div>

            {/* Card 4: Projects, Decisions & Processes */}
            <div className="rounded-2xl border border-border-subtle bg-cloud p-6 lg:col-span-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric/12 text-electric-dark">
                  <FolderKanban className="h-5 w-5" />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint/15 text-mint-dark">
                  <GitCommitHorizontal className="h-5 w-5" />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-700">
                  <BookOpenCheck className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-4 font-sans text-lg font-bold text-navy">
                Projects · Decisions · Processes
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Gestión operativa completa con paneles laterales unificados (SideDrawer), fechas
                meta, pasos verificables y relación directa N:M con tus documentos oficiales.
              </p>
            </div>

            {/* Card 5: Semilla 1 Clic & Invitaciones Owner-Only */}
            <div className="rounded-2xl border border-border-subtle bg-cloud p-6 lg:col-span-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-mint">
                <KeyRound className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-sans text-lg font-bold text-navy">
                Código Único de Invitación & Semilla 1-Clic
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                El Owner preconfigura área, cargo y rol; el colaborador ingresa pegando únicamente
                su código. Incluye carga de caso empresarial demostrativo en 1 clic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. REUNIONES EN VIVO WEBRTC + SÍNTESIS IA (#reuniones)
      ====================================================================== */}
      <section id="reuniones" className="bg-[#0B1220] py-16 text-cloud sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-xs font-semibold text-mint">
                <Video className="h-3.5 w-3.5" />
                Salas Nativas WebRTC + Supabase Realtime
              </span>
              <h2 className="font-sans text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                Reúnete dentro de UBIKA. Al colgar, la memoria se escribe sola.
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Sin enlaces rotos ni bots intrusivos de terceros. Abre una sala en vivo y todos los
                miembros de tu organización verán el indicador activo para unirse en un clic desde
                su navegador o la app Android.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    icon: Video,
                    title: '1. Videollamada, voz y pantalla compartida',
                    desc: 'Conexión P2P ágil entre miembros de la empresa con enlace público compartible.',
                  },
                  {
                    icon: Captions,
                    title: '2. Subtítulos IA atribuidos por participante + apuntes',
                    desc: 'Cada intervención queda registrada en tiempo real con el nombre de quien habla.',
                  },
                  {
                    icon: Sparkles,
                    title: '3. Síntesis ejecutiva automática con Google Gemini',
                    desc: 'Genera el resumen, indexa el acta en vectores y vincula decisiones, proyectos y procesos al Grafo Vivo.',
                  },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric/20 text-electric">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="font-sans text-sm font-bold text-white">{step.title}</h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual Post-Call Pipeline Card */}
            <div className="rounded-2xl border border-white/15 bg-[#121C2E] p-6 shadow-2xl lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={UBIKA_BRAND_ASSETS.svg.appIconDark}
                    alt="UBIKA"
                    className="h-8 w-8 rounded-lg border border-white/10"
                  />
                  <div>
                    <p className="font-sans text-sm font-bold text-white">
                      Cierre Inteligente · Comité Estratégico Semanal
                    </p>
                    <p className="font-mono text-[11px] text-mint">
                      Gemini JSON Schema · Listo para indexar en Memory
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-electric/20 px-3 py-1 font-mono text-[11px] font-semibold text-blue-300">
                  Automático al colgar
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-white/10 bg-[#0B1220] p-4">
                  <p className="font-mono text-[10px] uppercase text-slate-400">
                    Resumen ejecutivo generado
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                    “El comité aprobó estandarizar la suscripción anual corporativa con SLA 99.9%,
                    elevó a prioridad crítica la migración de pasarela multi-moneda y activó el
                    protocolo de respuesta a incidentes en menos de 15 minutos.”
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-mint/30 bg-mint/10 p-3.5">
                    <FileText className="h-4 w-4 text-mint" />
                    <p className="mt-2 text-xs font-bold text-white">Acta Oficial (.md)</p>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Indexada en pgvector (1536d)
                    </p>
                  </div>
                  <div className="rounded-xl border border-electric/30 bg-electric/10 p-3.5">
                    <GitCommitHorizontal className="h-4 w-4 text-electric" />
                    <p className="mt-2 text-xs font-bold text-white">+2 Decisiones</p>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Aprobadas con contexto y fecha
                    </p>
                  </div>
                  <div className="rounded-xl border border-purple-400/30 bg-purple-500/10 p-3.5">
                    <FolderKanban className="h-4 w-4 text-purple-300" />
                    <p className="mt-2 text-xs font-bold text-white">+1 Proyecto & SOP</p>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Conectados en el Grafo Vivo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. INTERACTIVE USE CASES (#casos)
      ====================================================================== */}
      <section id="casos" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-electric-dark">
            Transparencia y evidencia real
          </span>
          <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Explora cómo responde y ejecuta UBIKA en 5 escenarios reales
          </h2>
          <p className="mt-2 text-sm text-ink-secondary sm:text-base">
            Cada respuesta separa hechos respaldados por fuentes reales, inferencias explícitas e
            información faltante — nunca inventa datos.
          </p>
        </div>

        <UseCaseShowcase />
      </section>

      {/* =====================================================================
          7. ARQUITECTURA, SEGURIDAD & GOBIERNO DEL OWNER (#seguridad)
      ====================================================================== */}
      <section id="seguridad" className="border-y border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-mint-dark">
              Seguridad Enterprise & Cero Lock-In
            </span>
            <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Aislamiento multiempresa RLS y autoridad total para el propietario
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              Solo el <strong>Owner</strong> define roles, departamentos y cargos de su equipo. Las
              16 tablas de PostgreSQL operan bajo Row-Level Security y el rol se verifica en
              servidor antes de cada acción de IA.
            </p>
          </div>

          <ArchitectureVisual />
          <SecurityVisual />
        </div>
      </section>

      {/* =====================================================================
          8. WEB + APP NATIVA ANDROID & SISTEMA DE MARCA (#movil)
      ====================================================================== */}
      <section id="movil" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/25 bg-electric/10 px-3 py-1 font-mono text-xs font-semibold text-electric-dark">
              <Smartphone className="h-3.5 w-3.5" />
              Web Responsive + App Nativa Android (Capacitor 7)
            </span>
            <h2 className="font-sans text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              La memoria de tu empresa en escritorio y en el bolsillo de tu equipo
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              Empaquetada nativamente para Android (<code className="text-navy">app.ubika.memory</code>)
              con barra inferior ergonómica de 5 pestañas, adaptación fluida al teclado móvil,
              dictado por voz y acceso nativo a cámara y micrófono para salas en vivo.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Mic,
                  title: 'Voz y videollamadas móviles',
                  desc: 'Únete a salas WebRTC o consulta al Copiloto hablando desde tu teléfono.',
                },
                {
                  icon: Lock,
                  title: 'Sesión sincronizada y segura',
                  desc: 'Mismo workspace multi-tenant en tiempo real entre navegador y APK.',
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)]"
                  >
                    <Icon className="h-4 w-4 text-electric" />
                    <h3 className="mt-2 font-sans text-sm font-bold text-navy">{feat.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{feat.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Official UBIKA Brand Marks Strip */}
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border-subtle bg-surface p-4">
              <img
                src={UBIKA_BRAND_ASSETS.svg.appIconDark}
                alt="Icono oficial UBIKA oscuro"
                className="h-12 w-12 rounded-xl shadow-sm"
              />
              <img
                src={UBIKA_BRAND_ASSETS.svg.appIcon}
                alt="Icono oficial UBIKA claro"
                className="h-12 w-12 rounded-xl border border-border-subtle shadow-sm"
              />
              <img
                src={UBIKA_BRAND_ASSETS.svg.primaryHorizontal}
                alt="Logotipo oficial UBIKA"
                className="h-8 object-contain px-2"
              />
            </div>
          </div>

          {/* Sleek Android Phone Frame */}
          <div className="flex justify-center lg:col-span-6">
            <div className="w-full max-w-[330px] rounded-[2.5rem] border-[6px] border-navy bg-navy p-3 shadow-[0_28px_70px_-15px_rgba(16,24,39,0.35)]">
              <div className="overflow-hidden rounded-[2rem] bg-cloud">
                {/* Status Bar */}
                <div className="flex items-center justify-between bg-navy px-4 py-3 text-cloud">
                  <div className="flex items-center gap-2">
                    <img
                      src={UBIKA_BRAND_ASSETS.svg.appIconDark}
                      alt="UBIKA"
                      className="h-6 w-6 rounded-md"
                    />
                    <span className="font-sans text-xs font-bold">ubika</span>
                  </div>
                  <span className="rounded-full bg-mint/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-mint">
                    Android APK
                  </span>
                </div>

                {/* Mobile Content */}
                <div className="space-y-3 p-4">
                  <div className="rounded-xl bg-navy p-3.5 text-cloud">
                    <p className="font-mono text-[10px] text-mint">SALUD DE MEMORIA · 88%</p>
                    <p className="mt-1 font-sans text-sm font-bold text-white">
                      Hola, equipo. Todo sincronizado.
                    </p>
                  </div>

                  <div className="rounded-xl border border-mint/40 bg-mint/10 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-xs font-bold text-navy">
                        Sala activa: Comité Q4
                      </span>
                      <span className="rounded-md bg-navy px-2 py-0.5 text-[10px] font-semibold text-cloud">
                        Unirse
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-ink-secondary">
                      2 participantes conectados en vivo
                    </p>
                  </div>

                  <div className="rounded-xl border border-border-subtle bg-surface p-3">
                    <p className="font-mono text-[10px] text-electric-dark">INGRESO DE MIEMBROS</p>
                    <p className="mt-0.5 text-xs font-semibold text-navy">
                      1 código único → Rol y área asignados por el Owner
                    </p>
                  </div>
                </div>

                {/* 5-Tab Bottom Bar */}
                <div className="grid grid-cols-5 gap-1 border-t border-border-subtle bg-surface px-2 py-2 text-center font-mono text-[9px] font-semibold text-ink-muted">
                  <span className="rounded-lg bg-navy py-1.5 text-cloud">Inicio</span>
                  <span className="py-1.5">Memoria</span>
                  <span className="py-1.5">IA</span>
                  <span className="py-1.5">Proy.</span>
                  <span className="py-1.5">Más</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. PLANES SAAS (#planes)
      ====================================================================== */}
      <section id="planes" className="border-t border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-electric-dark">
              Modelo SaaS B2B escalable
            </span>
            <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Planes diseñados según la escala de tu organización
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: 'Starter Operativo',
                subtitle: 'Equipos ágiles hasta 15 miembros',
                featured: false,
                cta: 'Comenzar piloto gratis',
                features: [
                  '1 organización aislada con RLS completo',
                  'Memoria documental vectorial + Grafo Vivo',
                  'Salas de reuniones WebRTC con actas IA',
                  'Proyectos, Decisiones, Procesos y App Android',
                ],
              },
              {
                name: 'Growth Multi-área',
                subtitle: 'Empresas en expansión (16 a 250 miembros)',
                featured: true,
                cta: 'Activar espacio Growth',
                features: [
                  'Múltiples departamentos gobernados por el Owner',
                  'Mayor capacidad de indexación vectorial pgvector',
                  'Copiloto Gemini con reportes ejecutivos ilimitados',
                  'Campana proactiva de riesgos y soporte prioritario',
                ],
              },
              {
                name: 'Enterprise',
                subtitle: 'Corporativos con cumplimiento avanzado',
                featured: false,
                cta: 'Contactar equipo',
                features: [
                  'Aislamiento dedicado y políticas de retención',
                  'Elección flexible de proveedor LLM / motor de grafo',
                  'Conectores corporativos, SSO y auditoría extendida',
                  'Acuerdo de nivel de servicio (SLA) dedicado',
                ],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  'flex flex-col justify-between rounded-2xl border p-6 sm:p-7',
                  plan.featured
                    ? 'border-navy bg-navy text-cloud shadow-[var(--shadow-elevated)]'
                    : 'border-border-subtle bg-cloud text-navy',
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-lg font-bold">{plan.name}</h3>
                    {plan.featured && <Badge variant="verified">Recomendado</Badge>}
                  </div>
                  <p
                    className={cn(
                      'mt-1 text-xs',
                      plan.featured ? 'text-slate-300' : 'text-ink-secondary',
                    )}
                  >
                    {plan.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3 text-xs sm:text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={cn(
                            'mt-0.5 h-4 w-4 shrink-0',
                            plan.featured ? 'text-mint' : 'text-mint-dark',
                          )}
                        />
                        <span className={plan.featured ? 'text-slate-200' : 'text-ink-secondary'}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`${APP_URL}/auth/register`}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    'mt-8 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold transition-colors',
                    plan.featured
                      ? 'bg-electric text-white hover:bg-electric-dark'
                      : 'bg-navy text-cloud hover:bg-navy-soft',
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FINAL DARK CTA + BRANDED FOOTER
      ====================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center text-cloud shadow-2xl sm:px-12 sm:py-16">
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <img
              src={UBIKA_BRAND_ASSETS.svg.appIconDark}
              alt="UBIKA"
              className="h-14 w-14 rounded-2xl border border-white/15 shadow-lg"
            />
            <h2 className="mt-5 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Construye hoy la memoria viva de tu organización
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Crea tu empresa en menos de un minuto, invita a tu equipo con un código único o carga
              un caso empresarial completo en un clic.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${APP_URL}/auth/register`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-electric px-6 text-sm font-bold text-white transition-colors hover:bg-electric-dark"
              >
                <span>Crear cuenta gratis</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={`${APP_URL}/auth/login`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Iniciar sesión
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="safe-pb border-t border-border-subtle bg-surface py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-2">
            <UbikaMark variant="primary-horizontal" sizeClassName="h-7" />
            <p className="text-xs text-ink-muted">
              Tu empresa tiene memoria · Conocimiento conectado. Inteligencia compartida.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-secondary">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-mint-dark" />
              RLS Multi-Tenant
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Database className="h-4 w-4 text-electric" />
              Supabase + pgvector
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Library className="h-4 w-4 text-navy" />
              <Users className="h-4 w-4 text-navy" />
              Web + Android
            </span>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-7xl border-t border-border-subtle px-4 pt-5 text-[11px] text-ink-muted sm:px-6 lg:px-8">
          UBIKA es un nombre provisional sujeto a validación legal y de marca. Plataforma en vivo:{' '}
          <a
            href={APP_URL}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-electric-dark hover:underline"
          >
            ubika-nine.vercel.app
          </a>
        </div>
      </footer>
    </div>
  );
}

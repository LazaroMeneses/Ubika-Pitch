import { useCallback, useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  FolderKanban,
  GitCommitHorizontal,
  Globe2,
  Layers,
  LayoutDashboard,
  Library,
  MessageSquareText,
  Presentation,
  Printer,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Video,
  XCircle,
} from 'lucide-react';
import { UbikaMark } from '@/components/brand/UbikaMark';
import {
  ArchitectureVisual,
  SecurityVisual,
} from '@/components/pitch/ArchitectureAndSecurityVisuals';
import { UseCaseShowcase } from '@/components/pitch/UseCaseShowcase';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PITCH_SLIDES, type PitchSlideMeta } from '@/data/pitchData';
import { cn } from '@/utils/cn';

const LIVE_MVP_URL = 'https://ubika-nine.vercel.app';

type ViewMode = 'slides' | 'scroll';

export function PitchDeck() {
  const [viewMode, setViewMode] = useState<ViewMode>('slides');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);

  const totalSlides = PITCH_SLIDES.length;
  const activeSlide = PITCH_SLIDES[currentIndex] ?? PITCH_SLIDES[0]!;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (viewMode === 'slides') {
        if (event.key === 'ArrowRight' || event.key === 'PageDown') {
          event.preventDefault();
          goNext();
        } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
          event.preventDefault();
          goPrev();
        }
      }

      if (event.key === 'n' || event.key === 'N') {
        setShowNotes((prev) => !prev);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, viewMode]);

  function handlePrint() {
    if (viewMode !== 'scroll') {
      setViewMode('scroll');
      setTimeout(() => window.print(), 150);
      return;
    }
    window.print();
  }

  return (
    <div className="safe-pt safe-pb flex min-h-screen flex-col bg-cloud text-navy">
      {/* Top Presentation Toolbar */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface/95 backdrop-blur-sm print:hidden">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <a href={LIVE_MVP_URL} target="_blank" rel="noreferrer" aria-label="Abrir UBIKA MVP">
              <UbikaMark variant="primary-horizontal" sizeClassName="h-7" />
            </a>
            <Badge variant="neutral" className="hidden font-mono text-[11px] sm:inline-flex">
              Pitch Deck · MVP 0.1
            </Badge>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="inline-flex rounded-lg border border-border-subtle bg-cloud p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('slides')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  viewMode === 'slides' ? 'bg-navy text-cloud' : 'text-ink-secondary hover:text-navy',
                )}
              >
                <Presentation className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Slides</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('scroll')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  viewMode === 'scroll' ? 'bg-navy text-cloud' : 'text-ink-secondary hover:text-navy',
                )}
              >
                <ScrollText className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Lectura</span>
              </button>
            </div>

            <Button
              variant={showNotes ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setShowNotes((prev) => !prev)}
              title="Mostrar u ocultar guión del presentador (tecla N)"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Guión</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handlePrint}
              title="Imprimir o exportar a PDF"
              className="hidden sm:inline-flex"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden md:inline">PDF</span>
            </Button>

            <a
              href={`${LIVE_MVP_URL}/auth/register`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-electric px-3 text-xs font-medium text-white transition-colors hover:bg-electric-dark"
            >
              <span>Probar MVP</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {viewMode === 'slides' && (
          <div className="h-0.5 w-full bg-surface-subtle">
            <div
              className="h-full bg-electric transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / totalSlides) * 100}%` }}
            />
          </div>
        )}
      </header>

      {viewMode === 'slides' ? (
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 py-6 sm:px-6 lg:py-8">
          <nav
            aria-label="Índice de diapositivas"
            className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1 print:hidden"
          >
            {PITCH_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  'shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
                  idx === currentIndex
                    ? 'border-navy bg-navy text-cloud'
                    : 'border-border-subtle bg-surface text-ink-muted hover:border-border-strong hover:text-navy',
                )}
              >
                {String(slide.number).padStart(2, '0')}
              </button>
            ))}
            <span className="ml-auto hidden shrink-0 font-mono text-[11px] text-ink-muted md:inline">
              ← / → navegar · tecla N para guión
            </span>
          </nav>

          <div className="flex-1">
            <SlideFrame slide={activeSlide} showNotes={showNotes}>
              {renderSlideBody(activeSlide.id)}
            </SlideFrame>
          </div>

          <footer className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 print:hidden">
            <Button variant="secondary" size="sm" onClick={goPrev} disabled={currentIndex === 0}>
              <ArrowLeft className="h-4 w-4" />
              Anterior
            </Button>

            <div className="text-center">
              <p className="font-mono text-xs font-medium text-navy">
                {String(activeSlide.number).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </p>
              <p className="hidden text-[11px] text-ink-muted sm:block">
                {activeSlide.eyebrow} · {activeSlide.duration}
              </p>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={goNext}
              disabled={currentIndex === totalSlides - 1}
            >
              Siguiente
              <ArrowRight className="h-4 w-4" />
            </Button>
          </footer>
        </main>
      ) : (
        <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 print:max-w-none print:space-y-6 print:p-0">
          {PITCH_SLIDES.map((slide) => (
            <div key={slide.id} className="pitch-print-slide">
              <SlideFrame slide={slide} showNotes={showNotes}>
                {renderSlideBody(slide.id)}
              </SlideFrame>
            </div>
          ))}
        </main>
      )}
    </div>
  );
}

function SlideFrame({
  slide,
  showNotes,
  children,
}: {
  slide: PitchSlideMeta;
  showNotes: boolean;
  children: ReactNode;
}) {
  const isDarkHero = slide.id === 'cover' || slide.id === 'cta';

  return (
    <article
      aria-label={`Diapositiva ${slide.number}: ${slide.title}`}
      className={cn(
        'overflow-hidden rounded-2xl border shadow-[var(--shadow-elevated)]',
        isDarkHero
          ? 'border-navy bg-navy text-cloud'
          : 'border-border-subtle bg-surface text-navy',
      )}
    >
      {!isDarkHero && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-cloud/70 px-6 py-4 sm:px-8">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-electric-dark">
                {slide.eyebrow}
              </span>
              <Badge variant="neutral" className="text-[11px]">
                {slide.audienceFocus}
              </Badge>
            </div>
            <h1 className="font-sans text-xl font-bold tracking-tight text-navy sm:text-2xl">
              {slide.title}
            </h1>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            {String(slide.number).padStart(2, '0')} / 12 · {slide.duration}
          </span>
        </div>
      )}

      <div className={cn(isDarkHero ? 'p-8 sm:p-12 lg:p-14' : 'p-6 sm:p-8')}>{children}</div>

      {showNotes && (
        <aside className="border-t border-border-subtle bg-warning-surface/60 px-6 py-4 text-xs text-navy sm:px-8 print:hidden">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-warning">
            Guión del presentador · Tiempo sugerido: {slide.duration}
          </p>
          <p className="mt-1.5 leading-relaxed text-navy">{slide.speakerNotes}</p>
        </aside>
      )}
    </article>
  );
}

function renderSlideBody(slideId: string): ReactNode {
  switch (slideId) {
    case 'cover':
      return (
        <div className="flex min-h-[420px] flex-col justify-between gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <UbikaMark variant="reverse-horizontal" sizeClassName="h-10 sm:h-11" />
            <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-mint">
              Company Memory Platform · MVP 0.1
            </span>
          </div>

          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-electric">
              Your company has a memory · Connected knowledge. Shared intelligence.
            </p>
            <h1 className="font-sans text-3xl font-bold leading-tight tracking-tight text-cloud sm:text-5xl">
              Tu empresa tiene memoria.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-neutral-gray sm:text-lg">
              Una empresa no debería olvidar lo que aprende. Conectamos documentos, procesos,
              proyectos y decisiones en una plataforma multi-tenant con búsqueda semántica{' '}
              <span className="text-cloud">pgvector</span> y un{' '}
              <span className="text-cloud">Copiloto Operativo</span> que responde con fuentes,
              genera reportes y ejecuta cambios bajo control RBAC.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2 text-xs text-neutral-gray">
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">
                Gemini IA + pgvector
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">
                Reuniones WebRTC + Actas IA
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">
                Grafo Vivo + Alertas Proactivas
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">
                Web + Android APK
              </span>
            </div>
            <p className="text-[11px] text-neutral-gray/80">
              UBIKA es un nombre provisional sujeto a validación legal y de marca.
            </p>
          </div>
        </div>
      );

    case 'problem':
      return (
        <div className="space-y-6">
          <p className="max-w-3xl text-sm leading-relaxed text-ink-secondary">
            Cada empresa sabe más de lo que recuerda. A medida que el equipo crece, el conocimiento
            se fragmenta en herramientas desconectadas y conversaciones efímeras.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: 'Conocimiento disperso sin contexto',
                detail:
                  'Procedimientos en PDF, minutas en correos, proyectos en hojas de cálculo y acuerdos en chats. Encontrar la versión vigente consume horas cada semana.',
              },
              {
                title: 'Decisiones que se pierden tras las reuniones',
                detail:
                  'Semanas después nadie recuerda qué se decidió exactamente, cuál fue el motivo ni qué documento respaldó el cambio de rumbo.',
              },
              {
                title: 'Onboarding lento y dependiente de personas clave',
                detail:
                  'Incorporar a un nuevo colaborador obliga a interrumpir constantemente a los líderes porque los procesos no son consultables con claridad.',
              },
              {
                title: 'Riesgo operativo por rotación de talento',
                detail:
                  'Cuando cambia un responsable o cierra un proyecto, el aprendizaje acumulado se va con las personas en lugar de quedarse en la empresa.',
              },
            ].map((item, idx) => (
              <div key={item.title} className="rounded-xl border border-border-subtle bg-cloud p-5">
                <span className="font-mono text-xs font-semibold text-electric-dark">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-sans text-base font-semibold text-navy">{item.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'why-now':
      return (
        <div className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              {
                category: 'Almacenamiento en la nube',
                examples: 'Drive · SharePoint · Carpetas',
                gap: 'Almacenan archivos estáticos, pero no conectan decisiones, proyectos ni procedimientos ni responden preguntas operativas con contexto.',
              },
              {
                category: 'Buscadores y wikis tradicionales',
                examples: 'Notion · Confluence · Search',
                gap: 'Dependen de recordar palabras exactas o carpetas manuales; se desactualizan rápido y no consolidan el estado real de la operación.',
              },
              {
                category: 'Chatbots genéricos de IA',
                examples: 'ChatGPT · Prompts aislados',
                gap: 'Mezclan contexto, no aplican permisos multi-tenant por rol y redactan respuestas convincentes incluso cuando no existe evidencia real.',
              },
            ].map((col) => (
              <div
                key={col.category}
                className="flex flex-col justify-between rounded-xl border border-border-subtle bg-cloud p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-ink-muted">{col.examples}</span>
                    <XCircle className="h-4 w-4 text-neutral-gray" />
                  </div>
                  <h2 className="mt-2 font-sans text-base font-semibold text-navy">
                    {col.category}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{col.gap}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-mint/30 bg-mint/10 p-5">
            <div className="flex items-center gap-2 text-mint-dark">
              <CheckCircle2 className="h-4 w-4" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wide">
                Categoría UBIKA · Company Memory Platform
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy">
              Combina estructura operativa real (
              <strong>Documentos + Proyectos + Decisiones + Procesos</strong>), búsqueda híbrida{' '}
              <strong>pgvector + FTS</strong> con fuentes trazables y un{' '}
              <strong>Copiloto Operativo</strong> capaz de generar reportes y actualizar la
              operación bajo RBAC y RLS, sin dependencia de un único proveedor de IA.
            </p>
          </div>
        </div>
      );

    case 'solution':
      return (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                title: '1. Conexión',
                desc: 'Integra el conocimiento que ya existe sin obligar a reemplazar las herramientas de la empresa.',
              },
              {
                title: '2. Memoria',
                desc: 'Conserva procedimientos, acuerdos, proyectos y su contexto histórico en el tiempo.',
              },
              {
                title: '3. Descubrimiento',
                desc: 'Recupera información y relaciones entre documentos, decisiones y responsables.',
              },
              {
                title: '4. Confianza',
                desc: 'Respuestas con fuentes originales, distinción de inferencias, vacíos explícitos y RBAC.',
              },
              {
                title: '5. Acción',
                desc: 'Genera reportes exportables/guardables en Memory y actualiza proyectos, decisiones y procesos bajo RBAC.',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="rounded-xl border border-border-subtle bg-cloud p-4">
                <h2 className="font-sans text-sm font-bold text-navy">{pillar.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-surface p-5">
              <p className="font-mono text-[11px] uppercase text-mint-dark">Qué SÍ es UBIKA</p>
              <ul className="mt-2.5 space-y-2 text-xs text-navy">
                <li>• Memoria operativa multi-tenant con citas trazables y búsqueda semántica.</li>
                <li>• Copiloto que emite reportes ejecutivos y actualiza proyectos, decisiones y procesos.</li>
                <li>• Capa de IA y grafos desacoplada sin lock-in y con gobierno RBAC/RLS.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface p-5">
              <p className="font-mono text-[11px] uppercase text-ink-muted">Qué NO es UBIKA</p>
              <ul className="mt-2.5 space-y-2 text-xs text-ink-secondary">
                <li>• No es un chatbot genérico que responde sin respaldo documental.</li>
                <li>• No es otro disco de carpetas sueltas ni una base abierta sin permisos.</li>
                <li>• No promete funciones inexistentes ni oculta límites de la evidencia.</li>
              </ul>
            </div>
          </div>
        </div>
      );

    case 'use-cases':
      return <UseCaseShowcase />;

    case 'product':
      return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Building2,
              name: 'Onboarding por Código Único & Empresas',
              stage: 'Operativo (En vivo)',
              done: true,
              desc: 'Alta en 3 pasos, selector multiempresa aislado y unión instantánea con un único código preconfigurado por el Owner.',
            },
            {
              icon: LayoutDashboard,
              name: 'Dashboard + Campana Proactiva de Salud',
              stage: 'Operativo (En vivo)',
              done: true,
              desc: 'KPIs reales, semilla empresarial en 1 clic y campana flotante (0–100%) que detecta proyectos en riesgo y decisiones obsoletas.',
            },
            {
              icon: Library,
              name: 'Memory + Grafo Vivo Relacional',
              stage: 'Operativo (En vivo)',
              done: true,
              desc: 'Parsers reales (PDF/DOCX/TXT/MD), vectores pgvector (1536d) y constelación interactiva SVG que conecta toda la memoria.',
            },
            {
              icon: Video,
              name: 'Reuniones en Vivo WebRTC + Actas IA',
              stage: 'Operativo (En vivo)',
              done: true,
              desc: 'Salas de video y voz nativas en UBIKA con transcripción por hablante y síntesis automática de actas, decisiones y proyectos al colgar.',
            },
            {
              icon: MessageSquareText,
              name: 'UBIKA Assistant + Voz + Ctrl+K',
              stage: 'Operativo (Gemini IA)',
              done: true,
              desc: 'Copiloto con micrófono en vivo, buscador global Ctrl+K, citas verificables, reportes guardables en Memory y acciones bajo RBAC.',
            },
            {
              icon: FolderKanban,
              name: 'Projects · Decisions · Processes & RBAC',
              stage: 'Operativo (En vivo)',
              done: true,
              desc: 'Gestión operativa con SideDrawer unificado, vínculos N:M documentales y gobierno exclusivo del Owner sobre roles y áreas.',
            },
          ].map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.name}
                className="flex flex-col justify-between rounded-xl border border-border-subtle bg-cloud p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-navy">
                      <Icon className="h-4 w-4" />
                    </div>
                    <Badge variant={mod.done ? 'verified' : 'neutral'}>{mod.stage}</Badge>
                  </div>
                  <h2 className="mt-3 font-sans text-sm font-semibold text-navy">{mod.name}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{mod.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      );

    case 'architecture':
      return <ArchitectureVisual />;

    case 'security':
      return <SecurityVisual />;

    case 'market-gtm':
      return (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4 rounded-xl border border-border-subtle bg-cloud p-5">
            <div className="flex items-center gap-2 text-navy">
              <Target className="h-4 w-4 text-electric-dark" />
              <h2 className="font-sans text-base font-semibold">Perfil de Cliente Ideal (ICP B2B)</h2>
            </div>
            <ul className="space-y-2.5 text-xs leading-relaxed text-ink-secondary">
              <li>
                <strong className="text-navy">Tamaño inicial:</strong> startups en crecimiento y
                empresas medianas (11 a 250 colaboradores) donde el conocimiento ya supera la
                comunicación informal.
              </li>
              <li>
                <strong className="text-navy">Roles compradores y usuarios:</strong> Founders/CEOs,
                Dirección de Operaciones, Ingeniería/Producto, RRHH y líderes comerciales.
              </li>
              <li>
                <strong className="text-navy">Geografía:</strong> entrada enfocada en Venezuela y
                Latinoamérica (comunicación bilingüe ES/EN), sobre infraestructura SaaS lista para
                escala global.
              </li>
            </ul>
          </div>

          <div className="space-y-4 rounded-xl border border-border-subtle bg-cloud p-5">
            <div className="flex items-center gap-2 text-navy">
              <Globe2 className="h-4 w-4 text-mint-dark" />
              <h2 className="font-sans text-base font-semibold">Estrategia Go-To-Market</h2>
            </div>
            <ol className="space-y-2.5 text-xs leading-relaxed text-ink-secondary">
              <li>
                <strong className="text-navy">1. Pilotos guiados en Operaciones:</strong> activar 1
                organización con manuales reales, decisiones de comité y proyectos activos en menos
                de una semana.
              </li>
              <li>
                <strong className="text-navy">2. Adopción sin migración destructiva:</strong> el
                equipo sigue usando sus herramientas diarias mientras centraliza su memoria crítica
                en UBIKA.
              </li>
              <li>
                <strong className="text-navy">3. Expansión interna (Land & Expand):</strong> de
                Operaciones hacia RRHH (onboarding), Ingeniería y Dirección General con invitaciones
                y roles RBAC.
              </li>
            </ol>
          </div>
        </div>
      );

    case 'business-model':
      return (
        <div className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              {
                tier: 'Starter Operativo',
                audience: 'Equipos pequeños (hasta 15 miembros)',
                highlights: [
                  '1 organización aislada con RBAC completo',
                  'Memoria documental indexada y citas verificables',
                  'Módulos de Proyectos, Decisiones y Procesos',
                  'Acceso Web + App Android (Capacitor)',
                ],
              },
              {
                tier: 'Growth Multi-área',
                audience: 'Empresas medianas en expansión',
                featured: true,
                highlights: [
                  'Múltiples áreas y mayor volumen de memoria indexada',
                  'Conectores externos (Drive, Notion, Slack, grafo Mycelium)',
                  'Auditoría ampliada y políticas de acceso por departamento',
                  'Soporte prioritario de onboarding operativo',
                ],
              },
              {
                tier: 'Enterprise',
                audience: 'Organizaciones con cumplimiento estricto',
                highlights: [
                  'Aislamiento dedicado y políticas de retención a medida',
                  'Elección flexible de proveedor LLM / motor de memoria',
                  'Integraciones corporativas y SSO / auditoría extendida',
                  'Acompañamiento técnico y SLA empresarial',
                ],
              },
            ].map((plan) => (
              <div
                key={plan.tier}
                className={cn(
                  'rounded-xl border p-5',
                  plan.featured
                    ? 'border-navy bg-navy text-cloud'
                    : 'border-border-subtle bg-cloud text-navy',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-sans text-base font-bold">{plan.tier}</h2>
                  {plan.featured && <Badge variant="verified">Foco SaaS</Badge>}
                </div>
                <p
                  className={cn(
                    'mt-1 text-xs',
                    plan.featured ? 'text-neutral-gray' : 'text-ink-secondary',
                  )}
                >
                  {plan.audience}
                </p>
                <ul
                  className={cn(
                    'mt-4 space-y-2 text-xs leading-relaxed',
                    plan.featured ? 'text-cloud/90' : 'text-ink-secondary',
                  )}
                >
                  {plan.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2
                        className={cn(
                          'mt-0.5 h-3.5 w-3.5 shrink-0',
                          plan.featured ? 'text-mint' : 'text-mint-dark',
                        )}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="rounded-lg border border-border-subtle bg-cloud px-4 py-3 text-xs text-ink-secondary">
            <strong className="text-navy">Transparencia comercial:</strong> la estructura de precios
            exacta por asiento y volumen indexado se calibrará con las empresas participantes de la
            cohorte piloto del MVP 0.1.
          </p>
        </div>
      );

    case 'traction-roadmap':
      return (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-mint/30 bg-mint/5 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-sans text-base font-semibold text-navy">
                MVP 0.1 completado al 100 % (Etapas 1–10)
              </h2>
              <Badge variant="verified">10/10 · En vivo</Badge>
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-navy">
              {[
                'E1–E6: Arquitectura SaaS, 16 tablas Supabase con RLS (9 migraciones), gobierno exclusivo del Owner sobre roles/áreas e invitaciones por código único.',
                'E7–E8 + Grafo Vivo: Ingesta PDF/DOCX/TXT/MD + pgvector (1536d), constelación interactiva de memoria conectada y buscador global Ctrl+K.',
                'Reuniones en Vivo + Copiloto Gemini: Videollamadas WebRTC con transcripción en vivo, síntesis post-reunión automática, reportes guardables y campana de alertas (0–100%).',
                'E9–E10 (Web + Android): Módulos Projects/Decisions/Processes con SideDrawer unificado y APK nativa Capacitor 7 (app.ubika.memory) con cámara y micrófono.',
                'Calidad verificada: TypeScript estricto, ESLint (0 errores) y 67 pruebas automatizadas en 15 suites Vitest en verde.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border-subtle bg-cloud p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-sans text-base font-semibold text-navy">
                Hoja de ruta Post-MVP (Escala B2B)
              </h2>
              <Badge variant="info">Próximas fases</Badge>
            </div>
            <ul className="mt-4 space-y-3 text-xs text-ink-secondary">
              {[
                {
                  stage: 'Fase 1.1 · Pilotos',
                  title: 'Cohorte piloto B2B + distribución Android',
                  desc: 'Validación operativa con empresas reales en web y APK Android, calibración de métricas y publicación en Google Play interno.',
                },
                {
                  stage: 'Fase 1.2 · Conectores',
                  title: 'Conectores externos y grafo Mycelium en vivo',
                  desc: 'Sincronización guiada de fuentes corporativas (Google Drive, Notion, Slack) y despliegue productivo del proxy Mycelium.',
                },
                {
                  stage: 'Fase 1.3 · Enterprise',
                  title: 'Gobierno corporativo y planes SaaS',
                  desc: 'SSO empresarial, políticas de retención documental, permisos por departamento y auditoría ampliada.',
                },
              ].map((step) => (
                <li key={step.stage} className="flex items-start gap-2.5">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-electric-dark" />
                  <div>
                    <p className="font-semibold text-navy">
                      <span className="font-mono text-[11px] text-electric-dark">{step.stage}</span>{' '}
                      · {step.title}
                    </p>
                    <p className="mt-0.5 leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case 'cta':
      return (
        <div className="flex min-h-[420px] flex-col justify-between gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <UbikaMark variant="reverse-horizontal" sizeClassName="h-9" />
            <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-xs text-mint">
              Cohorte Piloto B2B & Aliados Estratégicos
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <h1 className="font-sans text-3xl font-bold leading-tight tracking-tight text-cloud sm:text-4xl">
                Convierte el conocimiento disperso de tu empresa en memoria compartida.
              </h1>
              <p className="text-sm leading-relaxed text-neutral-gray sm:text-base">
                El MVP 0.1 completo (10/10 etapas) —web multi-tenant, búsqueda semántica, Copiloto
                Operativo y APK de Android— ya está listo hoy. Invitamos a empresas piloto e
                inversionistas a probarlo en minutos.
              </p>
              <div className="flex flex-wrap gap-3 pt-2 print:hidden">
                <a
                  href={`${LIVE_MVP_URL}/auth/register`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-electric px-5 text-sm font-semibold text-white transition-colors hover:bg-electric-dark"
                >
                  <span>Crear cuenta y probar MVP en vivo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={`${LIVE_MVP_URL}/auth/login`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 text-sm font-medium text-cloud transition-colors hover:bg-white/10"
                >
                  Ya tengo cuenta · Iniciar sesión
                </a>
              </div>
            </div>

            <div className="grid gap-3 lg:col-span-5">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-mint">
                  <Users className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Para empresas piloto
                  </p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-gray">
                  Espacio multi-tenant aislado en Supabase para validar procesos, decisiones y
                  proyectos reales con tu equipo.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-electric">
                  <Sparkles className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Para inversionistas y aliados
                  </p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-gray">
                  Arquitectura SaaS verificable en vivo, hoja de ruta clara hacia conectores
                  empresariales y app Android en base única.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-neutral-gray">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-mint" />
                RLS + Multi-tenant activo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-electric" />
                ubika-nine.vercel.app
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GitCommitHorizontal className="h-3.5 w-3.5 text-neutral-gray" />
                <BookOpenCheck className="h-3.5 w-3.5 text-neutral-gray" />
                <Layers className="h-3.5 w-3.5 text-neutral-gray" />
                MVP 0.1
              </span>
            </div>
            <span>UBIKA — Nombre provisional sujeto a validación legal y de marca.</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}

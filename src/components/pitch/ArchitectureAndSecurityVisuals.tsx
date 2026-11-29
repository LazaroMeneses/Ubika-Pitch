import { Database, Layers, Lock, Server, ShieldCheck, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ROLE_DESCRIPTIONS, ROLE_LABELS, ROLE_PERMISSION_MATRIX } from '@/data/rbacMatrix';

export function ArchitectureVisual() {
  const layers = [
    {
      icon: Smartphone,
      tag: 'Capa 1 · Cliente Único',
      title: 'Web Mobile-First + Android APK (Base única)',
      points: [
        'React 19 + TypeScript estricto + Tailwind v4 + Buscador global Ctrl+K',
        'Videollamadas WebRTC P2P + Dictado por voz en vivo + Grafo interactivo SVG',
        'App Android nativa Capacitor 7 (APK con cámara, micrófono y teclado adaptativo)',
      ],
    },
    {
      icon: Database,
      tag: 'Capa 2 · Backend Multi-Tenant',
      title: 'Supabase (PostgreSQL + Realtime + pgvector)',
      points: [
        '16 tablas multi-tenant, 9 migraciones SQL, RLS estricto y gobierno Owner-only',
        'Supabase Realtime (Presence + Broadcast) para salas en vivo y subtítulos',
        'Ingesta PDF/DOCX/TXT/MD + búsqueda híbrida pgvector (1536d) + Storage privado',
      ],
    },
    {
      icon: Layers,
      tag: 'Capa 3 · IA Serverless & Grafo',
      title: 'Vercel API Routes + Gemini (Sin Lock-In)',
      points: [
        'Google Gemini en /api/assistant, /api/meeting-extract y /api/embeddings',
        'Síntesis post-reunión automática, radar proactivo de brechas y filtro anti-alucinación',
        'AIProviderAdapter y MemoryEngineAdapter (proxy Mycelium) 100% intercambiables',
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        {layers.map((layer) => {
          const Icon = layer.icon;
          return (
            <div
              key={layer.tag}
              className="flex flex-col rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-cloud">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-mono text-[11px] text-ink-muted">{layer.tag}</span>
              </div>
              <h3 className="mt-4 font-sans text-base font-semibold text-navy">{layer.title}</h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-secondary">
                {layer.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-border-subtle bg-cloud px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Server className="h-4 w-4 shrink-0 text-navy" />
          <p className="text-xs leading-relaxed text-ink-secondary">
            <strong className="font-semibold text-navy">Decisión arquitectónica verificada:</strong>{' '}
            Las claves de IA y servicio viven exclusivamente en rutas serverless de Vercel (
            <code className="text-[11px]">/api/*</code>), mientras Supabase conserva la memoria
            documental multi-tenant con <code className="text-[11px]">pgvector</code> y Mycelium se
            conecta como grafo opcional desacoplado.
          </p>
        </div>
        <Badge variant="verified" className="shrink-0">
          Zero Lock-In
        </Badge>
      </div>
    </div>
  );
}

export function SecurityVisual() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'RLS 16/16 + Rol verificado en servidor IA',
      detail:
        'Cada lectura, escritura y llamada a /api/assistant valida el JWT de Supabase y lee el rol real en organization_members. El rol Lector queda bloqueado para escrituras tanto en API como en cliente.',
    },
    {
      icon: Lock,
      title: 'Integridad SQL y confirmación de borrado',
      detail:
        'Claves compuestas (organization_id, id) impiden cruces entre empresas. El Copiloto jamás elimina registros automáticamente: exige clic de confirmación exclusivo de Owner o Admin.',
    },
    {
      icon: Database,
      title: 'Storage privado, auditoría y ciclo de cuenta',
      detail:
        'Bucket privado con Signed URLs, bitácora append-only, cero claves secretas en frontend y eliminación de cuenta por contraseña que purga datos propios preservando la memoria compartida (ON DELETE SET NULL).',
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)]"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint/10 text-mint-dark">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="mt-3 font-sans text-sm font-semibold text-navy">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{item.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-sans text-sm font-semibold text-navy">
            Control de acceso basado en roles (RBAC aplicado en RLS + Copiloto IA)
          </h3>
          <span className="font-mono text-[11px] text-ink-muted">
            4 roles · Gobierno exclusivo Owner · 67 tests en verde
          </span>
        </div>

        <div className="mb-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {(['owner', 'admin', 'member', 'viewer'] as const).map((role) => (
            <div key={role} className="rounded-lg border border-border-subtle bg-cloud p-2.5">
              <p className="text-xs font-semibold text-navy">{ROLE_LABELS[role]}</p>
              <p className="mt-1 text-[11px] leading-snug text-ink-secondary">
                {ROLE_DESCRIPTIONS[role]}
              </p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-lg border border-border-subtle">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border-subtle bg-cloud text-ink-muted">
                <th className="px-3 py-2 font-semibold">Permiso</th>
                <th className="px-3 py-2 text-center font-semibold">Owner</th>
                <th className="px-3 py-2 text-center font-semibold">Admin</th>
                <th className="px-3 py-2 text-center font-semibold">Miembro</th>
                <th className="px-3 py-2 text-center font-semibold">Lector</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {ROLE_PERMISSION_MATRIX.map((row) => (
                <tr key={row.capability}>
                  <td className="px-3 py-2 text-navy">{row.capability}</td>
                  {([row.owner, row.admin, row.member, row.viewer] as const).map((allowed, idx) => (
                    <td key={idx} className="px-3 py-2 text-center font-mono">
                      {allowed ? (
                        <span className="text-mint-dark">✓</span>
                      ) : (
                        <span className="text-neutral-gray">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

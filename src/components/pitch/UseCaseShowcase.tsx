import { useState } from 'react';
import {
  AlertCircle,
  BookmarkPlus,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Info,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { PITCH_USE_CASES, type PitchUseCase } from '@/data/pitchData';
import { cn } from '@/utils/cn';

export function UseCaseShowcase() {
  const [selectedId, setSelectedId] = useState<PitchUseCase['id']>('onboarding');
  const active = PITCH_USE_CASES.find((item) => item.id === selectedId) ?? PITCH_USE_CASES[0]!;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Casos de uso demostrativos">
          {PITCH_USE_CASES.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  'rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer',
                  isSelected
                    ? 'border-navy bg-navy text-cloud'
                    : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-navy',
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <Badge variant="demo">Escenario demostrativo · Flujo real en producción</Badge>
      </div>

      <div className="rounded-xl border border-border-subtle bg-surface shadow-[var(--shadow-card)]">
        <div className="border-b border-border-subtle bg-cloud px-5 py-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted">
            {active.badge}
          </p>
          <p className="mt-1 font-sans text-base font-semibold text-navy">“{active.question}”</p>
        </div>

        <div className="grid gap-5 p-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {active.summary && (
              <p className="text-xs leading-relaxed text-navy sm:text-sm">{active.summary}</p>
            )}

            {active.executedActions && active.executedActions.length > 0 && (
              <div className="space-y-2.5">
                {active.executedActions.map((act) => (
                  <div
                    key={act.label}
                    className={cn(
                      'flex items-start gap-2.5 rounded-lg border p-3 text-xs',
                      act.requiresConfirmation
                        ? 'border-warning/30 bg-warning-surface/60'
                        : 'border-mint/30 bg-mint/5',
                    )}
                  >
                    {act.requiresConfirmation ? (
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-dark" />
                    )}
                    <div>
                      <p className="font-semibold text-navy">{act.label}</p>
                      <p className="mt-0.5 leading-relaxed text-ink-secondary">{act.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {active.reportPreview && (
              <div className="overflow-hidden rounded-xl border border-border-strong bg-cloud">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="h-4 w-4 text-electric-dark" />
                    <div>
                      <p className="font-sans text-xs font-bold text-navy">
                        {active.reportPreview.title}
                      </p>
                      <p className="font-mono text-[10px] text-ink-muted">
                        {active.reportPreview.category}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-medium">
                    <span className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-cloud px-2 py-1 text-navy">
                      <Copy className="h-3 w-3" />
                      Copiar
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-cloud px-2 py-1 text-navy">
                      <Download className="h-3 w-3" />
                      .md
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-navy px-2 py-1 text-cloud">
                      <BookmarkPlus className="h-3 w-3 text-mint" />
                      Guardar en Memory
                    </span>
                  </div>
                </div>
                <ul className="space-y-1.5 px-4 py-3 text-xs leading-relaxed text-navy">
                  {active.reportPreview.highlights.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!active.reportPreview && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-mint-dark" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-mint-dark">
                    Respaldado por fuentes reales
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {active.sourcedClaims.map((claim) => (
                    <li
                      key={claim.sourceTitle}
                      className="rounded-lg border border-mint/25 bg-mint/5 p-3 text-xs leading-relaxed text-navy"
                    >
                      {claim.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {active.inference && (
              <div className="rounded-lg border border-electric/25 bg-electric/5 p-3">
                <div className="flex items-center gap-1.5 text-electric-dark">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="text-[11px] font-semibold uppercase tracking-wide">
                    Inferencia explicitada
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-navy">{active.inference}</p>
              </div>
            )}

            {active.missingInfo && active.missingInfo.length > 0 && (
              <div className="rounded-lg border border-warning/25 bg-warning-surface/60 p-3">
                <div className="flex items-center gap-1.5 text-warning">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span className="text-[11px] font-semibold uppercase tracking-wide">
                    Información no encontrada en las fuentes
                  </span>
                </div>
                <ul className="mt-1 space-y-1 text-xs text-navy">
                  {active.missingInfo.map((gap) => (
                    <li key={gap}>• {gap}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-navy">
              <FileText className="h-4 w-4 text-ink-muted" />
              <span>Referencias trazables ({active.sourcedClaims.length})</span>
            </div>
            {active.sourcedClaims.map((claim) => (
              <div
                key={claim.sourceTitle}
                className="rounded-lg border border-border-subtle bg-cloud p-3.5"
              >
                <p className="font-mono text-xs font-semibold text-navy">{claim.sourceTitle}</p>
                <p className="mt-0.5 text-[11px] text-ink-muted">{claim.sourceMeta}</p>
                <blockquote className="mt-2 border-l-2 border-electric pl-2.5 text-xs italic leading-relaxed text-ink-secondary">
                  {claim.excerpt}
                </blockquote>
              </div>
            ))}
            <div className="flex items-start gap-2 rounded-lg border border-border-subtle bg-surface p-2.5 text-[11px] text-ink-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                El acceso a documentos (Signed URLs) y la autoridad del Copiloto se validan
                dinámicamente contra RLS y el rol real del usuario en PostgreSQL.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

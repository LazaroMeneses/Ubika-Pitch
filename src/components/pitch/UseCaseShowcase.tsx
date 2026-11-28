import { useState } from 'react';
import { AlertCircle, CheckCircle2, FileText, Info, Sparkles } from 'lucide-react';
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
        <Badge variant="demo">Escenario demostrativo · Formato de respuesta</Badge>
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

            <div className="rounded-lg border border-electric/25 bg-electric/5 p-3">
              <div className="flex items-center gap-1.5 text-electric-dark">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="text-[11px] font-semibold uppercase tracking-wide">
                  Inferencia explicitada
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-navy">{active.inference}</p>
            </div>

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
                El acceso al documento completo se valida dinámicamente contra los permisos RLS del
                usuario en la organización.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

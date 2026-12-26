function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface TokenCounterBadgeProps {
  /** Tokens used so far in this conversation/request. */
  used: number;
  /** Context window limit; when omitted only the token count is shown. */
  limit?: number;
  /** Estimated cost in USD; hidden when undefined. */
  costUsd?: number;
  /** Model label shown on hover (title). */
  model?: string;
  /** Fraction of the limit at which the badge turns amber (default 0.8). */
  warnAt?: number;
  /** Compact mode hides the progress bar. */
  compact?: boolean;
  className?: string;
}

function formatTokens(value: number): string {
  if (!Number.isFinite(value)) return '—';
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 10_000) return `${(value / 1000).toFixed(1)}K`;
  return Math.round(value).toLocaleString('en-US');
}

function formatCost(usd: number): string {
  if (!Number.isFinite(usd)) return '—';
  if (usd > 0 && usd < 0.01) return `<$0.01`;
  return `$${usd.toFixed(2)}`;
}

/**
 * Token Counter Badge — compact used / limit readout with an estimated cost and a warn/over-limit state.
 */
export function TokenCounterBadge({
  used,
  limit,
  costUsd,
  model,
  warnAt = 0.8,
  compact = false,
  className,
}: TokenCounterBadgeProps) {
  const safeUsed = Math.max(0, Number.isFinite(used) ? used : 0);
  const ratio = limit && limit > 0 ? safeUsed / limit : 0;
  const over = limit !== undefined && ratio >= 1;
  const warn = limit !== undefined && ratio >= warnAt && !over;
  const pct = limit && limit > 0 ? Math.min(100, Math.round(ratio * 100)) : 0;

  const tone = over ? 'danger' : warn ? 'warning' : 'neutral';
  const toneClasses = {
    danger: 'border-[color-mix(in_srgb,var(--caui-danger)_45%,transparent)] bg-[var(--caui-danger-soft)] text-[var(--caui-danger)]',
    warning: 'border-[color-mix(in_srgb,var(--caui-warning)_45%,transparent)] bg-[var(--caui-warning-soft)] text-[var(--caui-warning)]',
    neutral: 'border-[var(--caui-border)] bg-[var(--caui-surface-2)] text-[var(--caui-fg-muted)]',
  }[tone];

  const barColor = over ? 'bg-[var(--caui-danger)]' : warn ? 'bg-[var(--caui-warning)]' : 'bg-[var(--caui-accent)]';

  return (
    <div
      title={model ? `${model} · ${safeUsed.toLocaleString('en-US')} tokens` : `${safeUsed.toLocaleString('en-US')} tokens`}
      className={cx(
        'inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-[var(--caui-font-mono)] text-[11px] tabular-nums',
        toneClasses,
        className,
      )}
      aria-label={
        limit
          ? `${safeUsed} of ${limit} tokens used (${pct}%)${costUsd !== undefined ? `, estimated cost ${formatCost(costUsd)}` : ''}`
          : `${safeUsed} tokens${costUsd !== undefined ? `, estimated cost ${formatCost(costUsd)}` : ''}`
      }
    >
      <svg viewBox="0 0 14 14" className="h-3 w-3 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 5.5h8M3 8.5h8M5.5 3 4.5 11M9.5 3l-1 8" />
      </svg>
      <span className="text-[var(--caui-fg)]">
        {formatTokens(safeUsed)}
        {limit !== undefined && <span className="text-[var(--caui-fg-subtle)]"> / {formatTokens(limit)}</span>}
      </span>

      {!compact && limit !== undefined && (
        <span className="h-1 w-12 overflow-hidden rounded-full bg-[color-mix(in_srgb,currentColor_22%,transparent)]" aria-hidden="true">
          <span className={cx('block h-full rounded-full transition-[width] motion-reduce:transition-none', barColor)} style={{ width: `${pct}%` }} />
        </span>
      )}

      {limit !== undefined && (
        <span className="text-[10px] opacity-80">{over ? 'over limit' : `${pct}%`}</span>
      )}
      {costUsd !== undefined && (
        <span className="border-l border-current/20 pl-2 text-[var(--caui-fg-muted)]">{formatCost(costUsd)}</span>
      )}
    </div>
  );
}

TokenCounterBadge.displayName = 'TokenCounterBadge';
export default TokenCounterBadge;

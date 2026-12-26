import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface ThinkingIndicatorProps {
  label?: string;
  /** Optional list of steps; the last item is shown as the current step. */
  steps?: string[];
  /** Show an elapsed timer (default true). */
  showElapsed?: boolean;
  /** Timestamp (ms) when thinking started; defaults to mount time. */
  startedAt?: number;
  className?: string;
}

function formatElapsed(ms: number): string {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  if (seconds < 60) return `${seconds}s`;
  return `${Math.floor(seconds / 60)}m ${String(seconds % 60).padStart(2, '0')}s`;
}

/**
 * Thinking Indicator — three-dot typing pulse with an optional step label and elapsed timer.
 */
export function ThinkingIndicator({
  label = 'Thinking',
  steps,
  showElapsed = true,
  startedAt,
  className,
}: ThinkingIndicatorProps) {
  const startRef = React.useRef<number>(startedAt ?? Date.now());
  const [now, setNow] = React.useState<number>(() => Date.now());
  const currentStep = steps && steps.length > 0 ? steps[steps.length - 1] : null;

  React.useEffect(() => {
    if (!showElapsed) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [showElapsed]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cx(
        'inline-flex items-center gap-2.5 rounded-full border border-[var(--caui-border)] bg-[var(--caui-surface)] px-3 py-1.5 text-[13px] text-[var(--caui-fg-muted)] shadow-[var(--caui-shadow-sm)]',
        className,
      )}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="caui-dot h-1.5 w-1.5 rounded-full bg-[var(--caui-fg-muted)] motion-reduce:animate-none"
            style={{ animationDelay: `${index * 0.16}s` }}
          />
        ))}
      </span>
      <span className="font-medium text-[var(--caui-fg)]">{label}</span>
      {currentStep && <span className="text-[var(--caui-fg-subtle)]">· {currentStep}</span>}
      {showElapsed && (
        <span className="font-[var(--caui-font-mono)] text-[11px] tabular-nums text-[var(--caui-fg-subtle)]">
          {formatElapsed(now - startRef.current)}
        </span>
      )}
    </div>
  );
}

ThinkingIndicator.displayName = 'ThinkingIndicator';
export default ThinkingIndicator;

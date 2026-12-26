function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface StreamingCursorProps {
  /** When false the caret renders solid (paused); when true it blinks. */
  active?: boolean;
  /** Screen-reader status text while streaming. */
  label?: string;
  className?: string;
}

/**
 * Streaming Cursor — the blinking caret that sits at the end of a token stream.
 * Respects prefers-reduced-motion (the .caui-caret keyframe is disabled in the theme CSS).
 */
export function StreamingCursor({ active = true, label = 'Streaming response', className }: StreamingCursorProps) {
  return (
    <span className={cx('inline-flex items-center', className)}>
      <span
        aria-hidden="true"
        className={cx(
          'inline-block h-[1.05em] w-[2px] translate-y-[0.16em] rounded-full bg-[var(--caui-accent)] motion-reduce:animate-none',
          active ? 'caui-caret' : 'opacity-100',
        )}
      />
      {active && (
        <span role="status" aria-live="polite" className="sr-only">
          {label}
        </span>
      )}
    </span>
  );
}

export interface StreamingSkeletonProps {
  /** Number of placeholder lines (default 3). */
  lines?: number;
  /** Show a small avatar dot on the left. */
  withAvatar?: boolean;
  className?: string;
  'aria-label'?: string;
}

/**
 * Streaming Skeleton — shimmering placeholder lines shown while the first tokens are still in flight.
 */
export function StreamingSkeleton({ lines = 3, withAvatar = false, className, ...rest }: StreamingSkeletonProps) {
  const widths = ['92%', '78%', '64%', '85%', '58%', '72%'];
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={rest['aria-label'] ?? 'Generating response'}
      className={cx('flex w-full max-w-[560px] gap-3', className)}
    >
      {withAvatar && <span aria-hidden="true" className="caui-skeleton mt-1 h-8 w-8 shrink-0 rounded-full" />}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {Array.from({ length: Math.max(1, lines) }).map((_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="caui-skeleton block h-3 rounded-full"
            style={{ width: widths[index % widths.length] }}
          />
        ))}
      </div>
    </div>
  );
}

StreamingCursor.displayName = 'StreamingCursor';
StreamingSkeleton.displayName = 'StreamingSkeleton';
export default StreamingCursor;

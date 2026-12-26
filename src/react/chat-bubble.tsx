import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export type ChatRole = 'user' | 'assistant' | 'system';

export interface ChatBubbleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'role' | 'onCopy'> {
  role: ChatRole;
  /** Name shown in the header (defaults to You / Assistant). */
  name?: string;
  /** Custom avatar node. Defaults to a monogram. */
  avatar?: React.ReactNode;
  timestamp?: string;
  /** Shows a blinking caret after the content while text is still arriving. */
  streaming?: boolean;
  /** Render extra action buttons beside Copy. */
  actions?: React.ReactNode;
  showCopy?: boolean;
  onCopy?: (text: string) => void;
  children?: React.ReactNode;
}

function plainText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(plainText).join('');
  return '';
}

/**
 * Chat Bubble — user / assistant / system message with monogram avatar, timestamp, copy action and streaming caret.
 */
export function ChatBubble({
  role,
  name,
  avatar,
  timestamp,
  streaming = false,
  actions,
  showCopy = true,
  onCopy,
  children,
  className,
  ...rest
}: ChatBubbleProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const label = name ?? (role === 'user' ? 'You' : role === 'assistant' ? 'Assistant' : 'System');
  const isUser = role === 'user';
  const isSystem = role === 'system';

  const copy = async () => {
    const text = plainText(children);
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      /* clipboard may be blocked — still flip the label so the button gives feedback */
    }
    onCopy?.(text);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      {...rest}
      data-role={role}
      className={cx(
        'group flex w-full gap-3',
        isUser && 'flex-row-reverse',
        isSystem && 'opacity-80',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cx(
          'mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[11px] font-semibold',
          isUser
            ? 'border-[var(--caui-border-strong)] bg-[var(--caui-surface-2)] text-[var(--caui-fg)]'
            : 'border-[var(--caui-border)] bg-[var(--caui-accent)] text-[var(--caui-accent-fg)]',
        )}
      >
        {avatar ?? (isUser ? 'You'.slice(0, 2) : isSystem ? 'SYS' : 'AI')}
      </div>

      <div className={cx('flex min-w-0 max-w-[min(720px,88%)] flex-col gap-1', isUser && 'items-end')}>
        <div className="flex items-center gap-2 px-0.5 text-[11px] text-[var(--caui-fg-subtle)]">
          <span className="font-medium text-[var(--caui-fg-muted)]">{label}</span>
          {timestamp && <span className="font-[var(--caui-font-mono)] tabular-nums">{timestamp}</span>}
        </div>

        <div
          className={cx(
            'rounded-[var(--caui-radius-lg)] border px-4 py-2.5 text-[14.5px] leading-relaxed whitespace-pre-wrap break-words',
            isUser
              ? 'rounded-tr-[var(--caui-radius-sm)] border-[var(--caui-border-strong)] bg-[var(--caui-surface-2)] text-[var(--caui-fg)]'
              : isSystem
                ? 'border-dashed border-[var(--caui-border)] bg-transparent font-[var(--caui-font-mono)] text-[12.5px] text-[var(--caui-fg-muted)]'
                : 'rounded-tl-[var(--caui-radius-sm)] border-[var(--caui-border)] bg-[var(--caui-surface)] text-[var(--caui-fg)] shadow-[var(--caui-shadow-sm)]',
          )}
        >
          {children}
          {streaming && (
            <span
              className="caui-caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] rounded-full bg-[var(--caui-fg)] align-baseline"
              aria-hidden="true"
            />
          )}
          {streaming && <span className="sr-only" role="status">Assistant is typing</span>}
        </div>

        {(showCopy || actions) && (
          <div className={cx('flex items-center gap-1 opacity-70 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none', isUser && 'flex-row-reverse')}>
            {showCopy && (
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-6 items-center gap-1 rounded-[var(--caui-radius-sm)] px-1.5 text-[11px] text-[var(--caui-fg-subtle)] transition-colors hover:bg-[var(--caui-surface-2)] hover:text-[var(--caui-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caui-ring)] motion-reduce:transition-none"
                aria-label={copied ? 'Copied message' : 'Copy message'}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

ChatBubble.displayName = 'ChatBubble';
export default ChatBubble;

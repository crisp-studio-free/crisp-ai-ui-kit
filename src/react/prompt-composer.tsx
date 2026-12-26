import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface PromptAttachment {
  id: string;
  name: string;
  size?: number;
  kind?: string;
}

export interface PromptComposerProps {
  /** Controlled value. Leave undefined to let the composer manage its own text. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called by the Send button, Cmd/Ctrl+Enter, or the form submit. */
  onSubmit?: (payload: { text: string; attachments: PromptAttachment[] }) => void;
  attachments?: PromptAttachment[];
  onAttachmentsChange?: (next: PromptAttachment[]) => void;
  placeholder?: string;
  maxLength?: number;
  /** Disables typing and sending. */
  disabled?: boolean;
  /** Shows a stop-style busy state; typing stays enabled. */
  busy?: boolean;
  hint?: string;
  className?: string;
}

function formatBytes(size?: number): string | null {
  if (typeof size !== 'number' || !Number.isFinite(size) || size <= 0) return null;
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(0)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function newId(): string {
  try {
    return globalThis.crypto?.randomUUID?.() ?? `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  } catch {
    return `att-${Date.now()}`;
  }
}

/**
 * Prompt Composer — auto-growing prompt box with Cmd/Ctrl+Enter submit and removable attachment chips.
 * Auto-height tracks the textarea content between 1 and 10 lines.
 */
export function PromptComposer({
  value,
  defaultValue = '',
  onValueChange,
  onSubmit,
  attachments,
  onAttachmentsChange,
  placeholder = 'Ask anything…',
  maxLength = 8000,
  disabled = false,
  busy = false,
  hint,
  className,
}: PromptComposerProps) {
  const controlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const text = controlled ? value : inner;
  const [innerAttachments, setInnerAttachments] = React.useState<PromptAttachment[]>([]);
  const files = attachments ?? innerAttachments;
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const reactId = React.useId();
  const hintId = `${reactId}-hint`;

  const setText = (next: string) => {
    if (!controlled) setInner(next);
    onValueChange?.(next);
  };

  const setFiles = (next: PromptAttachment[]) => {
    if (!attachments) setInnerAttachments(next);
    onAttachmentsChange?.(next);
  };

  React.useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const next = Math.min(Math.max(el.scrollHeight, 44), 220);
    el.style.height = `${next}px`;
  }, [text]);

  const canSend = !disabled && text.trim().length > 0;
  const submit = () => {
    if (!canSend) return;
    onSubmit?.({ text: text.trim(), attachments: files.slice() });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      submit();
      return;
    }
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  const onPickFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.target.files ?? []).map<PromptAttachment>((file) => ({
      id: newId(),
      name: file.name,
      size: file.size,
      kind: file.type.split('/')[0] || 'file',
    }));
    if (picked.length) setFiles([...files, ...picked]);
    event.target.value = '';
  };

  const removeFile = (id: string) => setFiles(files.filter((file) => file.id !== id));
  const nearLimit = text.length >= maxLength * 0.9;

  return (
    <form
      className={cx(
        'group flex w-full flex-col gap-2 rounded-[var(--caui-radius-xl)] border border-[var(--caui-border)] bg-[var(--caui-surface)] p-3 text-[var(--caui-fg)] shadow-[var(--caui-shadow-sm)] transition-colors focus-within:border-[var(--caui-border-strong)] motion-reduce:transition-none',
        disabled && 'opacity-60',
        className,
      )}
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      aria-disabled={disabled || undefined}
    >
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Attachments">
          {files.map((file) => {
            const size = formatBytes(file.size);
            return (
              <li
                key={file.id}
                className="inline-flex max-w-[220px] items-center gap-1.5 rounded-[var(--caui-radius-sm)] border border-[var(--caui-border)] bg-[var(--caui-surface-2)] px-2 py-1 text-xs text-[var(--caui-fg-muted)]"
              >
                <span className="truncate" title={file.name}>
                  {file.name}
                </span>
                {size && <span className="shrink-0 font-[var(--caui-font-mono)] text-[10px] text-[var(--caui-fg-subtle)]">{size}</span>}
                <button
                  type="button"
                  onClick={() => removeFile(file.id)}
                  disabled={disabled}
                  aria-label={`Remove ${file.name}`}
                  className="ml-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full text-[var(--caui-fg-subtle)] hover:bg-[var(--caui-surface-3)] hover:text-[var(--caui-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caui-ring)]"
                >
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                    <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <label htmlFor={`${reactId}-input`} className="sr-only">
        Prompt
      </label>
      <textarea
        id={`${reactId}-input`}
        ref={textareaRef}
        rows={1}
        value={text}
        maxLength={maxLength}
        disabled={disabled}
        placeholder={placeholder}
        aria-describedby={hint || hintId ? hintId : undefined}
        onChange={(event) => setText(event.target.value.slice(0, maxLength))}
        onKeyDown={onKeyDown}
        className="max-h-[220px] min-h-[44px] w-full resize-none bg-transparent px-1 text-[15px] leading-6 text-[var(--caui-fg)] placeholder:text-[var(--caui-fg-subtle)] focus:outline-none"
      />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <input ref={fileInputRef} type="file" multiple hidden onChange={onPickFiles} />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            aria-label="Attach files"
            className="grid h-8 w-8 place-items-center rounded-[var(--caui-radius-sm)] text-[var(--caui-fg-muted)] transition-colors hover:bg-[var(--caui-surface-2)] hover:text-[var(--caui-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caui-ring)] motion-reduce:transition-none"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </button>
          <span id={hintId} className="text-[11px] text-[var(--caui-fg-subtle)]">
            {hint ?? '↵ to send · Shift+↵ for a new line'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {maxLength <= 8000 && (
            <span
              className={cx(
                'font-[var(--caui-font-mono)] text-[11px] tabular-nums',
                nearLimit ? 'text-[var(--caui-warning)]' : 'text-[var(--caui-fg-subtle)]',
              )}
              aria-label={`${text.length} of ${maxLength} characters`}
            >
              {text.length}/{maxLength}
            </span>
          )}
          <button
            type="submit"
            disabled={!canSend}
            aria-label={busy ? 'Send message while response is streaming' : 'Send prompt'}
            className="inline-flex h-8 items-center gap-1.5 rounded-[var(--caui-radius-md)] bg-[var(--caui-accent)] px-3 text-xs font-semibold text-[var(--caui-accent-fg)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caui-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--caui-surface)] disabled:cursor-not-allowed disabled:opacity-35 motion-reduce:transition-none"
          >
            {busy ? 'Send' : 'Send'}
            <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 11.5V2.5M3.5 6 7 2.5 10.5 6" />
            </svg>
          </button>
        </div>
      </div>
    </form>
  );
}

PromptComposer.displayName = 'PromptComposer';
export default PromptComposer;

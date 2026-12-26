import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface PromptSuggestion {
  id?: string;
  /** Card title, e.g. "Summarize a document". */
  label: string;
  /** The prompt text sent when the card is clicked. Defaults to label. */
  prompt?: string;
}

export interface EmptyStateSuggestionsProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  suggestions: Array<PromptSuggestion | string>;
  /** Columns on wide screens (default 2). */
  columns?: 1 | 2 | 3;
  onSelect?: (prompt: string, suggestion: PromptSuggestion) => void;
  className?: string;
}

/**
 * Empty State Suggestions — the first-screen starter prompts for a new conversation.
 */
export function EmptyStateSuggestions({
  title = 'What should we work on?',
  description = 'Start with a suggestion or type your own prompt below.',
  icon,
  suggestions,
  columns = 2,
  onSelect,
  className,
}: EmptyStateSuggestionsProps) {
  const items = suggestions.map<PromptSuggestion>((item) =>
    typeof item === 'string' ? { label: item, prompt: item } : item,
  );

  return (
    <section
      aria-label={title}
      className={cx(
        'mx-auto flex w-full max-w-[720px] flex-col items-center rounded-[var(--caui-radius-xl)] border border-[var(--caui-border)] bg-[var(--caui-surface)] px-6 py-8 text-center text-[var(--caui-fg)]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="mb-4 grid h-11 w-11 place-items-center rounded-[var(--caui-radius-md)] border border-[var(--caui-border)] bg-[var(--caui-surface-2)] text-[var(--caui-fg-muted)]"
      >
        {icon ?? (
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h7A2.5 2.5 0 0 1 16 6.5v4A2.5 2.5 0 0 1 13.5 13H9l-3.5 3v-3A2.5 2.5 0 0 1 4 10.5z" />
            <path d="M7.5 8.5h5M7.5 10.8h3" />
          </svg>
        )}
      </div>
      <h2 className="text-balance text-lg font-semibold tracking-[-0.01em]">{title}</h2>
      {description && <p className="mt-1.5 max-w-[480px] text-sm leading-relaxed text-[var(--caui-fg-muted)]">{description}</p>}

      <ul
        className={cx(
          'mt-6 grid w-full gap-2 text-left',
          columns === 1 ? 'grid-cols-1' : columns === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2',
        )}
      >
        {items.map((item, index) => {
          const prompt = item.prompt ?? item.label;
          return (
            <li key={item.id ?? `${item.label}-${index}`}>
              <button
                type="button"
                onClick={() => onSelect?.(prompt, item)}
                className="group flex h-full w-full items-start gap-2.5 rounded-[var(--caui-radius-md)] border border-[var(--caui-border)] bg-[var(--caui-surface-2)] px-3.5 py-3 text-left text-sm text-[var(--caui-fg-muted)] transition-colors hover:border-[var(--caui-border-strong)] hover:text-[var(--caui-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caui-ring)] motion-reduce:transition-none"
              >
                <span className="mt-0.5 text-[var(--caui-fg-subtle)] transition-colors group-hover:text-[var(--caui-fg)] motion-reduce:transition-none" aria-hidden="true">
                  <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 11 11 3M5 3h6v6" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-[var(--caui-fg)]">{item.label}</span>
                  {item.prompt && item.prompt !== item.label && (
                    <span className="mt-0.5 line-clamp-2 block text-[12px] leading-snug text-[var(--caui-fg-subtle)]">{item.prompt}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

EmptyStateSuggestions.displayName = 'EmptyStateSuggestions';
export default EmptyStateSuggestions;

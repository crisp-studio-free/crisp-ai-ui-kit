import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface ModelOption {
  id: string;
  name: string;
  provider?: string;
  /** Context window in tokens. */
  contextWindow: number;
  /** USD per 1M input tokens. */
  inputCostPerMillion: number;
  /** USD per 1M output tokens. */
  outputCostPerMillion: number;
  /** Optional short note, e.g. "Fastest" or "Best for code". */
  note?: string;
  disabled?: boolean;
}

export const DEFAULT_MODELS: ModelOption[] = [
  { id: 'nova-mini', name: 'Nova Mini', provider: 'Nova', contextWindow: 128_000, inputCostPerMillion: 0.15, outputCostPerMillion: 0.6, note: 'Fast & cheap' },
  { id: 'nova-pro', name: 'Nova Pro', provider: 'Nova', contextWindow: 200_000, inputCostPerMillion: 3, outputCostPerMillion: 15, note: 'Balanced' },
  { id: 'atlas-2', name: 'Atlas 2', provider: 'Atlas', contextWindow: 1_000_000, inputCostPerMillion: 5, outputCostPerMillion: 20, note: 'Long context' },
  { id: 'lumen-32k', name: 'Lumen 32K', provider: 'Local', contextWindow: 32_768, inputCostPerMillion: 0, outputCostPerMillion: 0, note: 'Runs locally' },
];

export interface ModelSelectorProps {
  models?: ModelOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (model: ModelOption) => void;
  label?: string;
  disabled?: boolean;
  /** Show the per-1M-token price inside each row (default true). */
  showCost?: boolean;
  className?: string;
}

export function formatContextWindow(tokens: number): string {
  if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(tokens % 1_000_000 === 0 ? 0 : 1)}M ctx`;
  if (tokens >= 1000) return `${Math.round(tokens / 1000)}K ctx`;
  return `${tokens} ctx`;
}

function formatPrice(usd: number): string {
  if (usd === 0) return 'free';
  const digits = usd < 0.1 ? 2 : usd % 1 === 0 ? 0 : 2;
  return `$${usd.toFixed(digits)}`;
}

/**
 * Model Selector — a button + listbox showing each model's context window and token cost badges.
 * Keyboard: Enter/Space/ArrowDown to open, Arrow keys to move, Enter to pick, Escape to close.
 */
export function ModelSelector({
  models = DEFAULT_MODELS,
  value,
  defaultValue,
  onValueChange,
  label = 'Model',
  disabled = false,
  showCost = true,
  className,
}: ModelSelectorProps) {
  const controlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? models[0]?.id ?? '');
  const selectedId = controlled ? value : inner;
  const selected = models.find((m) => m.id === selectedId) ?? models[0];
  const [open, setOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const listId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const choose = (model: ModelOption) => {
    if (model.disabled) return;
    if (!controlled) setInner(model.id);
    onValueChange?.(model);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const openAt = (index: number) => {
    setActiveIndex(index);
    setOpen(true);
  };

  const onButtonKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const current = Math.max(0, models.findIndex((m) => m.id === selected?.id));
      openAt(current);
    }
  };

  const onListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((i) => (i + 1) % Math.max(1, models.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) => (i - 1 + models.length) % Math.max(1, models.length));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(models.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const model = models[activeIndex];
      if (model) choose(model);
    }
  };

  if (!selected) return null;

  return (
    <div ref={rootRef} className={cx('relative w-full max-w-[340px] text-[var(--caui-fg)]', className)}>
      <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--caui-fg-subtle)]">{label}</span>
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? setOpen(false) : openAt(Math.max(0, models.findIndex((m) => m.id === selected.id))))}
        onKeyDown={onButtonKeyDown}
        className="flex w-full items-center justify-between gap-3 rounded-[var(--caui-radius-md)] border border-[var(--caui-border)] bg-[var(--caui-surface)] px-3 py-2 text-left shadow-[var(--caui-shadow-sm)] transition-colors hover:border-[var(--caui-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caui-ring)] disabled:opacity-50 motion-reduce:transition-none"
      >
        <span className="min-w-0">
          <span className="flex items-center gap-2">
            <span className="truncate text-sm font-semibold">{selected.name}</span>
            {selected.provider && (
              <span className="rounded-[var(--caui-radius-sm)] bg-[var(--caui-surface-2)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--caui-fg-muted)]">
                {selected.provider}
              </span>
            )}
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-[var(--caui-radius-sm)] border border-[var(--caui-border)] px-1.5 py-0.5 font-[var(--caui-font-mono)] text-[10.5px] text-[var(--caui-fg-muted)]">
              {formatContextWindow(selected.contextWindow)}
            </span>
            {showCost && (
              <span className="inline-flex items-center rounded-[var(--caui-radius-sm)] border border-[var(--caui-border)] px-1.5 py-0.5 font-[var(--caui-font-mono)] text-[10.5px] text-[var(--caui-fg-muted)]">
                {formatPrice(selected.inputCostPerMillion)} in / {formatPrice(selected.outputCostPerMillion)} out · 1M
              </span>
            )}
          </span>
        </span>
        <svg viewBox="0 0 12 12" className={cx('h-3 w-3 shrink-0 text-[var(--caui-fg-subtle)] transition-transform motion-reduce:transition-none', open && 'rotate-180')} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label={label}
          aria-activedescendant={`${listId}-opt-${activeIndex}`}
          tabIndex={-1}
          onKeyDown={onListKeyDown}
          ref={(node) => node?.focus()}
          className="absolute z-50 mt-1.5 w-full overflow-hidden rounded-[var(--caui-radius-md)] border border-[var(--caui-border-strong)] bg-[var(--caui-surface)] p-1 shadow-[var(--caui-shadow-md)] focus:outline-none"
        >
          {models.map((model, index) => {
            const isSelected = model.id === selected.id;
            const isActive = index === activeIndex;
            return (
              <div
                key={model.id}
                id={`${listId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={model.disabled || undefined}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(model)}
                className={cx(
                  'flex cursor-pointer items-start justify-between gap-2 rounded-[var(--caui-radius-sm)] px-2.5 py-2 text-sm transition-colors motion-reduce:transition-none',
                  isActive && 'bg-[var(--caui-surface-2)]',
                  isSelected ? 'text-[var(--caui-fg)]' : 'text-[var(--caui-fg-muted)]',
                  model.disabled && 'cursor-not-allowed opacity-40',
                )}
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate font-medium">{model.name}</span>
                    {model.provider && <span className="text-[10.5px] text-[var(--caui-fg-subtle)]">{model.provider}</span>}
                    {isSelected && (
                      <svg viewBox="0 0 12 12" className="h-3 w-3 text-[var(--caui-fg)]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2.5 6.2 5 8.6l4.5-5" />
                      </svg>
                    )}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[var(--caui-fg-subtle)]">
                    {formatContextWindow(model.contextWindow)}
                    {showCost && ` · ${formatPrice(model.inputCostPerMillion)} / ${formatPrice(model.outputCostPerMillion)} per 1M`}
                    {model.note ? ` · ${model.note}` : ''}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

ModelSelector.displayName = 'ModelSelector';
export default ModelSelector;

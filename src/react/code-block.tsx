import * as React from 'react';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface CodeBlockProps {
  code: string;
  /** Language label shown in the header, e.g. "tsx", "bash", "json". */
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  /** Max body height in px before scrolling (default 360). */
  maxHeight?: number;
  copyable?: boolean;
  wrap?: boolean;
  onCopy?: (code: string) => void;
  className?: string;
}

/**
 * Code Block — monospace code panel with a language label, optional line numbers and one-click copy.
 */
export function CodeBlock({
  code,
  language = 'text',
  filename,
  showLineNumbers = false,
  maxHeight = 360,
  copyable = true,
  wrap = false,
  onCopy,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const trimmed = code.replace(/\n$/, '');
  const lines = trimmed.split('\n');

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      const area = document.createElement('textarea');
      area.value = code;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignore */
      }
      area.remove();
    }
    onCopy?.(code);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <figure
      className={cx(
        'overflow-hidden rounded-[var(--caui-radius-lg)] border border-[var(--caui-border)] bg-[var(--caui-code-bg)] text-[#e6e9ef] shadow-[var(--caui-shadow-sm)]',
        className,
      )}
    >
      <figcaption className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2">
        <span className="flex min-w-0 items-center gap-2 font-[var(--caui-font-mono)] text-[11px] text-[#9aa1b0]">
          <span className="rounded-[var(--caui-radius-sm)] border border-white/10 bg-white/5 px-1.5 py-0.5 uppercase tracking-[0.08em] text-[#c9ced8]">
            {language}
          </span>
          {filename && <span className="truncate text-[#9aa1b0]">{filename}</span>}
        </span>
        {copyable && (
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[var(--caui-radius-sm)] border border-white/10 bg-white/5 px-2 text-[11px] text-[#c9ced8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--caui-ring)] motion-reduce:transition-none"
            aria-label={copied ? 'Code copied' : 'Copy code'}
          >
            {copied ? (
              <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 6.2 5 8.6l4.5-5" />
              </svg>
            ) : (
              <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="6" height="6" rx="1.2" />
                <path d="M8 4V3.2A1.2 1.2 0 0 0 6.8 2H3.2A1.2 1.2 0 0 0 2 3.2v3.6A1.2 1.2 0 0 0 3.2 8H4" />
              </svg>
            )}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}
      </figcaption>

      <div className="overflow-auto" style={{ maxHeight }}>
        <pre className={cx('m-0 px-3.5 py-3 font-[var(--caui-font-mono)] text-[12.5px] leading-[1.65]', wrap && 'whitespace-pre-wrap break-words')}>
          <code>
            {showLineNumbers
              ? lines.map((line, index) => (
                  <span key={index} className="grid grid-cols-[2.6em_1fr]">
                    <span aria-hidden="true" className="select-none pr-3 text-right text-[#5b6270]">
                      {index + 1}
                    </span>
                    <span className="min-w-0 whitespace-pre">{line || ' '}</span>
                  </span>
                ))
              : trimmed}
          </code>
        </pre>
      </div>
    </figure>
  );
}

CodeBlock.displayName = 'CodeBlock';
export default CodeBlock;

# Crisp AI UI Kit

**24 React + TypeScript + Tailwind/shadcn components for AI chat and agent apps.** Prompt composer, chat bubbles, model selector, tool call trace, agent approval cards, context meter, cost bars, RAG cards, evals and more — with typed props, ARIA, keyboard support, dark + light tokens and `prefers-reduced-motion` handled.

![Crisp AI UI Kit live demo — all 24 components, interactive](assets/demo-desktop.png)

This repository is the **Free tier**: the **8 free components**, the `--caui-*` theme tokens and the 8 free shadcn registry items. The other 16 components, the CLI and the local MCP server ship in the **Pro** package — a one-time **US$39** lifetime license that unlocks all 24.

## Try it → Live demo → Pro ($39)

| Step | Where | What you get |
| --- | --- | --- |
| 1. Free — this repository | [`src/react/`](src/react) · [`registry/`](registry) · [Quick start](#quick-start) | 8 components, `--caui-*` theme tokens, 8 shadcn registry items. No sign-up, no key. |
| 2. Live demo | [Open the interactive demo](https://crisp-studio-hub.pages.dev/crisp-ai-ui-kit/demo/?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit) | All 24 components, every one interactive, in the browser |
| 3. Product page | [crisp-studio-hub.pages.dev/p/crisp-ai-ui-kit/](https://crisp-studio-hub.pages.dev/p/crisp-ai-ui-kit/?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit) | Full contents, requirements, licence and refund terms |
| 4. Pro — US$39 one-time | [Buy on Polar](https://buy.polar.sh/polar_cl_11xL1kXoXPOaPIRl9XgSWesez7ftn9UvzSMyp2EtnVJ?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit) · [Buy on Gumroad](https://8563461999652.gumroad.com/l/crisp-ai-ui-kit?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit) | All 24 components, 24-item registry, CLI and local MCP server (ZIP) |

- **Buying on Polar** ($39) gives you a `CAUI-` licence key — activate on up to 5 devices, self-serve deactivation in the Polar customer portal — and the ZIP is in your Polar receipt and customer portal.
- **Buying on Gumroad** ($39) gives you the full edition as one unlocked ZIP: no licence key, no activation, no network call.
- **Support:** a27685608@gmail.com · [CS Crisp Studio store](https://crisp-studio-hub.pages.dev/?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit) · [Product card image](assets/card.png)

**Quick start (free, 3 steps)**

1. Copy the free components you need from `src/react/` into `components/crisp-ai-ui/` — or serve `registry/` from a static host and run `npx shadcn@latest add <registry-base-url>/prompt-composer.json`.
2. Import the tokens once: `@import "./caui-theme.css";` (from `src/theme/caui-theme.css`).
3. `import { PromptComposer, ChatBubble } from '@/components/crisp-ai-ui';`

Full examples and the component list are under [Quick start](#quick-start) below.

---

## What is in this repository

| Path | What it is |
|---|---|
| `src/react/*.tsx` | The 8 free components — self-contained, the only import is `react` |
| `src/react/index.ts` | Barrel export for the 8 free components |
| `src/theme/caui-theme.css` | Anodized Titanium `--caui-*` tokens (dark + light) and the shared motion keyframes |
| `registry/ui/<slug>.json` | shadcn registry items for the 8 free components (source embedded in `files[0].content`, tokens in `cssVars`, motion in `css`) |
| `registry/registry.json` | shadcn registry index for the 8 free items |
| `assets/` | Product card and desktop preview screenshots |
| `LICENSE` · `CHANGELOG.md` | License terms and release notes |

## Quick start

### 1. Use a registry item

Each free component is a shadcn-compatible registry item. Copy the source out of `registry/ui/<slug>.json` (`files[0].content`) into `components/crisp-ai-ui/<slug>.tsx`, or serve this `registry/` folder from any static host and add a component:

```bash
npx shadcn@latest add <registry-base-url>/prompt-composer.json
```

The item ships the component source in `files[0].content`, targets `components/crisp-ai-ui/<slug>.tsx`, and carries the `--caui-*` tokens in `cssVars` plus the shared motion CSS in `css`.

Or import the theme once:

```css
/* app/globals.css */
@import "./caui-theme.css"; /* src/theme/caui-theme.css */
```

### 2. Import from source

```tsx
import { PromptComposer, ChatBubble, ModelSelector, TokenCounterBadge } from '@/components/crisp-ai-ui';
```

## Pro — US$39 one-time

Pro is one ZIP, from [Polar](https://buy.polar.sh/polar_cl_11xL1kXoXPOaPIRl9XgSWesez7ftn9UvzSMyp2EtnVJ?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit) (with a `CAUI-` licence key) or [Gumroad](https://8563461999652.gumroad.com/l/crisp-ai-ui-kit?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit) (unlocked, no licence key). It adds:

- all **24** components (the 8 free + 16 Pro) as TSX source with typed props
- the full **shadcn registry** (24 items + `registry.json`)
- the **CLI** `bin/crisp-ai-ui.mjs` — `list`, `search`, `add <name…>` (`free`, `all`, `--out`, `--force`, `--theme`), local copy, no network
- the **local MCP server** `mcp/server.mjs` — one bundled stdio server, zero runtime dependencies, Node 18+

### Local MCP server (Pro package)

After you get the Pro ZIP, one line registers the bundled stdio server for Claude Code (the same command works in any MCP client that accepts a stdio command):

```bash
claude mcp add crisp-ai-ui -- node /absolute/path/to/crisp-ai-ui-kit/mcp/server.mjs
```

With the Polar licence key (the Gumroad ZIP is unlocked and needs none), activate it on this device:

```bash
node mcp/server.mjs --activate CAUI-XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
node mcp/server.mjs --status       # show tier, license and checkout URL
node mcp/server.mjs --deactivate   # release this device's activation
```

Set `CRISP_AI_UI_LICENSE_KEY=CAUI-...` in the MCP client's `env` instead if you prefer environment-based activation. Without a key the server runs in Free tier and returns the 8 free components; Pro components come back as `{"error":"pro_required","pro":{"checkout_url":"..."}}`.

**MCP tools**

| Tool | What it returns |
|---|---|
| `search_components` | Keyword / category / tier search across the 24 components. Free lists the 8 free ones and reports `locked_matches`. |
| `get_component` | One component as `tsx` (default), `registry` (full shadcn item with `cssVars`) or `meta` (props + usage). Free: 8 components. Pro: all 24. |
| `list_categories` | The 6 categories with counts, free/Pro breakdown and component names (locked flags for Free). |
| `get_shadcn_install` | A shadcn registry item for one component, or the registry manifest + install instructions when called without a name. |

**Example tool call**

```json
{ "name": "get_component", "arguments": { "name": "tool-call-trace-card", "format": "tsx" } }
```

**Environment variables**

| Variable | Purpose |
|---|---|
| `CRISP_AI_UI_LICENSE_KEY` (or `CRISP_AI_UI_MCP_LICENSE_KEY`) | Polar license key that unlocks Pro |
| `CRISP_AI_UI_MCP_HOME` | Folder for `license.json` (default `~/.crisp-ai-ui-kit`) |
| `CRISP_AI_UI_MCP_OFFLINE=1` | Never call the license server; use the cached license within its 7-day grace |

License checks use Polar's public license-key API (`activate` → `validate`), cache the result for 24 hours and keep working offline for up to 7 days. Nothing else leaves your machine. The MCP server and CLI are **not** part of this repository — they are included in the Pro download.

---

## Free vs Pro

| | Free (this repo) | Pro — US$39 one-time |
|---|---|---|
| Components | 8 | **All 24** (8 free + 16 Pro) |
| Source TSX + typed props | ✅ | ✅ |
| shadcn registry | 8 items | 24 items + `registry.json` |
| CLI (`list`, `search`, `add`) | — | all 24 |
| MCP server (4 tools) | — | all 24 |
| Dark + light tokens, ARIA, reduced motion | ✅ | ✅ |
| Devices per license key | — | 5 (self-serve deactivation) |

**The 8 free components (in this repo):** Prompt Composer · Chat Bubble · Model Selector · Code Block · Streaming Cursor & Skeleton · Empty State Suggestions · Thinking Indicator · Token Counter Badge

**Pro adds:** Tool Call Trace Card · Agent Approval Card · Multi-Step Plan Timeline · Citation Chip & Source Drawer · Context Window Meter · Prompt Template Library Drawer · Cost Breakdown Mini-Bar · Inline Diff Viewer · Voice Waveform Input Bar · System Prompt Switcher · RAG Chunk Relevance Card · Rate Limit / Retry Banner · Eval Comparison Matrix · Guardrail Warning Callout · Conversation Fork / Branch Pill · Export Markdown / JSON Menu

---

## Components (24)

| Component | Export | Category | Tier |
|---|---|---|---|
| `prompt-composer` | PromptComposer | Input & Prompts | Free |
| `chat-bubble` | ChatBubble | Conversation | Free |
| `model-selector` | ModelSelector | Models & Cost | Free |
| `code-block` | CodeBlock | Output & Status | Free |
| `streaming-cursor` | StreamingCursor + StreamingSkeleton | Conversation | Free |
| `empty-state-suggestions` | EmptyStateSuggestions | Conversation | Free |
| `thinking-indicator` | ThinkingIndicator | Output & Status | Free |
| `token-counter-badge` | TokenCounterBadge | Models & Cost | Free |
| `tool-call-trace-card` | ToolCallTraceCard | Agents & Tooling | Pro |
| `agent-approval-card` | AgentApprovalCard | Agents & Tooling | Pro |
| `plan-timeline` | PlanTimeline | Agents & Tooling | Pro |
| `citation-chip` | CitationChip + SourceDrawer | Retrieval & Quality | Pro |
| `context-window-meter` | ContextWindowMeter | Models & Cost | Pro |
| `prompt-template-drawer` | PromptTemplateDrawer | Input & Prompts | Pro |
| `cost-breakdown-bar` | CostBreakdownBar | Models & Cost | Pro |
| `inline-diff-viewer` | InlineDiffViewer | Retrieval & Quality | Pro |
| `voice-waveform-input-bar` | VoiceWaveformInputBar | Input & Prompts | Pro |
| `system-prompt-switcher` | SystemPromptSwitcher | Input & Prompts | Pro |
| `rag-chunk-card` | RagChunkCard | Retrieval & Quality | Pro |
| `rate-limit-banner` | RateLimitBanner | Output & Status | Pro |
| `eval-comparison-matrix` | EvalComparisonMatrix | Retrieval & Quality | Pro |
| `guardrail-callout` | GuardrailCallout | Agents & Tooling | Pro |
| `conversation-branch-pill` | ConversationBranchPill | Conversation | Pro |
| `export-menu` | ExportMenu | Output & Status | Pro |

Each component lives in `src/react/<slug>.tsx` and is self-contained — the only import is `react`. Styling uses Tailwind utility classes with CSS variables (`var(--caui-*)`), so it works with Tailwind CSS 3.4+ and 4.x.

---

## Theming — `--caui-*` tokens

`src/theme/caui-theme.css` defines the Anodized Titanium palette:

- **Dark (default):** `:root` — background `#0e1014`, surface `#15181e`, text `#eef0f4`, hairline borders `rgba(255,255,255,.09)`.
- **Light:** set `<html data-theme="light">` — the same variable names are overridden, so every component switches with no prop changes.
- **Status colours:** `--caui-success`, `--caui-warning`, `--caui-danger`, `--caui-info` each with a `-soft` tint.
- **Shape & type:** `--caui-radius-sm|md|lg|xl`, `--caui-shadow-sm|md`, `--caui-font-sans`, `--caui-font-mono`.
- **Motion:** caret blink, skeleton pulse, thinking dots and waveform bars are plain CSS keyframes; every one is disabled under `@media (prefers-reduced-motion: reduce)` and components also carry `motion-reduce:` Tailwind classes.

Each registry item repeats the tokens in `cssVars.theme` / `cssVars.light` / `cssVars.dark` and the keyframes in `css`, so a single `shadcn add` is enough.

---

## Usage examples (free components)

```tsx
import {
  PromptComposer,
  ChatBubble,
  StreamingCursor,
  ModelSelector,
  TokenCounterBadge,
  EmptyStateSuggestions,
  ThinkingIndicator,
  CodeBlock,
} from '@/components/crisp-ai-ui';

<PromptComposer
  placeholder="Ask anything…"
  onValueChange={setText}
  onSubmit={({ text, attachments }) => send(text, attachments)}
/>

<ChatBubble role="assistant" streaming timestamp="09:41">
  Three webhooks failed with 502.{' '}
  <StreamingCursor />
</ChatBubble>

<ThinkingIndicator label="Thinking" steps={['Reading sources']} />

<TokenCounterBadge used={1300} limit={200000} costUsd={0.02} model="Nova Pro" />

<ModelSelector defaultValue="nova-pro" onValueChange={(m) => setModel(m.id)} />

<EmptyStateSuggestions
  suggestions={['Summarize this document', 'Draft a release note']}
  onSelect={(prompt) => setText(prompt)}
/>

<CodeBlock language="tsx" filename="webhook.ts" code={snippet} showLineNumbers />
```

The Pro components follow the same pattern — see `README` in the Pro package or ask the MCP server `get_component` for `usage`.

---

## Package layout (this repository)

```
crisp-ai-ui-kit/
├─ src/react/                8 free TSX components + index.ts (only `react` import)
├─ src/theme/caui-theme.css  --caui-* tokens (dark + light) and motion keyframes
├─ registry/registry.json    shadcn registry index (8 free items)
├─ registry/ui/<slug>.json   8 free shadcn registry items (source embedded, cssVars + css)
├─ assets/                   card.png · demo-desktop.png
├─ README.md · CHANGELOG.md · LICENSE
```

The Pro package adds `src/react` for the other 16 components, the full 24-item registry, `bin/crisp-ai-ui.mjs`, `mcp/server.mjs`, `demo/index.html`, `data/catalog.json`, `examples/` and `verify.mjs`.

## Verified and not yet verified

- Tested in the full (Pro) package: `verify.mjs` **159/159** checks (24 components, 8 free / 16 Pro, 6 categories, 24 registry items, 4 MCP tools, CLI) and **46/46** unit tests (catalog, CLI, licence gating, MCP protocol, tools). The 8 free components in this repository are plain TSX and make no network calls.
- **Not yet verified:** a real card checkout → `CAUI-` licence key → MCP `--activate` round-trip against Polar's live license-key API. Activation, caching and the offline-grace paths were exercised against local stubs only; after purchase, run `node mcp/server.mjs --status` to confirm your key activated, and email us if it does not.
- Parts of this product were developed with AI assistance; the author reviewed, edited and tested the code and is responsible for its quality and licensing.

## Requirements

- Node.js 18+ (CLI, MCP server — Pro package)
- React 18+ and TypeScript 5+ for the components
- Tailwind CSS 3.4+ or 4.x (the components use arbitrary values like `bg-[var(--caui-surface)]`)

## License

See `LICENSE`. The 8 free components and the `--caui-*` theme tokens may be used, modified and distributed for personal and commercial projects free of charge. Pro is a one-time, lifetime, non-exclusive license for up to 5 devices per key, including commercial products. You may not resell or redistribute the kit itself.

## Privacy & support

The free components make no network calls. In the Polar build, the only network request the Pro MCP server can make is the Polar license check (`activate` / `validate` / `deactivate`); the Gumroad ZIP is unlocked and makes none. Your code, prompts and conversations never leave your machine.

Support and refunds: **a27685608@gmail.com**. Digital download — final once downloaded except where a consumer-law withdrawal right applies; a broken or missing file is replaced. Full terms are on the [product page](https://crisp-studio-hub.pages.dev/p/crisp-ai-ui-kit/?utm_source=github&utm_medium=readme&utm_campaign=crisp-ai-ui-kit).

# Changelog

## 1.0.0 — 2026-12-26

First public release.

This repository carries the Free tier of the kit:

- 8 free React + TypeScript + Tailwind/shadcn components:
  PromptComposer, ChatBubble, ModelSelector, CodeBlock, StreamingCursor + StreamingSkeleton,
  EmptyStateSuggestions, ThinkingIndicator, TokenCounterBadge
- Anodized Titanium theme tokens (`--caui-*`) with dark and light themes, shared motion CSS and `prefers-reduced-motion` support
- shadcn-compatible registry for the 8 free components: `registry/registry.json` + 8 item JSON files
  (source in `files[0].content`, tokens in `cssVars`, motion in `css`)

The Pro package (one-time US$39, Polar) adds:

- the 16 Pro components: ToolCallTraceCard, AgentApprovalCard, PlanTimeline, CitationChip + SourceDrawer,
  ContextWindowMeter, PromptTemplateDrawer, CostBreakdownBar, InlineDiffViewer, VoiceWaveformInputBar,
  SystemPromptSwitcher, RagChunkCard, RateLimitBanner, EvalComparisonMatrix, GuardrailCallout,
  ConversationBranchPill, ExportMenu
- the full 24-item shadcn registry
- CLI `crisp-ai-ui`: `list`, `search`, `add <name…>` (`free`, `all`, `--out`, `--force`, `--theme`)
- local stdio MCP server (zero runtime deps, esbuild bundle): `search_components`, `get_component`,
  `list_categories`, `get_shadcn_install`; `--activate`, `--status`, `--deactivate`;
  Polar license keys (`CAUI-…`, 5 activations per key, 24h cache, 7-day offline grace)
- single-file offline interactive demo (`demo/index.html`) covering all 24 components
- standalone verifier (`node verify.mjs`)

# Dashboard locale validation

The dashboard uses the language selected in its header. English is the default. Simplified Chinese is `zh-CN` and the existing `slm-locale` preference is shared with the sign-in screens. The preference persists through a normal reload and daemon upgrade cache invalidation.

## Page matrix

The browser regression loads the real unified daemon entry point at `/`, opens each sidebar pane, checks its in-app guide and an identified piece of body text in both languages, and exercises the tabs listed below. It supplies synthetic API responses and blocks off-origin requests.

| Pane | Representative body and exercised screens |
| --- | --- |
| Answer Check | Active checker, settings link, guide, Try it and verdict, recording empty/off/denied/error/retry states, counts, reason breakdown, latency chart accessible name, clear-history confirmation and cancellation. |
| Dashboard | Memory overview, setup and welcome cards, main runtime summary, living wiki and its populated detail. |
| Memory Brain | Overview, reward signal, behaviour, clients and sources. |
| Knowledge Graph | Layout controls, node-count control and inspector prompt with a populated graph. |
| Memories | Recall Lab including a populated answer-check result and its legend, summaries, saved views, all memories, created timeline and clusters. |
| Entity Explorer | Canonical entities, category filters and populated list, accessible entity name and timeline. |
| Multi-Agent Memory | Agent activity, populated profile, provenance counts and memory table. |
| Documents & Images | Enabled media fixture, add and find controls, folders and optional media improvements. |
| Skill Evolution | Lineage and engine controls with no recorded evolution. |
| Health | System and memory health, local apps, component status and daemon controls. |
| Governance | Lifecycle, access and users, trust, compliance and ingestion. |
| Optimize | Token-savings telemetry and initial cache and compression controls. |
| MCP & Tools | Available tool profiles, setup and local integration guidance. |
| Connected apps | Local apps, optional web access and add-app controls. |
| Mesh Peers | Feature-enabled navigation, no sessions and no selected peer. |
| Bot messages | Feature-enabled navigation, peer filter, consent instructions, setup link and literal permission and connection lookup commands in both locales. |
| Bounded Loops | Feature-enabled navigation, bridge status, empty observation history and in-app guidance. |
| Settings | Mode and provider selection, search and configuration controls. |
| Cloud Backup | Unconfigured destinations, backup scope, schedule and a populated backup. Verify/restore preserves the typed confirmation and enabled button when switching locales. It also opens correctly in Chinese. The fixture cancels before submitting a restore. |

Shared coverage includes the shell's local-first and help labels, company mode's first-run and returning-user gates, the strict-mode key prompt, an accessible form placeholder, rerendering, a normal reload and a simulated version change. A memory containing the exact English button label `Save` and a question containing `Settings` remain literal.

The matrix records representative fixture states. Provider calls, peer exchange, hardware and model downloads, backup restore, a real import, destructive actions, and every populated or failure combination were outside the browser run. No real account, working set or service is needed for this validation.

## Translation boundary

Localize dashboard-authored labels, headings, help, messages, navigation, accessible names and the words around formatted values. Brand and model names, integration identifiers and protocols, commands, config keys, code and examples intended to be pasted, confirmation tokens, user content, entity names, profile names, and raw daemon diagnostics retain their original text. Linked pages use their own locale and are outside this dashboard catalog.

## Reproduce

Run the JavaScript and cache checks from the repository root.

```sh
npm test
node --test tests/ui/test_dashboard_locale.mjs tests/ui/test_cache_bust_matches_content.mjs
```

Use a disposable data directory and an environment with the project's Python dependencies. Lifespan is disabled here so the actual HTTP entry point serves the assets without starting the daemon's background work.

```sh
test_data="$(mktemp -d)"
SLM_HOME="$test_data" SLM_DATA_DIR="$test_data" SLM_SKIP_DEP_CHECK=1 PYTHONPATH=src \
  python -m uvicorn superlocalmemory.server.unified_daemon:create_app \
  --factory --lifespan off --host 127.0.0.1 --port 18765
```

In another terminal, run the browser regression with Chromium and Playwright available. Set `CHROME` or `SLM_PLAYWRIGHT_MODULE` to use an existing browser or Playwright installation. `SLM_DASHBOARD_SCREENSHOT` optionally saves the populated Answer Check pane in Simplified Chinese.

```sh
node tests/browser/dashboard-locale.mjs
```

The cache checks cover source references and the daemon's content-based URL rewriting. The browser check verifies the entry point's HTTP revalidation policy and the hashes of the fetched core and locale assets.

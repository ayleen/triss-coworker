# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.44.10] — 2026-12-15

### Changed

- Update the Anthropic SDK to 1.21.0 and OpenAI SDK to 7.74.1.
- Update `@hono/node-server` to 2.1.12 and `hono` to 4.13.27. The CLI and
  MCP SDK share one compatible Hono 4 installation.
- Update ESLint to 10.17.0, fast-check to 4.11.0 and globals to 17.15.0.
- Update GitHub Actions to use setup-node 7.2.0 and CodeQL upload-sarif 4.39.7.
- Align the companion package `triss-dsh-provider-bundle` at 0.44.10.

### Artifact integrity (0.44.10)

- `triss-dsh-provider-bundle-0.44.10.tgz` — sha256
  `03639c6b7bb1ecd016d6cf1426c7c7cd0813321b1078cad6ed441ac2ada71c07`
  — `sha512-W6OBmU0uY4mXonPBqLsMvSKnUGD87wNkVZLV7sd2q5rxCzgf+aSfCvd6EvDnWUkW3GE2Ej20WClm5sj+6+qkgQ==`
  (computed with npm 11.6.2).

## [0.44.9] — 2026-12-14

### Fixed

- Correct direct DeepSeek Flash estimates in the CLI using the September
  tariff, weekday peak hours and published Chinese holidays. Count reported
  cache hits in both streamed and non-streamed responses without applying
  DeepSeek rates to reseller or custom routes (#189).
- Update the website calculator to use current Flash off-peak rates (#189).

### Changed

- Align the companion package `triss-dsh-provider-bundle` at 0.44.9.

### Artifact integrity (0.44.9)

- `triss-dsh-provider-bundle-0.44.9.tgz` — sha256
  `e12df182601463672002647ce24ce9c613a3a07fb259686ed487a7e153a1aece`
  — `sha512-D55zow4GE7VDH6At3Qj9oLppVNysvnLw6lfuPWKeWEPXsPLDIdofyBissimhVL8zssnRKrIMQRbjIm1SItVzYQ==`
  (computed with npm 11.6.2).

## [0.44.8] — 2026-12-13

### Security

- Update the CLI dependency lockfile to use patched releases of `minimatch`,
  `cross-spawn`, and `css-what` (#187).
- Patch the documentation site's build dependencies, including `wrangler`
  and its WebSocket dependency, plus `cross-spawn` and `css-what` (#187).

### Changed

- Align the companion package `triss-dsh-provider-bundle` at 0.44.8.

### Artifact integrity (0.44.8)

- `triss-dsh-provider-bundle-0.44.8.tgz` — sha256
  `ba26a45b19edcd57343851543bd0e1c94461db0b81947829c498be48fd79baf1`
  — `sha512-zvillyoa2JiJha6usoSXjYVf1Nc64exPJcgGqS+LLjaRFbwKMioT+dnnUVsv/mp3tVkt+4PWOkdSgJg+lhW4xg==`
  (computed with npm 11.6.2).

## [0.44.7] — 2026-11-25

### Changed

- Raise the CLI's minimum SDK versions to `@anthropic-ai/sdk` 1.12.0
  and `openai` 7.62.0. Update `commander` to 15.1.0, `dotenv` to
  18.0.10, `linkedom` to 0.18.15, and `turndown` to 7.2.5 (#176).
- Update the development dependencies `fast-check` to 4.10.3 and
  `globals` to 17.14.0 (#172).
- Update the GitHub Actions pins for dependency review to 5.0.1 (#169)
  and CodeQL SARIF upload to 4.39.4 (#170).
- Align `triss-dsh-provider-bundle` at 0.44.7.

### Artifact integrity (0.44.7)

- `triss-dsh-provider-bundle-0.44.7.tgz` — sha256
  `c10be2d10f6b53c4a768dd5fb10f24d5f512adb48628847aa858475a467a8caa`
  — `sha512-A6dqdDxnhIffx3YApO0HElMuBEvGz+gwjSHKGatsMcEkgc2O89EgXwiqJqRoytKAY9CkGGJtEC7yujuqWA8X6Q==`
  (computed with npm 11.6.2).

## [0.44.6] — 2026-11-24

### Security

- Require `@hono/node-server` 2.1.11 or later in the 2.x line. The update
  fixes socket exhaustion and a process crash in the adapter's WebSocket upgrade
  handling ([GHSA-8wcc-wqxr-28qp](https://github.com/honojs/node-server/security/advisories/GHSA-8wcc-wqxr-28qp),
  [GHSA-qhm2-7mpr-ghjp](https://github.com/honojs/node-server/security/advisories/GHSA-qhm2-7mpr-ghjp)).
- Verify the SHA-512 of the DeepSeek Harness CLI archive before installing it
  in bundle and registry acceptance checks.

### Changed

- Align the companion package `triss-dsh-provider-bundle` at 0.44.6.

### Artifact integrity (0.44.6)

- `triss-dsh-provider-bundle-0.44.6.tgz` — sha256
  `54dc62abd31051fc97d6a0f3de7b66559b407bba8f2ca823481bce22048e6b06`
  — `sha512-5qCaW9rlb6XUrjlfD1MGKf6Et4RaZoEkCyf5Lrgon5KYTTdinLs0Nl7ThyTwutAc79y7Kn6JQ9Rhoo7x1CSQKw==`
  (computed with npm 11.6.2).

## [0.44.5] — 2026-11-18

### Security

- Update the MCP SDK's transitive dependencies to Hono 4.13.19 and
  `@hono/node-server` 2.1.9 (Dependabot alerts #85–#91). The published CLI
  now declares these minimum versions so npm upgrades replace old copies.
- Update Astro to 7.4.12 (Dependabot alerts #92–#93). Website development
  and builds now require Node.js >=22.23.4. The Triss CLI still requires
  Node.js >=22.12.0.
- Update the development dependencies to ESLint 10.15.0, glob 14.0.6,
  and minimatch 11.0.9 to address GHSA-3g3m-2fjr-6pw4 and GHSA-g3hv-75wg-m249.
- Override the website toolchain's copies of `picomatch` with the
  [patched `@ryotsu/picomatch` 4.0.7-a fork](https://github.com/ryotsu-kankichi/secured-picomatch)
  for GHSA-fc5q-39xc-vjpf. This covers Astro, Vite, and the file watcher
  while keeping Astro at 7.4.12.

### Changed

- Align `triss-dsh-provider-bundle` at 0.44.5.

### Artifact integrity (0.44.5)

- `triss-dsh-provider-bundle-0.44.5.tgz` — sha256
  `30da4041323aa5d2ca7778e1773fe6bd810c165db1255ce4503b8a3fa84bdf6a`
  — `sha512-kh8Sq1PkzduisGemllQeCdPw2RtcKVe1KCNsXvjGyqq7VhyfXb6E+fDjfuQdGFLzBcBlz3Xvk8PwywexoI2z8A==`
  (computed with npm pack).
- The root tarball includes this changelog. Its hash is verified separately.

## [0.44.4] — 2026-11-04

### Changed

- Update the OpenAI SDK from 7.45.0 to 7.47.0 (Dependabot #156).
- Update ESLint from 10.13.0 to 10.14.0, including `minimatch` 10.2.6
  (Dependabot #157).
- Align `triss-dsh-provider-bundle` at 0.44.4; its provider configuration
  remains unchanged.


### Artifact integrity (0.44.4)

- `triss-dsh-provider-bundle-0.44.4.tgz` — sha256
  `c915ed25f79e62b78bd87fe7feab3bca680b6eaf74c97663bc6810d7dc75f308`
  — `sha512-Ru3I0739JJDCgtnVFQK8xGnf8DDAgfWWWhEPEUOrV4wHxPqLT1aCTIdFIrfXuPT8TSyAhrEJ3jCwmKN5GOH5qw==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.44.4.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.44.4`; its tarball includes this changelog, so its hash is verified
  separately rather than embedded here.

## [0.44.3] — 2026-10-30

### Changed

- Update the OpenAI SDK from 7.43.0 to 7.45.0 (Dependabot #154).
- Update the SHA-pinned CodeQL SARIF upload action from 4.38.3 to 4.39.1
  (Dependabot #143).
- Align `triss-dsh-provider-bundle` at 0.44.3; its provider configuration
  remains unchanged.


### Artifact integrity (0.44.3)

- `triss-dsh-provider-bundle-0.44.3.tgz` — sha256
  `26a85cbc4403e9813a2f3fa78119f4a64d917fa7e66399084d7d5058e946d3b6`
  — `sha512-KKKlMmiRzOAzUZQN+rJr/7KYhOdGPITvYqLSbepYkqA34q/K41/K5hGP1TDYqij3ajFZqs3smSs/9kPjXgk2wQ==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.44.3.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.44.3`; its tarball includes this changelog, so its hash is verified
  separately rather than embedded here.

## [0.44.2] — 2026-10-29

### Fixed

- Keep the pinned Harness npx acceptance check executable by installing its
  required peer dependencies explicitly instead of hanging in npm peer
  hoisting. The real add/remove and provider-route checks remain enabled.
- Update production and development dependencies, including Anthropic SDK
  1.3.0, MCP SDK 1.32.2, dotenv 18.0.9, linkedom 0.18.14 and OpenAI SDK
  7.43.0, and refresh vulnerable transitive dependencies.
- Keep standalone builds within the existing installer archive limits by
  omitting dependency source maps and TypeScript declaration files. Runtime
  sources, package metadata and licenses remain included.
- Refresh website dependencies, including Wrangler and Undici security fixes.
  Website development and builds require Node >=22.22.0; the CLI runtime
  requirement remains Node >=22.12.0.

### Changed

- Incorporate the dependency updates from Dependabot PRs #137, #139,
  #141–#145, #147, #148 and #150–#152. MCP SDK 1.32.2 supersedes the older
  1.32.0 proposal. GitHub Actions remain pinned to immutable commit hashes.
- Align `triss-dsh-provider-bundle` at 0.44.2; provider routes and settings
  remain unchanged.


### Artifact integrity (0.44.2)

- `triss-dsh-provider-bundle-0.44.2.tgz` — sha256
  `46b4b875bc4f8f833765200bbb4440bd7ddbe60699f4acfc32f3ba6eea055528`
  — `sha512-XsGZTWVLVyvNqatXyXc3/xjq/bCrd9Nt913oWrZA28ytCKTZEZ+8se2Kw5JQTbju+AL4sIR42irbdyhEi5S3rg==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.44.2.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.44.2`; its tarball includes this changelog, so its hash is verified
  separately rather than embedded here.

## [0.44.1] — 2026-09-09

### Fixed

- All nine open Dependabot security alerts (#21–#29) are closed in one
  sweep. Root package: `hono` 4.13.7 (CVE-2026-84363 query-parser fragment
  differential, CVE-2026-84364 `parseBody()` memory exhaustion,
  CVE-2026-84365 `toSSG()` path traversal) and `js-yaml` 4.3.2
  (CVE-2026-84375). Site: `astro` 7.3.2 (critical RCE via AVIF image
  optimization, GHSA-26w7-cxv4-gfx2), `sharp` 0.35.4 (libheif
  GHSA-g89c-p67h-r497, GHSA-2jg2-4ch7-h545), `js-yaml` 4.3.2, and `svgo`
  4.1.0 (CVE-2026-84369, CVE-2026-84370). `npm audit` reports 0
  production vulnerabilities for the root package and the site.
- Carried dependency groups superseded from Dependabot: `@anthropic-ai/sdk`
  ^0.124.0 (production) and the development-dependencies group (`keyv`
  5.6.0, `flat-cache` 6.1.23 lockfile-only).

### Changed

- The 2026-09-08 documentation audit landed (D01–D16, A01–A03): generated
  CLI and MCP references, security-model and getting-started updates, and
  packaged-documentation acceptance in the publish pipeline.
- `triss-dsh-provider-bundle` is version-aligned at 0.44.1 and republished
  unchanged; its OpenCode Zen, OpenCode Go, and Z.AI routes are unchanged.

### Artifact integrity (0.44.1)

- `triss-dsh-provider-bundle-0.44.1.tgz` — sha256
  `76b74f0092665c9f0a4e7cc1060f8f359ea9de04be59cd24557580d4f71ec3a1`
  — `sha512-8/taMLUGjQjM2i4HME6gcZev+XycbhR6TmNv0zKtbPxT66MzVm98w3aZ1LPK3oNqqkPEMWz1yGMP5n1rGUdmNw==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.44.1.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.44.1`; the root tarball ships `CHANGELOG.md`, so its hash cannot
  be recorded inside this file. Registry verification compares the packed
  artifact with the published tarball byte-for-byte.

## [0.44.0] — 2026-09-08

### Added

- `triss config wizard` opens the Easy path directly: pick any canonical
  provider, paste its key, choose which assistant host to connect (Claude
  Code, Codex, both, or skip host wiring), review the summary before apply,
  and finish with a first command to try. Reruns reuse the existing
  configuration instead of resetting it.
- `triss config wizard --advanced` exposes the full tuning sections —
  providers, execution (engine, effort, tri-state credential protection),
  connections (MCP and agent rules selectable independently), integrations
  (keep/unset with effective-source display), runtime (including pricing),
  and in-place engine version pins.
- Targeted wizard setups configure one piece:
  `triss config wizard <provider-id>`, `triss config wizard coder` (with
  `--coder-provider`, `--coder-engine`, `--coder-protect-credentials`), or an
  integration name.
- Headless apply: `triss config wizard --yes --agent none [--install]`
  assembles a complete configuration from existing files, the environment,
  and explicit flags; missing requirements exit non-zero before writing.
  `triss init --setup` delegates to the same wizard before any rules write,
  preserving init's target and scope intent.
- Every execution engine now serves every canonical provider: crush runs any
  provider through a run-scoped config with `$ENV` credential references
  (provider block seeded before `crush models use`), and opencode2, omp, and
  crush execute non-coder projections (`ask`, `review`, `chat`, `write`,
  `commit-msg`) best-effort with structured warnings naming the unverified
  limitation. Provider and engine are independent choices for model-backed
  commands, honored as selected with truthful warnings for best-effort
  routes.
- `--protect-credentials` / `--no-protect-credentials` on model-backed
  commands; MCP forwards `protect_credentials` as the same tri-state and
  carries credential mode and disclosures in the run envelope.
- New persisted fields: `TRISS_CODER_PROVIDER` (coder-only provider default
  that never rewrites `TRISS_DEFAULT_PROVIDER`), `TRISS_DEFAULT_EFFORT`,
  `TRISS_CODER_EFFORT` (honored by every engine; crush discloses when a
  provider declares no effort support), the `TRISS_PROTECT_CREDENTIALS` /
  `TRISS_CODER_PROTECT_CREDENTIALS` tri-state (absent, true, or false — the
  string `"false"` is never a truthy opt-in), and `TRISS_MODEL_TRANSPORTS`
  (exact-model direct transport override map; a model without resolvable
  direct metadata fails with the stable `TRISS_DIRECT_ENGINE_REQUIRED` code
  and this remedy).

### Changed

- Credential protection is a verbatim tri-state (absent/true/false) across
  the CLI, MCP, and persisted configuration: `TRISS_PROTECT_CREDENTIALS` and
  `TRISS_CODER_PROTECT_CREDENTIALS` persist explicit choices, and an explicit
  false overrides a persisted true.
- The setup wizard no longer resets an existing provider/engine selection or
  installs a Claude MCP server implicitly; Easy and Advanced share one setup
  and resolution path, integrations gate readiness only when selected, and
  readiness is re-derived from post-apply state.
- Engine installers run with a minimal environment allowlist (provider and
  integration tokens never reach npm lifecycle scripts or downloaded
  installers), curl|sh installers run as two argv spawns instead of a shell
  string, and the exact install command is shown before Apply.
- Env-file writes are atomic (0600 temp file + rename after the CAS check);
  host-plan status is tracked per concrete target; `config set` validates
  provider and engine values; `triss status` reads `TRISS_CODER_ENGINE`
  through the layered setup state.
- Migration gates the wizard on a `blocked` preflight state instead of
  writing schema-2 over a conflict.

### Fixed

- A debug path in the wizard's readiness diagnostics could print full
  credentials to stderr; it is removed and privacy tests now guard the
  route, the preserved value, and both former exposure points.
- MCP `protect_credentials: false` was indistinguishable from absent and
  could not override a persisted true.
- OMP runs discarded usage/cost records; the coder transport protocol now
  resolves from the same captured snapshot as the model, and child stderr
  echoed in errors is masked.
- `triss init --setup` works in non-TTY shells (`--yes` registered).
- Root-endpoint provider URLs no longer gain a silent `/v1` in protected
  runs; unverified cleanup no longer fails closed on a recycled pgid.


### Artifact integrity (0.44.0)

- `triss-dsh-provider-bundle-0.44.0.tgz` — sha256
  `c2e8ce70bb5964cdbcc16a42c574b6f85c142c36d905d066e042c0150f50b935`
  — `sha512-l8rIL6i7vgukA7efR8Q2PvG8YBnAVRdnlWL338FgZmNt9r+/Efz8OgujnkFb39KLK1qe/sdHY+HntvcLZ9GrQw==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.44.0.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.44.0`; the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file. Registry verification compares the packed
  artifact with the published tarball byte-for-byte.

## [0.43.0] — 2026-09-05

### Changed

- Website repositioned around managed delegation for AI development: a new
  homepage with a real, recorded, manually verified research example, workflow
  guides for research, review, and bounded implementation
  (`/workflows/`), a shorter agent-aware quickstart, consistent secondary
  pages, and a reproducibly generated social card. The inference-cost
  calculator, its formulas, and its methodology remain unchanged on `/cost/`.
- GitHub/npm-facing documentation and package metadata now describe managed
  delegation consistently. The README leads with research, review, and bounded
  implementation, followed by host-aware setup and result-inspection guidance.
  Packaged quickstart and agent instructions use the same positioning without
  guaranteed savings or a mandatory model brand. The documented Node.js minimum
  is 22.12.0, matching the root package.
- `triss-dsh-provider-bundle` is version-aligned at 0.43.0; its catalogue
  routes are unchanged.

### Fixed

- Website rendering no longer waits on a separate shared stylesheet request.
  Optional font display prevents late font swaps from moving visible text;
  slow first loads may retain the system fallback for that page view.

- OpenCode 2 now qualifies the published beta CLI against its current
  `0.0.0-beta-19059` floor and required option declarations, accepting every
  newer compatible version without pinning a build or help-description
  sentence. `provider/model#variant` remains the runtime transport for explicit
  effort, but help prose is not a compatibility gate. Capability errors now
  name missing options separately from below-minimum versions. Pre-suffixed
  public/configured OpenCode 2 models are rejected before engine side effects.
- Added `TRISS_DEFAULT_ENGINE` so model-backed commands can persist a direct or verified OpenCode route. OpenCode projections install and verify an active primary agent pinned as `default_agent`; its deny-by-default context-only policy provides no ambient file, delegation, skill, or executable tools, and the final merged agent state is audited before credentials are forwarded. Engine warnings remain structured across MCP model tools, and explicit credential protection is available on every engine.
- `triss_coder_run` retains the documented `protectCredentials` MCP spelling
  as a deprecated compatibility alias. It is OR-merged with
  `protect_credentials`, so either truthy spelling selects protected
  credential handling; new clients should use `protect_credentials`.
- OpenCode Go and Zen coder transports now retain an OpenCode-prefixed
  transient provider identity, selecting native OpenCode V1 request semantics.
  The protected credential proxy preserves only bounded correlation headers,
  specific user agent, and validated retry response metadata upstream while
  dropping the repository fingerprint.

### Artifact integrity (0.43.0)

- `triss-dsh-provider-bundle-0.43.0.tgz` — sha256
  `7c40016a7fe9eea6ffc0c494b90622cf9429d9fced5f33471e0f9519f17452be`
  — `sha512-eP6Y88SKX7vvY6FWbYTzBfNHSn5FNgjZ3ZPWETQWToefkABS1pyJNEgH063AgPt5MNVy0S6/LwG07exVaOpJLQ==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.43.0.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.43.0`; the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file. Registry verification compares the packed
  artifact with the published tarball byte-for-byte.

## [0.42.0] — 2026-08-29

### Added

- Unified provider profiles for `openai-compatible`, `zai`, `opencode-zen`,
  `opencode-go`, `moonshot`, and `kimi-for-coding`, with explicit main and
  small native-model roles.
- One shared provider, model, engine, and reasoning-effort selection contract
  across CLI commands, MCP tools, integrations, and coder engines.
- Native OpenAI Chat Completions, OpenAI Responses, and Anthropic Messages
  transports behind normalized execution results and usage accounting.
- `triss migrate`, which discovers pre-0.42 state, resolves conflicts before
  writing, performs an atomic canonical migration, verifies the production
  resolver, removes legacy fields only after verification, and supports safe
  cleanup resume.

### Changed

- Coder engines now project the shared provider registry instead of maintaining
  separate provider identities, credentials, endpoints, and model defaults.
- Provider credentials and endpoints use field-level provenance checks before
  credential-bearing engine launches.
- `triss status`, help, generated agent rules, documentation, and the website
  report canonical provider IDs and concrete native model IDs.
- `triss-dsh-provider-bundle` is version-aligned at 0.42.0; its catalogue
  routes are unchanged.

### Fixed

- Quoted values from external dotenv writers no longer disappear when they
  contain literal backslashes or control characters that are invalid JSON;
  Triss preserves the quoted payload while retaining JSON-compatible
  round-tripping for values written by its own configuration commands.

### Removed

- Legacy provider aliases, public `flash`/`pro` presets, worker-specific
  runtime configuration, and global coder model pins.
- The `coder models` and `coder model set` surfaces. Provider role models are
  configured directly in canonical provider profiles.
- Compatibility readers from normal runtime paths. Pre-0.42 spellings remain
  understood only by `triss migrate`.

### Upgrade from Triss < 0.42.0

Triss 0.42 replaces worker configuration and model presets with unified
provider profiles. After installing the update and before running model
commands:

```bash
triss migrate
triss status
```

Restart MCP hosts and agent sessions after migration. Do not downgrade to a
pre-0.42 release after migration.

### Artifact integrity (0.42.0)

- `triss-dsh-provider-bundle-0.42.0.tgz` — sha256
  `e3e620037b4ddb9d2f55728b3c5cb5d8ecbd514499962b2c587bc41d3b1a7422`
  — `sha512-0YvcF+7iKTDDNvx4cv/+QZOeHaMok2Rd7WNcWm2RIsYl01TgRtG0yaP7GamdXfY9NaowJmSx48r6RA6COZ+IoA==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.42.0.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.42.0`; the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file. Registry verification compares the packed
  artifact with the published tarball byte-for-byte.

## [0.41.1] — 2026-08-29

### Fixed

- Passive CLI and MCP update checks now allow five seconds for GitHub Release
  redirects and manifest delivery, preventing persistent timeout backoff from
  suppressing update notifications on ordinary network connections.

### Changed

- `triss-dsh-provider-bundle` is version-aligned and republished unchanged;
  its OpenCode Zen, OpenCode Go, and Z.AI routes are unchanged.

### Artifact integrity (0.41.1)

- `triss-dsh-provider-bundle-0.41.1.tgz` — sha256
  `11937c36ee4627c8704c9cdc0704b16f91cebb5a8fea9ab4c7e81da6c22f73dc`
  — `sha512-sOwR4L1nbWj+goYxnKiYybcxX4hKbjycYk4OE1nDfIa7kVZ2KwOybzqVY8jZtbnaBreWS0fQN9Vn6NmdnD0F/A==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.41.1.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.41.1`; the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file. Registry verification compares the packed
  artifact with the published tarball byte-for-byte.

## [0.41.0] — 2026-08-28

### Changed

- GitHub Actions dependencies now use `actions/checkout@7.0.1`,
  `actions/download-artifact@8.0.1`, `ossf/scorecard-action@2.4.4`, and
  `github/codeql-action/upload-sarif@4.37.8`, all pinned to immutable commits.
  The artifact download path now uses the Node 24 action runtime and fails on
  digest mismatches by default.
- ESLint is updated from `10.8.1` to `10.9.0`.
- `triss-dsh-provider-bundle` is version-aligned and republished unchanged;
  its OpenCode Zen, OpenCode Go, and Z.AI routes are unchanged.

### Artifact integrity (0.41.0)

- `triss-dsh-provider-bundle-0.41.0.tgz` — sha256
  `cfcf46769b574e336ae119013020bfca2a3e379768904760a33f05c5c3b9314a`
  — `sha512-1qAD9qLklmww0XvDj1IBaM6EFeHypcp58yoXYKP/xEqB7O80BZAekOcwopnGro0eeqn7WF3kZs5Yru64X1YCBQ==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.41.0.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.41.0`; the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file. Registry verification compares the packed
  artifact with the published tarball byte-for-byte.


## [0.40.0] — 2026-08-27

### Added

- **Native Oh My Pi coder engine (`--engine omp`).** Adds a pinned OMP
  `18.0.6`-minimum adapter with run-private model/policy configuration,
  isolated `omp models --json --no-extensions` catalogue projection,
  structured NDJSON event folding, persistent named sessions, worktree
  isolation by default, and the shared envelope-v2 lifecycle.
- OMP preserves public Triss model selectors while audited runs use the
  transient child selector `triss-coder-transient/<model-id>`. Default
  `best_effort_raw` mode forwards one selected credential; optional
  `--protect-credentials` uses the parent-owned proxy and deny-all bash.
  Triss never executes OMP's remote installer, imports the user's OMP profile,
  or claims that worktree isolation confines the host filesystem.

### Changed

- `triss-dsh-provider-bundle` is version-aligned and republished unchanged;
  OMP is a native Triss runtime engine and does not alter the companion's
  DeepSeek Harness provider routes.

### Artifact integrity (0.40.0)

- `triss-dsh-provider-bundle-0.40.0.tgz` — sha256
  `559a5e1d10778e7e56d1bfa20dc99357503b0730be654f5751ab469328d35c3f`
  — `sha512-fnFsxXJEfkNe4nG1y87qcSFX6tZZffN5RFLGDEH6w1X6exbclsEcLFL9eQQG+X2e2MtNcZgOi4sQ5gqyS1KEdA==`
  (computed with npm pack; the output is byte-deterministic).
- Root `triss-coworker-0.40.0.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.40.0`; the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file. Registry verification compares the packed
  artifact with the published tarball byte-for-byte.


## [0.39.2] — 2026-08-25


### Added

- **v2 session-state recovery/migration consistency (PR #85).**
  - `triss coder session migrate --engine <name>`: one-shot upgrade of a
    released v0.39.0 (`schema_version: 1`) engine inventory to the canonical
    identity-carrying schema. Runs under the canonical maintenance, slot,
    and exclusive-inventory leases; migrates ONLY fully-idle documents by
    minting fresh immutable `session_instance_id`s; preserves the original
    bytes verbatim under `.triss/quarantine-v1/` before the atomic
    publication; is idempotent on absent or already-canonical inventories.
    Any reserved|running|deleting legacy row fails the migration closed with
    no partial rewrite — normal readers surface such documents as the typed,
    actionable `TRISS_CODER_SESSION_LEGACY_SCHEMA` error instead of generic
    corruption.
  - Orphan reclaim for interrupted runs: a `reserved|running` row whose
    recorded owner is provably gone from this host (previous boot id, dead
    pid, pid reused by a different process-start identity) is reclaimed by
    `triss coder session clean` automatically through the crash-safe
    deleting pipeline; a live-looking or unprovable owner still fails closed
    unless the operator passes the new `--recover-live` attestation flag.
  - `session clean` now also removes an ORPHAN store mapping (durable
    `sessions.json` entry with no inventory row) — the sanctioned recovery
    for the state new-reservation admission rejects — and `triss coder state
    reset` quarantines the shared `sessions.json` map together with the v2
    state roots instead of leaving stale mappings behind.
  - The OpenCode2 outer run guard now also cleans freshly-created isolation
    worktrees on late failures (thrown usage logging, envelope assembly or
    write), with a reentrancy guard so an already-cleaned or intentionally
    torn-down worktree is never probed or removed twice; dirty/deliverable
    worktrees are always kept.

### Changed

- **SECURITY FIX — the Crush runtime version gate is now authoritative, and
  read-only Crush probes no longer inherit credentials.** The run path
  previously treated a below-minimum `crush` as a warning and spawned anyway.
  - `triss coder run --engine crush` now probes and asserts the shared
    version policy BEFORE any side effect — an incompatible binary makes
    engine spawn unreachable: no isolation worktree, no credential proxy, no
    session reservation. Distinct failure reasons: missing binary,
    unparsable installed version, installed below the immutable floor
    (`0.1.6`), installed below a valid stricter
    `TRISS_CODER_CRUSH_VERSION`, and malformed configured minimum (typed
    `TRISS_CODER_CRUSH_MINIMUM_INVALID`). Raise-only semantics are preserved
    (`0.1.4` config ⇒ effective `0.1.6`; `0.2.0` config ⇒ effective
    `0.2.0`).
  - `triss coder init --engine crush` no longer treats a found-but-
    incompatible Crush as ready: it offers/installs the effective minimum via
    the existing install-confirmation interaction (failing closed in
    non-interactive shells) and skips the model-role write until compatible.
  - Every read-only Crush probe (`crush --version`) now receives a minimal
    sanitized environment — PATH plus deterministic locale/TZ only. Provider,
    cloud, GitHub/AWS, and arbitrary parent credentials are never inherited by
    a probe; the protected execution path is unchanged.
- **OpenCode supported floor raised to `1.18.22`; exact-audited-build
  credential gate removed (owner policy decision).** Triss supports OpenCode
  versions >= `1.18.22`, and that floor is immutable: a
  `TRISS_CODER_OPENCODE_VERSION` below it — or any malformed value — fails
  closed with the typed `TRISS_CODER_OPENCODE_MINIMUM_INVALID` error instead
  of lowering the bar. A valid higher configured minimum raises the effective
  runtime/install minimum; it never lowers the floor.
  - Credential-bearing one-shot provider runs (`--provider …`) are authorized
    when the installed version is >= the effective minimum. Under the default
    minimum, compatible newer releases (`1.19.0`, `2.0.0`) are accepted and
    `1.18.21` and lower are rejected before isolation, proxy setup, session
    reservation, and spawn. The previous exact-match gate against the audited
    build (`1.18.7`) is removed with no alias: authorization flows through the
    one shared resolver (`resolveOpencodeVersionPolicy`) that also backs init,
    run, and status.
  - Status accuracy: a below-floor or malformed
    `TRISS_CODER_OPENCODE_VERSION` renders as invalid configuration with the
    effective floor (`1.18.22`) in `triss status` and can never show
    `meetsMinimum=true`.
- **Crush's supported floor is no longer lowerable:** a
  `TRISS_CODER_CRUSH_VERSION` below `0.1.6` clamps up to the floor (so
  `0.1.4` stays unsupported), malformed values still fail closed, and
  legitimate higher configured minimums are preserved. Install hints always
  target at least the floor.
- Release companion version: `0.39.2`.

### Artifact integrity (0.39.2)

- `triss-dsh-provider-bundle-0.39.2.tgz` — sha256
  `728da46e1d0d1052f9f6ac7a83318a0287bc7effd83d7dd50fe5adb138bd3899`
  — `sha512-WYW4BrLi1EXZnlf6oLVYj91wV41UXwuM1SEv4LoEGrqLKPQGHaAvoDxNpQtS+Urxhy55Sdjgc7c1Kn9QFWsOQQ==`

## [0.39.1] — 2026-08-25

### Fixed

- **Session-owner identity is now enforced end to end:** coder-session rows
  persist the process start identity and boot id alongside the PID, strict
  transitions compare the complete owner tuple, and PID reuse or a stale boot
  can no longer authorize another process to mutate a live session row.
- **Continuation validates ownership before reuse:** an idle row is claimed
  through the project-wide run lease before it transitions to `running`;
  incompatible or concurrently claimed sessions fail closed before engine
  spawn.
- **Inventory publication is crash-durable:** writes now fsync the temporary
  file, atomically rename it over `.inventory.json`, then fsync the parent
  directory. Pre-rename failures remove the unconsumed temp; a post-rename
  parent-fsync failure reports that publication durability is unknown.
- **Cleanup and migration cover all coder engines:** session maintenance
  handles OpenCode, OpenCode 2, and Crush inventories under the same
  project-scoped ownership and lease rules.
- **Admission remains fail-closed under concurrency:** same-slug runs cannot
  both pass an idle check, and target/session mutation is serialized by the
  matching project lease before any engine side effect.
- **Unverified process-group cleanup is retained for recovery:** if descendants
  still appear alive after `SIGKILL`, the run emits no completion envelope,
  keeps the exact session row `running`, releases the kernel lease, and returns
  a typed non-secret recovery handle instead of publishing a false idle state.
- **Session finalization precedes success publication:** a success envelope is
  emitted only after the row has transitioned back to `idle`; reservation,
  running-transition, engine-spawn, and finalization failures roll back only
  through strict owner-checked transitions.

### Changed

- **`triss coder` stdout is safe for automatic consumers:** engine diagnostics
  remain on stderr, while stdout contains only the final machine-readable
  envelope after lifecycle finalization succeeds.
- Release companion version: `0.39.1`.

### Artifact integrity (0.39.1)

- `triss-dsh-provider-bundle-0.39.1.tgz` — sha256
  `334e1aae099cedfe1c29c9e03761e515d05c36458f8ace766b8a71128d222ac3`
  — `sha512-vk3ajtlIAZEZuwpZ8PhEN/KouwXw9rqWsppmnQx1lDH3iRwi8YsaYjxS8fsZjqTeGfgE6EWZvaY/PtzLnF7JJA==`

## [0.39.0] — 2026-08-23

### Changed

- **SECURITY-SENSITIVE BEHAVIORAL CHANGE** — OpenCode and OpenCode 2 now use
  `best_effort_raw` credential handling by default. Pass `--protect-credentials`
  (CLI `coder run`/`coder init`/`exec --code`, wizard
  `--coder-protect-credentials`, MCP `protectCredentials`) to retain the
  previous fail-closed credential-proxy behavior (`protected_proxy`). Crush
  remains protected by default regardless of the flag.
  - Over MCP the switch is deliberately forgiving in the SAFE direction:
    `triss_coder_run` accepts both `protectCredentials` and the
    `protect_credentials` alias, treats any truthy value as an opt-in, and
    resolves a disagreement between the two spellings in favor of protection.
  - The new `resolveCoderCredentialMode({ engine, protectCredentials })` in
    `src/coder-providers.js` is the single source of truth; every entry point
    resolves the mode through it and internal helpers only receive the
    already-resolved value (hidden `credentialMode = 'protected_proxy'`
    defaults were removed and now validate).
  - `best_effort_raw` runs skip the credential proxy, keep structural/
    provider/config-shape checks, permit the normal V1 allowlist policy and
    discovered plugins/agents/tools (a missing deny-first wildcard still
    blocks init in every mode — see below), report
    `execution_capabilities.credential_isolation:
    "unavailable"`, and warn via the stable
    `TRISS_CODER_CREDENTIAL_ISOLATION_DOWNGRADED` code (text updated to
    describe the default rather than a downgrade).
  - **Breaking (crush):** the readable-raw-credential-store preflight is now
    unconditional for crush. Previously
    `TRISS_CODER_ALLOW_BEST_EFFORT_ISOLATION=1` silently bypassed the gate;
    with the variable retired there is no in-product opt-out — move
    `ZHIPU_API_KEY` into your shell environment (the store that `triss coder
    init --engine crush` writes is what trips the gate).
  - The existing-config deny-first bash-policy audit (`auditExistingConfig`)
    no longer depends on the credential mode: a missing
    `permission.bash["*"] = "deny"` blocks init in EVERY mode (override only
    with `--allow-unsafe-bash`). Previously the check was skipped whenever
    best_effort_raw was selected.
  - `TRISS_CODER_ALLOW_BEST_EFFORT_ISOLATION` is a deprecated no-op: neither
    `0` nor `1` selects anything. A still-configured value prints a one-time
    migration warning; the key stays in `NON_SECRET_CODER_STORE_KEYS` so a
    protected raw-store audit does not misclassify it as credential material.
    Remove it with `triss config unset TRISS_CODER_ALLOW_BEST_EFFORT_ISOLATION
    [--local|--global]`. The variable reader itself will be deleted in a
    separate cleanup release.

## [0.38.0] — 2026-08-22

### Added

- **Canonical OpenCode provider routing** — both `opencode` engines now resolve
  Triss worker, Z.AI, OpenCode Zen, OpenCode Go, Moonshot, and Kimi for Coding
  through one provider registry. Protected runs pin a transient provider in
  `OPENCODE_CONFIG_CONTENT`, including model-specific Chat Completions,
  Responses, and Anthropic transport metadata for audited Zen/Go models.
- **Explicit raw best-effort credential mode** — literal
  `TRISS_CODER_ALLOW_BEST_EFFORT_ISOLATION=1` allows either OpenCode engine to
  run every canonical provider, including ordinary plugins, agents, custom
  tools, and shell policies, while reporting credential isolation as
  unavailable and warning that the selected raw credential is visible to the
  same-UID child.

### Changed

- OpenCode 2 now installs from `@opencode-ai/cli@beta` and accepts compatible
  releases at or above `0.0.0-beta-17793` when the required CLI capability
  probe passes. `TRISS_CODER_OPENCODE2_VERSION` is a minimum-version override,
  replacing the obsolete exact `next-*` pin.
- `triss coder init`, `coder run`, `coder models`, `triss status`, and the MCP
  coder path use the same provider ownership, credential, endpoint, package,
  header, and transport rules. One-shot main/small model routing is validated
  as one provider pair; OpenCode 2 continues to report its small role as
  unavailable.
- `triss-dsh-provider-bundle` is version-aligned and republished unchanged;
  the routing and credential-mode behavior above belongs to the Triss runtime,
  while the companion still exposes its existing OpenCode Zen, OpenCode Go,
  and Z.AI catalogue routes.

### Fixed

- OpenCode 1 no longer sends Triss's run-scoped proxy token to the real
  upstream because `OPENCODE_BASE_URL` was ignored. The transient provider
  overlay now pins the credential proxy endpoint that the engine actually
  uses, including the unprefixed `/responses` route.
- The bounded effective-config audit now mirrors the real launch mode:
  one-shot runs probe and launch with `--pure`; ordinary runs do neither, so
  managed, account, MDM, and disk policy layers are audited without disabling
  the deny-first project policy.
- Protected credential-store checks now use the canonical local and global
  Triss env paths (including `~/.config/triss/.env`), allow non-secret/control
  entries, and reject readable stores containing provider credentials before
  the engine starts.
- Worker routes verify the configured base URL through the final effective
  provider projection, and Zen/Go protected runs fail closed for unaudited or
  unsupported model transports instead of guessing Chat Completions.

### Security

- Protected mode rejects persistent collisions with Triss's transient provider
  alias and verifies the final merged provider/model projection before any
  credential-bearing child is spawned. Raw best-effort mode remains an
  explicit risk acknowledgement and never claims proxy isolation.

### Artifact integrity (0.39.0)

- `triss-dsh-provider-bundle-0.39.0.tgz` — sha256
  `ff349193857313d102eb7aba09073254dabc00125ee14c3c533af6eed242401a`,
  integrity
  `sha512-Q/a0rcDSXUAiuLp7ODyB7nwaxGIoyg2m4tbcWRekDY5P2vCXfPZ3tjALlRBb+IFzJpuWc0lTjoDjrLDvFJytSg==`
  (computed with the release npm 10.9.8 via `npm pack`; `npm pack` output is
  byte-deterministic across the pinned 10.9.8 and 11.6.2 releases).
- Root `triss-coworker-0.39.0.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.39.0` (the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file); registry verification compares the packed
  artifact against the published tarball byte-for-byte.

### Artifact integrity (0.38.0)

- `triss-dsh-provider-bundle-0.38.0.tgz` — sha256
  `bd9efaf1a692f82c15e49333c9a23071d9e30eee49e8e4576535dd91176fc71e`,
  integrity
  `sha512-sunelgV+I7TsL0OfkjDiv2XcnRQc+nQ4o3KjgfVZq390t8g2sVBTQTxPtNp+LU5IE41zm+fTqpXusAZzVQRuUg==`
  (computed with the pinned release npm 11.6.2 via `npm pack`; `npm pack`
  output is byte-deterministic).
- Root `triss-coworker-0.38.0.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.38.0` (the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file); registry verification compares the packed
  artifact against the published tarball byte-for-byte.

## [0.37.2] — 2026-08-20

### Added

- **Host-agent delegation workflow guidance** — a single documented
  one-host/one-coder workflow: the host plans and decides, sends one complete
  task packet to one `triss coder run`, the coder investigates, implements,
  tests, debugs, and self-verifies, and the host inspects the actual diff and
  makes the final decision. Taught consistently in `README.md`, the full
  cookbooks (`templates/codex-full.md`, `templates/claude-full.md`), the nano
  templates (`templates/codex.md`, `templates/claude.md`), and the
  authoritative `docs/reliable-delegation-contract.md`.

### Changed

- Coder and researcher agent templates now state the approval boundary
  explicitly: the coder never commits, pushes, deploys, or touches anything
  outside its checkout and reports truthfully; the researcher is a
  research-only specialist and not a mandatory precursor to coder work.

### Documentation

- Scope the constant `expectation: "either"` output field and the
  `run_files_changed` change-evidence field to the `opencode`/`crush`
  engines in `docs/reliable-delegation-contract.md` and `docs/mcp.md`; the
  `opencode2` beta envelope reports neither and uses `files_changed`
  instead.

### Artifact integrity (0.37.2)

- `triss-dsh-provider-bundle-0.37.2.tgz` — sha256
  `0327051792f0fe0d5431619aee7e2dee120fbbdb744b3e7f9afdd0eb958740b9`,
  integrity
  `sha512-BBZlA9OiA8pIp+n+GJ9RBX4+yPQpRoKjQLx8KY/5ZIlqRCMUJ5SResBEuVpPiMI9UDTnWq2rQp5JI/6TVh0Y7w==`
  (computed with the pinned release npm 11.6.2 via `npm pack`; `npm pack`
  output is byte-deterministic).
- Root `triss-coworker-0.37.2.tgz` sha256 is reproducible via `npm pack` at
  tag `v0.37.2` (the root tarball ships `CHANGELOG.md`, so its hash cannot be
  recorded inside this file); registry verification compares the packed
  artifact against the published tarball byte-for-byte.

## [0.37.1] — 2026-08-19


### Fixed

- Propagate cancellation through the main MCP review path and fail closed
  before invoking the provider when the request is already aborted.

### Documentation

- Align GLM review documentation and templates with model-sized automatic
  token budgets and the explicit `max_tokens >= 16384` guidance.

### Artifact integrity (0.37.1)

- `triss-dsh-provider-bundle-0.37.1.tgz` — sha256
  `2fc3ff982bf94982552a820da395c98c2b37638bd84ed298eafe2638e74f3683`,
  integrity `sha512-f0CDbccY9yjxZ0b3qq2XFxaSzcrMb8vLHxRGavIIk0jp+t2m9tN3R6V9v9QVZtxfExHCW5zUeFU24mzQsA4Cig==`
  (computed with the pinned release npm 11.6.2 via
  `npm pack`; `npm pack` output is byte-deterministic).
- Root `triss-coworker-0.37.1.tgz` sha256 is reproducible via
  `npm pack` at tag `v0.37.1` (the root tarball ships `CHANGELOG.md`, so its
  hash cannot be recorded inside this file); registry verification compares
  the packed artifact against the published tarball byte-for-byte.

## [0.37.0] — 2026-08-18

### Added

- **Reliable delegation (sharding acceptance)** — sequential sharding per the
  public `docs/reliable-delegation-contract.md`:
  - `--payload-mode shard` CLI + MCP shard parity: source-ordered
    whole-file shards (a file is never split across shards);
  - sequential executor with first-failure stop, cancellation
    between/in-flight shards, fresh limit re-checks, and per-shard
    attempt/usage facts;
  - **no global verdict**: completed sharded execution prints
    `global verdict: unavailable_for_sharded`; no aggregation call, no
    cross-shard analysis, no global approval;
  - structured partial errors carry completed shard verdicts only —
    never completed prose or raw diff content;
  - `evidence + shard` and `shard + --stream` rejected before any model
    call;
  - sharding synthetic acceptance (`--synthetic --suite sharding`) and live
    acceptance (`--live --suite sharding`; PASS / SKIPPED_NO_CREDENTIALS /
    BLOCKED_ENVIRONMENT recorded separately, never upgraded to success).

- **Reliable delegation (review acceptance)** — bounded single review, exact PR
  diff acquisition, and the issue trust boundary per the public
  `docs/reliable-delegation-contract.md`:
  - reloadable review limits (`TRISS_REVIEW_SINGLE_MAX_BYTES`,
    `TRISS_REVIEW_SHARD_MAX_BYTES`, `TRISS_REVIEW_TOTAL_MAX_BYTES`,
    `TRISS_REVIEW_MAX_SHARDS`) with atomic validation and full-default
    fallback on contradictions;
  - pure diff parser with exact byte accounting and coverage model
    (repository vs requested-scope axes);
  - exact merge-base-to-head comparison identity with sanitized Git
    execution (no external diff/textconv/config, grafts and nonempty
    shallow repositories rejected) and sealed empty-attribute projection;
  - inventory-first rename expansion (old-only/new-only selection keeps
    both sides) and selected-content acquisition bounded by pathspec;
  - bounded PR acquisition: canonical input, minimum-field `gh`
    metadata, disposable bare repository under a registry lock (three
    concurrent runs, 120 MiB pack / 128 MiB filesystem quotas), exact
    OID re-verification, source-common-dir immutability;
  - streaming bounded stdin with no partial buffering;
  - issue trust boundary: PR prose never triggers tracker access;
    explicit `--issue` uses minimum-field bounded queries; `--skip-issue`
    deprecated;
  - shared single-review executor with stable error codes
    (`TRISS_REVIEW_LIMIT`, `TRISS_REVIEW_INVALID_INPUT`,
    `TRISS_PROVIDER_EMPTY`, `TRISS_CANCELLED`) and scoped verdict
    framing; MCP single-review parity with root enforcement and
    structured coverage.

### Fixed

- `triss coder run --isolate` / `triss_coder_run` isolation downgrade
    (`--allow-best-effort-caller-worktree` /
    `allowBestEffortCallerWorktree`): exact opt-in semantics, stable
    public codes `TRISS_CODER_ISOLATION_ENFORCEMENT_REQUIRED` and
    `TRISS_CODER_ISOLATION_DOWNGRADED` in message + `err.code` +
    stderr + envelope warnings, and `effective_isolation:
    best_effort_caller_worktree` (advisory-only); mechanism
    unavailability downgrades while slug/branch conflicts
    (`already exists`) fail closed even with the opt-in via stable
    `err.code` dispatch (no message parsing).

### Artifact integrity (0.37.0)

- `triss-dsh-provider-bundle-0.37.0.tgz` — sha256
  `6fd343622443b8e2b15a0d0365fa6a893054d7eb51a26fc1bca5db3c0e068b2d`,
  integrity `sha512-lBTCSU8kRHm5YN9twwnw1F5wH0OXuU8iwkKyQjXSZVaVCq5ga7z20BirXCJo65rMfcMLVBrbsl1GMXYXCqzpyw==`
  (computed with the pinned release npm 11.6.2 via
  `scripts/publish-gate.js pack-inspect`; `npm pack` output is
  byte-deterministic — tar entries carry the fixed npm epoch mtime — so a
  test pins this value against every future pack of the same content).
- Root `triss-coworker-0.37.0.tgz` sha256 is reproducible via
  `npm pack` at tag `v0.37.0` (the root tarball ships `CHANGELOG.md`, so its
  hash cannot be recorded inside this file); registry verification compares
  the packed artifact against the published tarball byte-for-byte
  (`scripts/publish-gate.js pack-inspect`).

## [0.36.0] — 2026-08-18

### Added

- **OpenCode 2 coder engine (beta)**: `triss coder run --engine opencode2`
  and `triss coder init --engine opencode2`, pinned to the exact verified
  build `@opencode-ai/cli@0.0.0-next-17430` (`TRISS_CODER_OPENCODE2_VERSION`
  to override). The beta runs every managed invocation `--standalone` with
  auto-update disabled, isolates V2 state under `<project>/.triss/opencode2/`
  (0700), folds the V2 event stream into the shared usage envelope
  (`usage_source: "opencode2"`, terminal-error precedence, no fabricated
  zeros), namespaces sessions per engine, and rides the shared opencode-v1
  configuration backend for `coder model set` / rollback. See
  docs/engines/opencode2.md and docs/opencode2-engine-plan.md.

### Security (opencode2 engine beta)

- Fail-closed effective-configuration preflight for `coder run --engine
  opencode2`: the managed provider projection (exact package, settings keys,
  credential placeholder, and the worker `baseURL` compared against the
  configured Triss worker endpoint), `provider.api` and model-level
  transport overrides are rejected before any credential is forwarded, and
  the permission gate requires deny-everything shell policy (no live
  allow/ask rule — the credential sits in the child environment), proven
  with a real last-match-wins evaluator.
- `opencode2` runs resolve the engine binary to an absolute path
  (`which` + `realpath`) and spawn exactly that path, re-verifying the same
  path and version after the run.
- Session store reads fail closed on malformed namespaces (no silent data
  loss on rewrite); the lookup happens inside the isolation cleanup guard so
  a malformed store never leaks a worktree/branch.
- XDG runtime roots reject symlinked path components anywhere in the chain
  below the project root.
- `opencode init --engine opencode2` owns its flow: credential prompt and
  `--local`/`--global` scope are honored, an exact-pin mismatch is terminal
  before any config mutation, and the post-setup audit is the full provider
  + permission preflight (not just the plugin/agent scan).
- The full run preflight parses config layers through the JSONC-aware
  canonical parser (comments and trailing commas no longer abort the run),
  and `parseOpenCodeDocument` drops trailing commas followed by comments.

### Fixed

- Dual legacy/native config forms (`provider`+`providers`,
  `plugin`+`plugins`, `permission`+`permissions`) reject — the pinned build
  prefers the native value while a legacy-first projection audits the other
  one; the worker key/endpoint provenance gate resolves each field's
  EFFECTIVE source from the pre-dotenv snapshot (a decoy key in the project
  `.triss.env` cannot mask a shell key); unrelated provider definitions
  (in-process npm code) reject; the audit walks the canonical
  (`realpathSync.native`) runtime directory; audited sources are re-audited
  immediately before the credential-bearing spawn (TOCTOU); the top-level
  key table is captured from the official schema (benign keys no longer
  false-reject; object `lsp`/`formatter` and `experimental` reject).
- A held session-store lock no longer discards a finished run:
  `persistSessionMapping` retries with backoff and degrades to the lock-free
  protocol (mapping kept, warning emitted, foreign lock untouched).
- A corrupted `sessions.json` on the V1 `--isolate` path no longer strands
  the `.triss/wt/<slug>` worktree and `coder/<slug>` branch.
- `TRISS_CODER_ENGINE=opencode2` from a `.env` file now routes `coder init`
  to the V2 flow (the engine is resolved after the env files load); the
  pre-dotenv snapshots are threaded through so the provenance and
  pin-shadow checks stay exact.
- `coder init --engine opencode2` on a tree carrying the V1 bash allowlist
  rejects BEFORE any credential/config write with actionable guidance; a
  fresh V2 init warns that the shared deny-everything policy removes the
  allowlisted commands from plain V1 runs (documented in
  docs/engines/opencode2.md, including two new troubleshooting rows).
- Model inspection tolerates unrelated hostile config shapes (a non-string
  plugin reference, unreadable directories) — the post-commit audit of a
  successful `coder model set` no longer rolls back over them; `coder
  models` warnings use the OpenCode branch for `opencode2` (no false
  `configured-model-unavailable` for a shell-exported foreign model);
  rollback of an `opencode2` record reports engine `opencode2`.
- `opencode-go/` routes price as unknown (the Go reseller's tariffs are
  unmodeled); the prefixed `TRISS_PRICE_OPENCODE_GO_<MODEL>` override is
  the documented way to price them.
- Unknown `engines.*` namespaces in the session store fail closed;
  `ensureOpenCode2RuntimeDirs` reports the directories it created;
  `.env.example` documents `TRISS_CODER_OPENCODE2_VERSION`.

### Artifact integrity (0.36.0)

- `triss-dsh-provider-bundle-0.36.0.tgz` — sha256
  `0e3100362fc02d242deac114ec6e0c4c966bbe5edde4f156a2ffdb76ef2eb329`,
  integrity `sha512-P2QoA6Ahu/J9swIJhk9IkuP1OLR+bzn4zJdUKyuskutbis2GUSt5m3n+QmqP7B0rB1JAqi0WGIMkUrTBcmf9cQ==`
  (computed with the pinned release npm 11.6.2 via
  `scripts/publish-gate.js pack-inspect`; `npm pack` output is
  byte-deterministic — tar entries carry the fixed npm epoch mtime — so a
  test pins this value against every future pack of the same content).
- Root `triss-coworker-0.36.0.tgz` sha256 is reproducible via
  `npm pack` at tag `v0.36.0` (the root tarball ships `CHANGELOG.md`, so its
  hash cannot be recorded inside this file); registry verification compares
  the packed artifact against the published tarball byte-for-byte
  (`scripts/publish-gate.js pack-inspect`).

## [0.35.0] — 2026-08-14

### Added

- **Reliable delegation (session acceptance)** — coder envelope v2 orchestration
  per the public `docs/reliable-delegation-contract.md`:
  - envelope fields `session_slug`, `result_retention`, `result_id`, and
    `execution_capabilities` (eight honest `enforced|best_effort|unavailable`
    values + `effective_isolation`) on every safe envelope
    (`docs/reliable-delegation-contract.md`);
  - v2 session CLI: `triss coder session list`, `triss coder session clean
    <slug> --engine <opencode|crush>` (per-engine store only, legacy
    `.triss/sessions.json` never touched);
  - retained-result registry: `triss coder result list`, `triss coder result
    clean <run-id>`, and the exact result-registry codec/transitions
    (1 GiB reservation / 3 GiB payload budget + 1 GiB headroom,
    `TRISS_CODER_RESULT_CAP`, `TRISS_CODER_RESULT_QUOTA_REQUIRED`);
  - rollback contract: `triss coder state backup|validate|adopt|reset` with
    bounded no-follow backup, completion marker, and
    `TRISS_CODER_ROLLBACK_RESULTS_PENDING` guard;
  - quarantine transaction and quarantine clean (`quarantine-v1`,
    phase-aware manifest machine, completion-marker hashing);
  - credential proxy (loopback one-run token) on both engines — the real
    provider key never reaches the engine environment; every run requires
    the proxy (session acceptance rejects runs when it is unavailable);
  - pure provider error classifier with stable public codes
    (`TRISS_PROVIDER_AUTH/POLICY/RATE/TIMEOUT/NOT_FOUND/CONNECTION/UNKNOWN/
    CONFLICT/EMPTY`);
  - bounded blocker diagnostics (`environment_permission`,
    `execution_policy`, `lock_or_process_state`, `unknown`; ≤16 entries,
    duplicate categories collapsed);
  - MCP: `allowBestEffortCallerWorktree` (default false),
    `triss_coder_result_list`, `triss_coder_result_clean`.
- `triss-dsh-provider-bundle`, a standalone npm package (workspace
  `packages/dsh-provider-bundle`) that activates the DeepSeek Harness
  `llm-pi-ai` adapter for `opencode`, `opencode-go`, and `zai` routes in a
  `dsh` profile without changing the Harness default provider or model.
- Release gates publish and registry-verify both packages from one
  coordinated tag (`scripts/publish-gate.js`, updated `publish.yml`), and a
  dedicated CI bundle matrix covers Node `22.19.0`, `24`, and `26` plus
  `pnpm`-missing diagnostics.

### Changed

- `test/coder-init-credential-gate-blocker.test.js` pins
  `TRISS_PROJECT_ROOT` to the temp HOME so credential-gate isolation no
  longer depends on cwd lookups; no runtime code changed in this release
  train (an earlier iteration of this PR touched `src/safety.js` and was
  reverted for expanding the sandbox boundary).
- The publish workflow plans publication from live registry state for BOTH
  packages (`plan-publish`), skips a publish step when the registry already
  holds the byte-identical tarball, and registry-verifies both packages again
  after publication — a partial-failure rerun is now safe, including after
  `main` has moved past the tag (fresh releases require the exact
  `origin/main` tip; retries only require the tag to remain an ancestor,
  via `publish-gate.js authorize-tag`).
- The tag workflow separates privileges: an unprivileged `release-gates`
  job runs every repository-script verification (versions, tarball
  inspection, registry planning, tag authorization) and only a minimal
  `npm-publish` job behind the `npm-production` environment holds
  `id-token: write`. The publish job repacks with `--ignore-scripts` and
  byte-compares both tarballs against the gates artifact before publishing
  the same bytes with `--provenance`.
- CI gains a required `dsh plugin lifecycle` job (real `@deepseek-ai/dsh`
  0.1.0-rc.6 + pnpm 9): add → real in-place update (add v2 over v1, no
  remove) → remove → reinstall → npx-style anchor, asserting the dumped
  `llm-pi-ai.config.providers` object (exact provider set and `apiKeyEnv`
  mapping) plus the profile manifest at every phase. The job lives in a
  reusable `bundle-checks` workflow included by both PR CI and the tag
  publish flow, and a post-publish `registry-acceptance` job installs the
  published package from the registry on Node `22.19.0` and `24`, exercises
  add/update/remove/reinstall, and records the compatibility tuple with
  registry integrity and provenance evidence.
- `npm test` now runs `scripts/check-lockfile-gate.cjs`, which asserts the
  workspace name/version/engines against the live manifests plus the
  pinned `@deepseek-ai/dsh-app-boot`.

### Unchanged

- Triss runtime code, CLI, MCP schemas, and the root `triss-coworker`
  published-file allowlist; the root tarball contains no companion manifest
  or patch. (Correction, review finding: the follow-up fix commit DID touch
  `src/safety.js` — `projectRoot()` was extended to `.codex/worktrees`,
  widening the restricted-mode sandbox boundary to sibling worktrees. That
  change is REVERTED in this corrective release; only the test-isolation
  env pin from that commit remains.)

### Artifact integrity (0.35.0)

- `triss-dsh-provider-bundle-0.35.0.tgz` — sha256
  `25d9d80417c7955ac29d933cdb9c3c5e412e0a6a3ebc2f73de852985ce2a4900`,
  integrity `sha512-7NkUhHg+RruXEAJhMXr1nWlFv7g7N2iAh0z416oTS7yK/PPi4GnE8h8LqJOzFrGr86BUPHMhVmYinNe8cF6YZQ==`
  (computed with the pinned release npm 11.6.2 via
  `scripts/publish-gate.js pack-inspect`; `npm pack` output is
  byte-deterministic — tar entries carry the fixed npm epoch mtime — so a
  test pins this value against every future pack of the same content).
- Root `triss-coworker-0.35.0.tgz` sha256 is reproducible via
  `npm pack` at tag `v0.35.0` (the root tarball ships `CHANGELOG.md`, so its
  hash cannot be recorded inside this file); registry verification compares
  the packed artifact against the published tarball byte-for-byte
  (`scripts/publish-gate.js pack-inspect`).

### Changed

- Non-isolated `files_changed` is now `null` rather than `[]`;
  `run_files_changed` is the only changes-expectation evidence. Consumers
  must branch on `envelope_version` and `change_detection.status`.
- Bare `--continue` is rejected with migration guidance; v2 state is
  selected only via `--session <slug>`.
- `ask`/`review`/MCP fail empty responses with the stable
  `TRISS_PROVIDER_EMPTY` code instead of a direct `process.exit`.
- Capability-dependent Windows npm support wording: an unavailable OS
  sandbox/cleanup/lock/quota never blocks a non-isolated/best-effort run but
  provides none of those guarantees; unavailable credential isolation always
  blocks before spawn.

### Fixed

- `fd.readFile` position semantics in fixed-kernel-lock release (marker
  clearing reads via path, keeping the fixed inode).
- Quarantine `readdir` import; result-state deletion moved to an immutable
  tombstone sidecar.

## [0.34.0] — 2026-08-13

### Added

- `triss exec` deterministically routes a task to `ask`, `review`, `coder run`,
  or `chat`. Its JSON `--explain` mode validates the selected route without
  model, Git, integration, update-check, stdin, network, or filesystem work.
- `ask` and `review` support a shared `evidence` response contract across CLI
  and MCP, with explicit Outcome, Evidence, Uncertainty, and Decision sections.
- Help, completion, README, MCP documentation, and generated agent instructions
  cover the new routing and evidence interfaces.

### Changed

- Core CLI and MCP token budgets, plus coder timeouts, use strict shared
  positive-number validation. Malformed and partially numeric values now fail
  before corpus, Git, model, or subprocess work.
- Lexical `exec` routing is conservative: ambiguous or read-only status wording
  remains chat, while only explicit review or implementation intent selects an
  agentic route.

### Fixed

- Managed `AGENTS.md` and `CLAUDE.md` initialization now plans all destinations
  before mutation, rejects aliases and malformed marker layouts, preserves
  unrelated bytes and file modes, installs complete files atomically, and uses
  identity-aware rollback without clobbering intervening user changes.
- Clean text reviews retain their legacy message even when terminal colors are
  enabled, and `exec --explain` remains side-effect free in interactive shells.

## [0.33.0] — 2026-08-13

### Added

- Automatic, cached stable-release notices for interactive CLI and initialized
  MCP sessions, with `TRISS_UPDATE_CHECK=0` as the passive-check opt-out.
- `triss update` text/JSON status plus explicit receipt-backed standalone apply
  and verified offline rollback. Package-manager, source, legacy, and unknown
  installations remain read-only.
- An npm-free standalone artifact/installer with per-version integrity
  inventories, journaled activation/recovery, retained-size reporting, and
  guarded public Release promotion.

### Security

- Update endpoints are fixed and strictly allowlisted, downloads/extraction are
  bounded, and standalone writes require validated receipt ownership.

## [0.32.0] — 2026-08-12

### Added

- `triss review --stdin` accepts an explicitly piped diff without consulting
  Git, GitHub, or linked-ticket integrations. It rejects malformed UTF-8,
  interactive TTY input, empty or whitespace-only input, and conflicting PR or
  `--base` sources before provider or model resolution.

### Security

- CLI and MCP reviews now share an untrusted-data system prompt and wrap
  metadata, linked-ticket text, and diffs in per-request boundary markers so
  marker-like text inside third-party content cannot impersonate another
  review section.

## [0.31.1] — 2026-08-09

### Added

- `ask`, `chat`, and `review` accept `--stream` to force streaming when stdout
  is not a TTY; `--no-stream` remains an explicit opt-out.
- `TRISS_REQUEST_TIMEOUT_MS` configures the request timeout for all
  OpenAI-compatible model clients. Malformed or out-of-range values fail safe
  to the SDK default.

## [0.31.0] — 2026-08-09

### Added

- **Usage accounting v2 preserves every token class a source reports.** New
  canonical records separate uncached input, cache reads, cache writes, visible
  output, reasoning, combined engine totals, and reported/derived totals with
  explicit provenance. DeepSeek, Z.AI, Kimi, generic OpenAI-compatible APIs,
  OpenCode events, and Crush envelopes each retain their native detail instead
  of collapsing it into the legacy prompt/cached/completion trio.
- Added canonical per-field aggregation and CLI coverage reporting. Unknown
  data remains `null`/`unavailable`, a reported zero remains zero, partial
  coverage is labelled, and Crush combined usage is never presented as visible
  output.
- Added the public schema, provider mapping, pricing, persistence, compatibility,
  and reporting contract in `docs/usage-accounting.md`.

### Changed

- Cost accounting now distinguishes provider/engine evidence from complete
  canonical totals. Component estimates are complete only when known token
  classes and published rates cover the whole call; OpenCode `part.cost`
  remains evidence, while Crush `delta_cost_usd` is trusted as its contract's
  real per-call charge.
- Canonical token counters must be non-negative JavaScript safe integers or
  `null`, and total provenance is restricted to `reported`, `derived`, or
  `null`. Invalid values fail closed across write, read, estimation, and
  aggregation boundaries without discarding valid separately reported monetary
  evidence.
- Kimi PAYG pricing was re-verified and updated for K3, K2.7 Code, K2.7 Code
  HighSpeed, and K2.6, including their cache-hit rates.
- The default active usage-log rotation threshold increases from 10 MiB to
  40 MiB to preserve a comparable reporting horizon for larger v2 records.
- V1 JSONL records, exported `estimateCost()`, flat record aliases,
  `summarize()` compatibility keys, and raw `triss usage --json` output remain
  available for one transition release.

### Fixed

- `triss_write` no longer copies the usage report into generated files or
  truncates model output that resembles the old display marker. Model content
  and usage metadata now travel as separate structured values and are composed
  only at response boundaries.
- Streaming and non-streaming calls, coder envelopes, MCP responses, JSONL
  persistence, per-call rendering, and aggregate rendering now use the same
  normalization and cost-completeness rules.
- Invalid persisted v2 counters and provenance can no longer re-enter totals
  through deprecated aliases or produce a false plan/free/estimated cost.

## [0.30.0] — 2026-08-06

### Added

- **OpenCode coder runs can switch provider and the complete main/small pair
  for one invocation.** `triss coder run --provider <name> --model <p/m>
  [--small-model <p/m>]` uses an in-memory OpenCode overlay and never rewrites
  `.env` or `opencode.json`; omitted `--small-model` defaults to the one-shot
  main. CLI help, MCP (`provider` / `model` / `small_model`), README, config
  reference, and generated agent instructions document the same contract.
- Added docs-first implementation and process-lifecycle contracts with focused
  RED/GREEN coverage for GLM ↔ Triss worker switching.

### Changed

- The MCP server now advertises the package version instead of a stale
  hard-coded protocol version.
- `--model` without `--provider` retains its existing main-only semantics.
  An explicit provider requires a fully qualified model, both transient roles
  must share its exact prefix, and Crush remains Z.AI-only. Worker credentials
  and the managed provider can coexist with GLM while either pair is selected
  per run.

### Fixed

- `coder run` no longer resolves when the immediate OpenCode CLI exits but a
  same-process-group tool descendant remains alive. Triss now terminates and
  waits for residual processes before computing the final envelope, preventing
  late edits and lingering database/WAL contention.
- MCP request cancellation/timeout signals now reach `runCoderRun()` and the
  selected engine's detached process group instead of leaving OpenCode or
  Crush running after the client regains control. Timeout, host SIGINT/SIGTERM,
  caller cancellation, and normal-close cleanup preserve SIGKILL escalation
  for descendants that survive SIGTERM.
- A successful child exit now immediately disarms its execution timeout and
  host/AbortSignal listeners while bounded residual cleanup and stdio close
  continue. A delayed `close` can no longer relabel a completed OpenCode or
  Crush run as `timeout` or signal a recycled numeric process group.

### Security

- Detached OpenCode and Crush group signalling now rejects missing,
  non-integer, zero, and `1` child PIDs before negation. This prevents a failed
  or test-double spawn from issuing POSIX `kill(-1, SIGTERM)` to every process
  the current user can signal, or `kill(0, SIGTERM)` to Triss's own group.
  Custom spawn seams also receive no real group-signalling authority unless
  they explicitly inject the matching process-group owner.
- One-shot runs overlay only model fields and never assume that overlay has
  final precedence. Before any real selected credential reaches OpenCode,
  Triss audits every file-backed source loaded by pinned OpenCode 1.18.7:
  global `config.json`/`opencode.json(c)`, `~/.opencode/opencode.json(c)`, and
  runtime-directory ancestors through the Git root or `/` outside Git. It then
  resolves the final merged config with `debug config --pure` under the exact
  sanitized child environment and a random canary instead of the real key.
  Final main/small models and the selected provider must match, catching later
  account/org, managed-directory, and macOS MDM overrides. The actual run also
  uses `--pure`; unreadable, JSONC, unknown, or unverified config fails closed.
  Concurrent same-user mutation between preflight and spawn remains outside
  the guard's threat model.

## [0.29.0] — 2026-08-06

### Added

- **Existing OpenAI-compatible worker profiles are now available in coder
  mode.** `triss coder init --provider worker` registers an env-backed
  `triss-worker` provider through `@ai-sdk/openai-compatible`, reusing
  `TRISS_WORKER_API_KEY`, `TRISS_WORKER_BASE_URL`, and the configured
  flash/pro model ids instead of introducing another credential. Init, run,
  model inspection/switching, status, MCP, wizard/help output, and generated
  agent instructions all understand `triss-worker/<model-id>`. V1 supports one
  custom profile and the Chat Completions protocol; Crush remains Z.AI-only.

### Changed

- Worker setup resolves credentials, endpoint, and model ids from the selected
  local/global scope while preserving genuine parent-shell overrides. Worker
  readiness now has one shared definition across `triss status` and MCP, and
  the MCP coder-status description names `TRISS_WORKER_API_KEY` explicitly.
- OpenCode init, persistent model changes, and rollback now coordinate through
  the same PID/token `(engine, scope)` filesystem lock with dead-PID recovery.

### Security

- Worker init and run fail closed before forwarding credentials when the
  effective project/global `provider["triss-worker"]`, endpoint, env-backed key
  binding, package, or complete flash/pro model allowlist is missing, stale, or
  conflicting. A global init cannot persist project-local endpoint settings or
  report success over a higher-precedence unsafe project provider.
- Jira issue output and its model-summarization corpus no longer include the
  presence or absence of the worker credential.

## [0.28.0] — 2026-08-06

### Added

- **OpenCode Go as a first-class coder provider.** `triss coder init`, model
  discovery and switching, coder runs, status/MCP surfaces, help, and generated
  agent guidance now support paid `opencode-go/*` models through the shared
  `OPENCODE_API_KEY`. Zen and Go remain separate provider identities, and
  `opencode-go/deepseek-v4-flash` is preferred when the authenticated Go
  catalogue offers it.

### Changed

- Agent review guidance now recommends at least 16,384 output tokens for
  full-diff reviews, including generated Triss initialization instructions.
- OpenCode Go setup fails closed on authentication/authorization failures,
  invalid or authoritative-empty catalogues, and non-retryable HTTP responses.
  An unverified built-in fallback is available only through an explicit
  `--allow-unverified` opt-in for transport and retryable provider failures.

### Fixed

- Model recovery retains executable commands for Z.AI, Moonshot, and Kimi for
  Coding providers that intentionally expose no catalogue API, while rejecting
  missing or cross-provider model pairs and never fabricating recovery commands
  for failed catalogue verification.

## [0.27.1] — 2026-08-05

### Security

- Raise the minimum MCP SDK to 1.30.0 and refresh its Hono/Ajv transitive
  dependencies, plus ESLint's brace expansion dependency, to patched versions.
  A clean install now reports zero known npm audit vulnerabilities.

## [0.27.0] — 2026-08-05

### Added

- **Coder model management.** `triss coder models` discovers the effective
  model configuration and live provider catalogue; `triss coder model set`
  safely switches persistent main/small model pairs with wizard diagnostics,
  transactional writes, and retained-record rollback recovery.

### Changed

- OpenCode Zen's preferred/offline-fallback pair now starts with
  `opencode/deepseek-v4-flash-free` instead of the retired
  `opencode/hy3-free`; the live catalogue remains authoritative. Existing
  provider/model mismatches produce actionable recovery choices without
  silently switching providers.

### Fixed

- One-shot `ask` and `review` responses now preserve providers' top-level
  `final_text` instead of reporting an empty result after a successful call.
- GLM model switching no longer requires `--allow-unverified` when the provider
  has no catalogue API; Crush accepts the documented Z.AI aliases, omitted
  small-model values are preserved, and locks owned by dead processes can be
  reclaimed safely.

## [0.26.0] — 2026-07-27

### Added

- **Kimi (Moonshot AI) as a first-class inference provider.** `triss ask` and
  `triss review` accept `--provider kimi` (aliases `moonshot`, `moonshotai`;
  also the `provider` field on the `triss_ask` / `triss_review` MCP tools), using
  `MOONSHOT_API_KEY` against the OpenAI-compatible
  `https://api.moonshot.ai/v1` endpoint. `--model pro` maps to `kimi-k3` —
  Moonshot's flagship open-weights model (released 2026-07-16, weights
  published 2026-07-26) — and `--model flash` to `kimi-k2.6`, the cheapest
  current-generation model. Model ids are passed bare: Kimi has a single
  endpoint, so there is no prefix grammar and no endpoint auto-correction.
  `TRISS_KIMI_BASE_URL` points the route at a different host (e.g. the
  China-mainland `api.moonshot.cn`). Both settings live in the reloadable
  provider snapshot, so a long-lived MCP server picks up edits without a
  restart.
- **Kimi in `triss coder`.** `triss coder init --provider moonshot` sets up
  pay-as-you-go `moonshotai/*` models (default main `moonshotai/kimi-k2.7-code`,
  small `moonshotai/kimi-k2.6`), and `--provider kimi-for-coding` sets up the
  flat-rate Kimi for Coding subscription (`kimi-for-coding/k3` — Kimi K3 —
  with `KIMI_API_KEY`). Unlike Z.AI there is no plan probe: the two Kimi plans
  use different credential envs, so the provider choice already names the
  endpoint. Runs forward only the key the resolved model needs; a Kimi-only
  machine needs no `ZHIPU_API_KEY`. The `moonshotai-cn/*` prefix is recognised
  for China-mainland pins. The crush engine remains Z.AI-only and now rejects
  any non-GLM model override explicitly.
- `triss status` / `triss_status` print a Kimi routing block (key presence,
  resolved endpoint and its source, preset models), and
  `triss_coder_run` / `triss_coder_status` surface once any provider
  credential is set — `ZHIPU_API_KEY`, `OPENCODE_API_KEY`,
  `MOONSHOT_API_KEY`, or `KIMI_API_KEY`.
- Kimi list prices (fetched 2026-07-27 from platform.kimi.ai) ship built-in
  for `kimi-k3`, `kimi-k2.7-code`, `kimi-k2.7-code-highspeed`, and
  `kimi-k2.6`, matched whether the id is logged bare (ask/review) or under
  opencode's `moonshotai/` / `moonshotai-cn/` prefix (coder runs).
  `kimi-for-coding/*` subscription calls are accounted as known `$0` — the
  plan meters by quota, like the Z.AI Coding Plan.

### Changed

- The opencode engine pin was bumped from 1.17.18 to 1.18.7 (2026-07-27
  release; the 1.18.x line is bugfix/Desktop work with no `run` CLI changes,
  and 1.18.4 specifically improved Kimi model handling).
- The `coder` row in `triss status` is labelled `coder` (previously
  `GLM/coder`) now that it fronts GLM, Kimi, and OpenCode Zen credentials.
- The npm tarball no longer ships `docs/promo/` (marketing drafts); the
  package `files` list excludes it explicitly.
- A bare `triss coder run` that fails on a missing `ZHIPU_API_KEY` now names
  the working `--model` path when another provider's key (Zen/Kimi) is
  configured, and Kimi 429 responses carry a rate-limit/balance hint.

## [0.25.0] — 2026-07-27

### Added

- `triss ask` and `triss review` now accept `--provider glm` (also available
  as the `provider` field on `triss_ask` / `triss_review` MCP tools). They reuse
  `ZHIPU_API_KEY` for direct OpenAI-compatible chat completions, while the
  existing `worker` provider remains the default and `deepseek` is an alias.
  `--model pro` maps to `glm-5.2`, and `--model flash` — Triss's cheap
  bulk-read tier — maps to `glm-4.7` on the subscription endpoint and
  `glm-4.5-air` on pay-as-you-go. Explicit `zai-coding-plan/<model>` /
  `zai/<model>` prefixes select the endpoint, and may carry a preset
  (`zai/flash`). Usage records retain that endpoint identity: subscription
  calls remain known `$0` because the plan meters by quota, while PAYG calls
  are priced from Z.AI's published rates.
- `triss status` and the `triss_status` MCP tool print a GLM routing block:
  whether `ZHIPU_API_KEY` is set, the endpoint a `--provider glm` call resolves
  to, what selected it, and that endpoint's preset models. Worker credential
  rows are now labelled as such, so a GLM-only setup no longer reads as
  unconfigured just because it has no worker key.
- Pay-as-you-go GLM models now ship with Z.AI's published list prices, so
  `triss usage` reports a real cost for them instead of `unknown`.
  Provider selection is intentionally scoped to `ask` and `review`;
  `chat`, `fetch`, `write`, and `commit-msg` keep their existing worker route,
  while `triss coder` remains the separate agentic path.

### Changed

- Usage JSONL records keep `cost_usd` numeric for compatibility with existing
  dashboards and add `cost_usd_known: false` when no model price is configured.
  `triss usage` excludes those zeros from known totals and reports them as
  unknown. This includes unpriced `opencode/*` OpenCode Zen models; configure
  `TRISS_PRICE_<MODEL_ID>` to account for one. Existing log entries are not
  rewritten: older bare GLM model ids and their previously recorded numeric
  costs remain unchanged.

### Fixed

- A GLM call that nothing pinned to an endpoint is no longer a one-shot guess.
  A Z.AI key carries no marker of which plan it belongs to, so a pay-as-you-go
  key used to fail outright against the `zai-coding-plan` default. Such a call
  is now retried once on the other endpoint; the working one is reported on
  stderr and reused for the rest of the process, and re-probed if the key
  changes. The cache stores only the working endpoint, never the API key or a
  fingerprint derived from it. Endpoints pinned by an explicit prefix or
  `TRISS_CODER_MODEL` are never second-guessed, and a key that works on neither
  endpoint still surfaces the original rejection.
- A preset behind a provider prefix is resolved instead of being sent
  verbatim: `zai/flash` previously reached the provider as the literal model
  id `flash`.
- Long-lived MCP processes now refresh file-backed `TRISS_CODER_MODEL` and
  `ZHIPU_API_KEY` values between calls, including edits and removals, while
  preserving the precedence of values supplied by the parent environment.
- Every model routed through the `zai-coding-plan/` subscription endpoint is
  treated as known plan-metered usage instead of requiring a hardcoded model
  allowlist. Explicit `TRISS_PRICE_<MODEL>` overrides still take precedence.
- A GLM `HTTP 429` now carries the resolved-endpoint hint instead of surfacing
  Z.AI's bare "Insufficient balance or no resource package" text. That reply is
  what a subscription key gets on the pay-as-you-go endpoint, so the message now
  names both the balance and the wrong-plan cause.

## [0.24.2] — 2026-07-15

### Changed

- Bumped the pinned `@phpcraftdream/crush` version for the `triss coder` crush
  engine from `0.1.3` to `0.1.6` (`CRUSH_PIN_DEFAULT`). Override with
  `TRISS_CODER_CRUSH_VERSION` as before. Re-verified live against `0.1.6`
  (clean `crush version v0.1.6`, single JSON envelope, `ZHIPU_API_KEY`→`ZAI_API_KEY`
  env bridge, `--restrict-run` CLI-flag allowlist enforcement, and disposable
  worktree isolation all unchanged). Updated the default across `.env.example`,
  `docs/configuration.md`, `docs/glm-clients.md`, and the CLAUDE/Codex templates.
  `detect()` still tolerates older binaries non-fatally (a below-pin version
  prints a yellow warning but runs).

## [0.24.1] — 2026-07-10

### Changed

- Bumped the pinned `opencode-ai` version for `triss coder` from `1.17.13` to
  `1.17.18` (`OPENCODE_PIN`). Override with `TRISS_CODER_OPENCODE_VERSION` as
  before. Updated the default across `.env.example`, `docs/configuration.md`,
  `docs/glm-clients.md`, and the CLAUDE/Codex templates.

## [0.24.0] — 2026-07-10

### Added

- **OpenCode Zen provider for `triss coder`.** The default `opencode` engine
  is no longer limited to Z.AI GLM — it can run any model served by
  [OpenCode Zen](https://opencode.ai/docs/zen/) (`opencode/<id>`, e.g. the free
  `opencode/hy3-free` / Tencent Hunyuan 3) by authenticating with a new
  `OPENCODE_API_KEY`. Credentials are provider-scoped: a run forwards **only**
  the key its model needs, so a Zen-only machine needs no `ZHIPU_API_KEY`. Z.AI
  GLM stays the default provider; `crush` remains Z.AI-only. (#12)
- `triss coder init --provider opencode-zen` — guided Zen setup: prompts for
  `OPENCODE_API_KEY`, resolves the model against the **live Zen catalogue**
  (`GET /zen/v1/models`, first-available from a free-model priority list), writes
  `opencode.json` (deny-first bash policy + agent templates), and pins the chosen
  model into `TRISS_CODER_MODEL` so a bare `triss coder run` works. Provider is
  auto-inferred from a preset/single credential when the flag is omitted. (#12)
- `OPENCODE_API_KEY` is a first-class, optional, masked secret on the coder
  manifest — surfaced in `triss status`, the `config` wizard, and the MCP coder
  tools (which now light up on `ZHIPU_API_KEY` **or** `OPENCODE_API_KEY`). (#12)
- `--allow-unsafe-bash` on `triss coder init` — explicit opt-in to proceed when
  an existing `opencode.json` has no deny-first bash policy. (#12)
- New `docs/engines/opencode-zen.md` deep-dive (auth, live catalogue, precedence, setup
  gates, privacy, MCP, verification). (#12)

### Changed

- `triss coder init` / `config wizard coder` now **fail (non-zero)** instead of
  reporting a misleading success on an unrunnable setup: a missing provider key,
  a pin shadowed by a shell export or higher-precedence `.env`, or an
  existing/cross-scope `opencode.json` that is unsafe (no deny-first policy) or
  unusable (a `small_model` that is cross-provider, cross-plan, or no longer in
  the live catalogue). Config and templates are still written, so fixing the
  cause and re-running is a clean idempotent completion. (#12)

### Security

- Resolved 8 CodeQL code-scanning alerts (input validation and safe handling in
  `completion.js`, `_contract.js`, `handlers.js`, `secrets.js`, and hardened the
  `publish` / `test` GitHub workflows).
- Rewrote `stripHtml` as a state machine and removed HTML-entity decoding to
  eliminate a double-unescape flagged by CodeQL.

## [0.23.0] — 2026-07-07

### Added

- **Second GLM coding engine: `crush`** (`@phpcraftdream/crush`, pinned
  `0.1.3`), selectable per run with `triss coder run --engine crush` or
  globally with `TRISS_CODER_ENGINE=crush`; set up via
  `triss coder init --engine crush`. Compared to the default opencode
  engine it emits one JSON envelope (no ndjson fold), uses native
  get-or-create session ids (no `.triss/sessions.json` map), reports a real
  per-call `delta_cost_usd`, and exposes `--role smart|fast`. Both engines
  share the single `ZHIPU_API_KEY` (crush reads it natively on ≥0.1.1, with
  a `ZAI_API_KEY` compatibility alias). (#10)
- `--restrict` / `--no-restrict` on `triss coder run`, plus the
  `TRISS_CODER_CRUSH_RESTRICT` env var, to opt into a crush command
  allowlist. When on, triss emits the read-only allowlist as CLI flags
  (`--allow-bash` / `--allow-tool`); it is **opt-in** (default off) because
  a denied bash command currently deadlocks crush until the timeout. (#10)
- `TRISS_CODER_CRUSH_VERSION` to pin a specific `@phpcraftdream/crush`
  npm version. (#10)
- New `docs/glm-clients.md` — a single reference for how Triss talks to
  GLM (both engines, key/endpoint routing, model selection, usage modes,
  and the safety model), plus two Crush maintainer bug reports. (#10)

### Changed

- `triss coder run --engine crush` isolates by default (a disposable
  `.triss/wt/<slug>` worktree); pass `--no-isolate` to opt out. crush's
  own `crush.json` `permissions.run` config is not yet honored upstream and
  a denied command deadlocks, so the worktree is crush's reliable safety
  layer. opencode is unchanged (isolate off; its `opencode.json` bash
  allowlist is enforced). (#10)

## [0.22.4] — 2026-07-04

### Fixed

- `triss coder run` / `triss_coder_run` no longer hang until `--timeout`
  when the Z.AI plan hits its usage limit. opencode retries the throttled
  provider call indefinitely and emits nothing parseable on stdout, so a
  limited run used to run out the full timeout (900s CLI / 1500s MCP) and
  then throw a generic "opencode produced no parseable output". A watchdog
  now polls the engine log, kills the run within a few seconds of the
  limit, and fails with the reset time converted from Z.AI's Beijing clock
  (UTC+8) to the host's local timezone, e.g. `GLM usage limit reached —
  quota resets at Jul 4, 2026, 3:39:04 PM GMT+4 (local time)`. The poll is
  a local log read only — no API calls, no token cost — and by cutting the
  retry loop short it reduces wasted provider attempts. (#9)

## [0.22.3] — 2026-07-04

### Fixed

- `getEnvFilePath('global')` in `src/secrets.js` now resolves `homedir()`
  lazily on each call. The path was previously frozen into module-level
  constants (`GLOBAL_DIR`/`GLOBAL_FILE`) at import time, so any later
  `HOME` override — notably in tests — was ignored, unlike the lazy
  resolution already used by `coder.js` and `safety.js`. Runtime path
  values are unchanged. (#6)

## [0.22.2] — 2026-07-04

### Changed

- `triss_coder_run` (MCP): the default timeout is now **1500s (25 min)**,
  up from 300s and above the CLI's 900s, since GLM/opencode runs over MCP
  are expected to be long. A stdio MCP server has no client-side per-call
  cap (Claude Code's `MCP_TOOL_TIMEOUT` is effectively unlimited; the 300s
  idle timeout applies only to remote transports), so triss's own timer is
  the real bound. Override per call via the `timeout` arg.

## [0.22.1] — 2026-07-04

### Fixed

- `triss config wizard` → coder: the Z.AI plan auto-detection now sees a
  freshly-entered `ZHIPU_API_KEY` (the wizard saves the key to the env file
  without touching `process.env`; `runCoderSetup` now reloads env files
  itself). The direct `triss coder init` path was unaffected.

## [0.22.0] — 2026-07-04

### Added

- `triss coder init` now auto-detects which Z.AI endpoint a
  `ZHIPU_API_KEY` actually authenticates against (`zai-coding-plan`
  subscription vs. pay-as-you-go `zai`) and writes the matching provider
  prefix into `opencode.json` — the previous hardcoded `zai-coding-plan`
  default was derived from a single account and silently mismatched keys
  targeting the other plan, which makes opencode retry a failing model
  call forever. If `opencode.json` already exists, `init` still runs
  detection and warns (without touching the file) on a mismatched prefix.
- Interactive GLM model picker in `init`: when writing a new
  `opencode.json` from a TTY, choose the main model (`glm-5.2` default,
  `glm-5-turbo`, `glm-4.7`) and the small/fast model instead of always
  getting the hardcoded default. Non-interactive runs keep the silent
  default; `TRISS_CODER_MODEL`/`TRISS_CODER_SMALL_MODEL` env overrides
  still win over both the picker and the default.

## [0.21.0] — 2026-07-03

### Added

- `triss coder` — delegate implementation tasks to a GLM coding agent via
  the `opencode` engine (`opencode-ai`, pinned):
  - `triss coder init` scaffolds `opencode.json` (deny-first `bash`
    allowlist, `webfetch`/`websearch` denied; the engine subprocess gets a
    minimal allowlisted env) plus `coder`/`researcher` agent templates
    under `.opencode/` (researcher additionally denies `edit`/`bash`), and
    guides installing the pinned engine.
  - `triss coder run [prompt]` spawns the engine and prints a single JSON
    envelope on stdout (`{engine, engine_version, session_id, exit_reason,
    final_text, files_changed, diff_stat, worktree, usage, warnings}`).
    Supports `--session <slug>` (a local slug mapped to opencode's real
    session id in `.triss/sessions.json`, so callers never need to know
    the real id), `--continue`, `--agent`, `--model`, `--isolate`
    (disposable `.triss/wt/<slug>` git worktree on a `coder/<slug>`
    branch, with content-based integrity checks on seeded
    `opencode.json`/`.opencode/` so an agent-edited policy file always
    stays visible in the diff instead of being silently excluded), `--cwd`,
    and `--timeout` (default 900s, SIGTERM→SIGKILL on expiry). POSIX only
    for now.
  - `triss coder clean [--all]` removes disposable worktrees (and their
    branch, when safely mergeable) created by `--isolate`.
  - `triss status` gained a coder readiness block (engine version vs. the
    pinned version, opencode.json presence, live worktree count).
  - New MCP tools `triss_coder_run` and `triss_coder_status`, gated on
    `ZHIPU_API_KEY` like the CLI; `triss_coder_run` defaults to a 300s
    timeout (vs. 900s on the CLI) since MCP hosts commonly time out long
    tool calls.
  - New env vars: `ZHIPU_API_KEY` (required), `TRISS_CODER_MODEL`,
    `TRISS_CODER_SMALL_MODEL`, `TRISS_CODER_OPENCODE_VERSION`.

## [0.20.1] — 2026-07-03

### Fixed

- `deepseek-v4-pro` default prices in cost estimation updated to the
  current DeepSeek list price ($0.435 / $0.87 per 1M tokens, cache hit
  $0.003625) — previous defaults overstated `triss usage` costs ~4×.
  Flash prices were already correct.
- `npm audit` clean again: bumped transitive `hono`, `qs`, and
  `brace-expansion` (HTTP-transport deps of the MCP SDK; Triss uses
  stdio, so the advisories were not exploitable here).

### Added

- Compliance-ready security documentation: SECURITY.md now covers the
  no-telemetry guarantee, usage-log contents and retention, data
  residency / GDPR guidance, and the supply-chain posture; README gained
  a "Security & privacy" summary section for vendor reviews.

## [0.20.0] — 2026-06-17

### Added

- New `triss jira whoami` command and `triss_jira_whoami` MCP tool. Both
  call `GET /rest/api/3/myself` and print the authenticated account —
  most usefully the `accountId`, which is the value `--assignee` (and the
  `assignee` field on create/update) expects.
- Official pnpm / yarn install support: README documents install + dlx
  usage for both, `packageManager` is pinned in `package.json`, and CI
  gained a job that packs the tarball and installs it via pnpm in a
  fresh project to catch lifecycle-script / peerDeps regressions.

### Changed

- The npm publish workflow now runs lint before publishing, matching the
  test workflow.

## [0.19.0] — 2026-05-15

### Added

- Per-invocation `call_id` (UUIDv4) on every usage record. Each CLI
  subcommand and MCP tool call is wrapped in an `AsyncLocalStorage`
  context so consumers of `~/.cache/triss/usage.jsonl` (e.g.
  tokentelemetry) can group records by invocation.
- New `TRISS_PARENT_CALL_ID` env var: when set, every record from that
  process carries it as `parent_call_id`, letting a host (Claude Code,
  CI job, wrapper script) attribute several Triss calls to one outer
  session.
- CODE_OF_CONDUCT.md (Contributor Covenant v2.1) with a private
  security-advisory contact path.

### Changed

- README cost section now uses a full week of captured DeepSeek usage
  data (May 6–13, 2026) instead of a single-benchmark estimate.
- CLAUDE.md / AGENTS.md are explicitly labelled as contributor-only
  agent rules; removed an outdated internal test plan and fixed the
  wizard target name (`deepseek` → `worker`) in docs/configuration.md.

## [0.18.0] — 2026-05-10

### Added

- Linear planning ("gantt") toolkit: `triss_linear_milestone_list` /
  `milestone-list`, `triss_linear_milestone_create` / `milestone-create`,
  `triss_linear_label_list` / `label-list`, and `triss_linear_bulk_update`
  / `bulk-update --ids`.
- `triss_linear_create` / `update` / `bulk_update` now accept `due_date`
  (TimelessDate), `milestone` (UUID), `labels` (UUIDs or names), and
  `assignee` by UUID / email / displayName.
- Live-schema integration test (`test/linear-integration.test.js`,
  skipped without `LINEAR_API_KEY`) that introspects the real Linear
  schema and asserts every field Triss reads or writes exists.

### Fixed

- Removed `start_date` from every layer (MCP tools, CLI flags, agent
  instructions): Linear's `IssueCreateInput` / `IssueUpdateInput` do not
  expose `startDate`, so the field could never work; docs now point at
  project milestones for explicit anchors.
- Explicit label-clearing semantics: `labels: []` (or `--labels ''`)
  clears all labels, while omitting the field leaves them untouched.

## [0.17.0] — 2026-05-10

### Added

- Linear project and initiative support: list and create projects, list
  initiatives (with the two-step `initiativeToProjectCreate` link), and
  set `dueDate` on issues.

## [0.16.1] — 2026-05-08

### Fixed

- Project-root detection now strips the `.claude/worktrees/<id>/...`
  suffix, so the safety helpers and `.triss.env` lookup work inside
  Claude Code temporary worktrees.

## [0.16.0] — 2026-05-08

### Added

- New `triss agent-help` command prints the full delegation cookbook
  (CLI examples, model presets, dynamically-rendered integration
  sections) on demand. The nano `CLAUDE.md` / `AGENTS.md` block points
  here so the long reference is loaded only when an agent actually
  needs it.
- Shared `src/agent-rules.js` module owns template rendering for both
  `triss init` (nano variant) and `triss agent-help` (full variant).
  The `{{INTEGRATIONS}}` placeholder and the MCP-hint blockquote now
  apply only to the full variant.
- New full-cookbook templates: `templates/claude-full.md` and
  `templates/codex-full.md` (the long form previously in
  `templates/claude.md` / `codex.md`).

### Changed

- **`triss init` now writes a ~17-line nano block** instead of the
  ~150-220 line full cookbook. The block names the Triss MCP tools,
  states when to delegate vs not, and points at `triss agent-help`.
  Net effect: ~6-8× fewer always-loaded tokens per session for every
  project that has run `triss init`. Existing users: re-run
  `triss init` (with the same `--target` / `--global` flags as
  before) to shrink the block in place — the marker-based
  `replaceBlock` swap preserves all surrounding content.
- The Codex nano block points at `triss agent-help --target codex`
  so Codex agents receive AGENTS.md-flavored output instead of the
  Claude-flavored default.

### Fixed

- `agent-rules.js` now calls `loadEnvFiles()` before checking
  `envReadiness()`. Previously `triss agent-help` only saw integrations
  whose credentials were exported into `process.env` — credentials
  stored in `~/.config/triss/.env` (the wizard's default destination)
  or `./.triss.env` were silently ignored, so agents never saw their
  Jira/Linear/GitHub sections in the cookbook. `loadEnvFiles` is now
  exported from `src/config.js` for direct reuse.
- `test/e2e-integration.test.js`'s "config set TRISS_WORKER_API_KEY
  then getConfig returns it" test now `chdir`s to a fresh tmp project
  dir, matching its sibling tests in the same file. Previously it ran
  from the repo cwd, so a contributor's local `.triss.env` would
  shadow the value the test wrote to the global file. CI happened to
  pass because the gitignored file was absent there; on developer
  machines it could fail spuriously.

### Internal

- Added `.mcp.json` to `.gitignore`. The file is produced by
  `triss mcp install --local` and bakes the developer's absolute
  project path into a JSON `env.TRISS_PROJECT_ROOT` field — must not
  be committed.
- New regression tests in `test/agent-help.test.js`:
  full-cookbook rendering, target switching, integration injection,
  MCP-hint detection, and the env-file readiness path (the last one
  spawns the CLI in a subprocess so module-level `homedir()`
  constants in `src/secrets.js` resolve relative to the temp HOME).

## [0.15.2] — 2026-05-08

### Changed

- Bumped `commander` from `^12.1.0` to `^14.0.3` and `dotenv` from
  `^16.4.5` to `^17.4.2`. Both upgrades are API-transparent for our
  call surface (`new Command()` + `.command/.option/.action/.parse`
  for commander; `dotenv.config({ path, override: false })` for
  dotenv). Engine constraints are unchanged (we already require Node
  ≥22).

### Fixed

- Pass `quiet: true` to every `dotenv.config()` call. dotenv@17 ships
  a promo banner (`◇ injected env (N) from <path> // tip: ⌘ custom
  filepath { path: '/custom/path/.env' }`) that prints to stderr on
  every `config()` call. The MCP server reloads `.triss.env` on every
  `tools/call`, so without `quiet` the host's MCP-server log would
  accumulate one banner line per tool call.

## [0.15.1] — 2026-05-08

### Changed

- Bumped `openai` from `^4.77.0` to `^6.37.0`. The v4 line still pulls
  `formdata-node@4` → `node-domexception@1`, both of which now print
  npm deprecation warnings on install (use the platform's native
  `DOMException`). `openai@6` has zero runtime dependencies and our
  usage (`chat.completions.create` + streaming via async iterator) is
  unchanged across v4/v5/v6, so the bump is API-transparent.

## [0.15.0] — 2026-05-08

### Fixed

- **MCP path sandbox no longer leaks across projects.** A single global
  `~/.claude.json` / `~/.codex/config.toml` was being written with
  `TRISS_PROJECT_ROOT=<install-time-cwd>` baked in. Because that config
  is shared by every Claude Code / Codex session, every install from a
  new project would overwrite the pin and silently sandbox unrelated
  sessions to the wrong root — yielding `outside project root /Users/.../X`
  errors when working in project Y. Global installs now omit
  `TRISS_PROJECT_ROOT`; the sandbox follows the per-session cwd. Local
  `./.mcp.json` installs continue to pin the path (the config travels
  with the project, so pinning is correct there). Existing global
  configs are auto-migrated on the next `triss mcp install --global`
  with a one-line `⚠ dropped stale TRISS_PROJECT_ROOT=…` notice.

### Added

- `triss mcp install` now prompts `Project / Global` interactively when
  neither `--local` nor `--global` is passed and stdin is a TTY. The
  default is `Project`, mirroring what most users expect after picking
  "Project" in the wizard.
- `triss config wizard` now propagates the user's scope choice (Global
  vs Project) into the MCP-server install. Previously the wizard
  hard-coded `global` for the MCP step regardless of what scope the
  user selected for the credentials file, which is what masked the
  bug above.
- The MCP server prints one diagnostic line to stderr at startup —
  `triss MCP: root=<X> (from env|cwd), sandbox=on|off` — visible in
  the host's MCP-server log so you can verify which root is actually
  in effect.

## [0.14.0] — 2026-05-07

### Changed

- **BREAKING:** Renamed worker env vars from `DEEPSEEK_*` to `TRISS_WORKER_*`
  to reflect that the worker is any OpenAI-compatible chat-completions
  endpoint (DeepSeek by default, but also OpenRouter, Kimi/Moonshot, Ollama,
  …). The wizard target moves with them: `triss config wizard deepseek` →
  `triss config wizard worker`. There is **no fallback shim** — the project
  has no published users yet, so a clean cut beats carrying compatibility
  code.

  | Old                       | New                          |
  | ------------------------- | ---------------------------- |
  | `DEEPSEEK_API_KEY`        | `TRISS_WORKER_API_KEY`       |
  | `DEEPSEEK_BASE_URL`       | `TRISS_WORKER_BASE_URL`      |
  | `DEEPSEEK_FLASH_MODEL`    | `TRISS_WORKER_FLASH_MODEL`   |
  | `DEEPSEEK_PRO_MODEL`      | `TRISS_WORKER_PRO_MODEL`     |

  **Migration:** re-run `triss config wizard worker` (or edit your
  `.triss.env` / `~/.config/triss/.env` by hand). DeepSeek stays the
  recommended default and the fallback base URL.

### Added

- Community files: `CONTRIBUTING.md`, `SECURITY.md`, GitHub issue
  templates, and a pull-request template.
- `CHANGELOG.md` (Keep a Changelog) shipped in the npm tarball.
- README badges now reflect live state (npm version, downloads, Node
  engines, Tests workflow, Changelog).
- ToC in README; env-variable reference moved to
  `docs/configuration.md`.
- ESLint flat config (`eslint.config.js`) on `eslint:recommended`;
  `npm run lint` and `npm run lint:fix` scripts.
- PR test workflow (`.github/workflows/test.yml`) running on Node 22
  and 24 matrix.
- `prepublishOnly: "npm test"` blocks accidental publishes with red
  tests.

### Fixed

- README and docs consistency sweep: integrations list, default model
  names (`deepseek-v4-flash` / `deepseek-v4-pro`), and `triss --version`
  now reads from `package.json` instead of a stale literal.
- CI runner bumped to Node 24 so npm 11+ is available for Trusted
  Publishing (engines floor stays at Node 22).
- Caught-error chains preserved (`{ cause: err }`) in `src/client.js`,
  `src/mcp/install.js`, `src/net.js` — debugging worker 404s and SSRF
  DNS failures now shows the underlying error.
- Removed dead initial assignments in `src/commands/review.js` and
  `src/mcp/review-core.js`; cleaned up unused imports across `src/`
  and tests.

## [0.13.1] — 2026-05-07

### Changed

- **BREAKING:** Require Node.js ≥ 22. Earlier versions claimed Node 18+
  but used `fs.globSync`, which is only stable since 22.
- CI restructured: tests run on pull requests instead of on every push to
  `main`.

## [0.13.0] — 2026-05-07

### Added

- Agent picker for install / `triss init`: pick Claude Code, Codex, or
  both.
- Codex MCP server registration alongside Claude Code.
- CLI ↔ MCP feature parity — every CLI subcommand has a matching MCP
  tool.

### Fixed

- Tighter SSRF guard in `src/net.js`.
- Atlassian client DRY pass (Jira + Confluence share auth/transport via
  `_atlassian.js`).
- `triss github` validates the target repo before issuing API calls.
- Usage log polish (`~/.cache/triss/usage.jsonl`).

## [0.12.1] — 2026-05-07

### Fixed

- Documentation-audit security and correctness fixes from a `triss` self-audit.

## [0.12.0] — 2026-05-07

### Added

- Test-plan execution: coverage grew from 64 to 150 tests.

## [0.11.1] — 2026-05-07

### Security

- Path sandbox (`src/safety.js`) enforced in MCP mode — agent-controlled
  reads/writes cannot escape cwd.
- Remote-fetch size cap to bound memory and token blast radius.
- Drop OpenAI client cache to prevent cross-tenant credential reuse.
- HTML escaping on fetched markdown to neutralise prompt injection from
  scraped pages.

## [0.11.0] — 2026-05-07

### Added

- Multi-select wizard (pick several integrations in one pass).
- Confluence integration.
- GitLab Issues integration.

## [0.10.0] — 2026-05-07

### Added

- Usage tracking via JSONL log at `~/.cache/triss/usage.jsonl`.
- Streaming responses for long-running prompts.
- `triss commit-msg` — Conventional Commits message generation.
- GitHub Issues integration.

## [0.9.4] — 2026-05-07

### Changed

- Docs: explicit per-project recipes (`triss config wizard --local`).

## [0.9.3] — 2026-05-07

### Fixed

- MCP server picks up project-local `.triss.env` so per-project
  credentials work end-to-end.

## [0.9.2] — 2026-05-07

### Changed

- Standard wizard auto-installs both the CLI and MCP wiring; Advanced
  asks.

## [0.9.1] — 2026-05-07

### Changed

- Wizard asks about Claude Code integration; `triss init` prefers MCP.

## [0.9.0] — 2026-05-07

### Added

- MCP server (`src/mcp/`) — first-class Triss tools in Claude Code over
  stdio.

## [0.8.0] — 2026-05-07

### Added

- `triss chat` for ad-hoc chat extraction.

### Fixed

- Findings from dogfooding rounds.

## [0.7.0] — 2026-05-07

### Added

- `triss ask --stdin` for piped input.
- `triss review [PR]` for pull-request review.

## [0.6.0] — 2026-05-07

### Added

- Standard wizard mode (two-prompt flow).
- Shell completions.

### Changed

- Simpler bash one-liner installer.

## [0.5.3] — 2026-05-07

### Added

- Provider recipes (OpenRouter, Kimi/Moonshot, Ollama, …) and a measured
  cost number in the README.

## [0.5.2] — 2026-05-06

### Changed

- Tighter `WebFetch` vs `triss fetch` guidance in `templates/claude.md`
  so agents prefer the cheap path.

## [0.5.1] — 2026-05-06

### Added

- Wizard surfaces `TRISS_DEFAULT_MODEL`.

## [0.5.0] — 2026-05-06

### Added

- Web fetching: `triss fetch` and `triss ask --urls`, both behind the
  SSRF guard and size cap.

## [0.4.0] — 2026-05-06

### Added

- Integrated `triss init` and dynamic `CLAUDE.md` template.
- Enforced Node.js engines requirement.

## [0.3.0] — 2026-05-06

### Added

- `triss config` — interactive credential management.

## [0.2.0] — 2026-05-06

### Added

- Plugin registry for integrations.
- Jira integration.
- Linear integration.

## [0.1.0] — 2026-05-06

### Added

- Initial release of `triss-coworker`.

[Unreleased]: https://github.com/ayleen/triss-coworker/compare/v0.44.10...HEAD
[0.44.10]: https://github.com/ayleen/triss-coworker/compare/v0.44.9...v0.44.10
[0.44.9]: https://github.com/ayleen/triss-coworker/compare/v0.44.8...v0.44.9
[0.44.8]: https://github.com/ayleen/triss-coworker/compare/v0.44.7...v0.44.8
[0.44.7]: https://github.com/ayleen/triss-coworker/compare/v0.44.6...v0.44.7
[0.44.6]: https://github.com/ayleen/triss-coworker/compare/v0.44.5...v0.44.6
[0.43.0]: https://github.com/ayleen/triss-coworker/compare/v0.42.0...v0.43.0
[0.42.0]: https://github.com/ayleen/triss-coworker/compare/v0.41.1...v0.42.0
[0.41.1]: https://github.com/ayleen/triss-coworker/compare/v0.41.0...v0.41.1
[0.41.0]: https://github.com/ayleen/triss-coworker/compare/v0.40.0...v0.41.0
[0.40.0]: https://github.com/ayleen/triss-coworker/compare/v0.39.2...v0.40.0
[0.39.2]: https://github.com/ayleen/triss-coworker/compare/v0.39.1...v0.39.2
[0.39.1]: https://github.com/ayleen/triss-coworker/compare/v0.39.0...v0.39.1
[0.39.0]: https://github.com/ayleen/triss-coworker/compare/v0.37.1...v0.39.0
[0.37.1]: https://github.com/ayleen/triss-coworker/compare/v0.37.0...v0.37.1
[0.34.0]: https://github.com/ayleen/triss-coworker/compare/v0.33.0...v0.34.0
[0.33.0]: https://github.com/ayleen/triss-coworker/compare/v0.32.0...v0.33.0
[0.32.0]: https://github.com/ayleen/triss-coworker/compare/v0.31.1...v0.32.0
[0.31.1]: https://github.com/ayleen/triss-coworker/compare/v0.31.0...v0.31.1
[0.31.0]: https://github.com/ayleen/triss-coworker/compare/v0.30.0...v0.31.0
[0.30.0]: https://github.com/ayleen/triss-coworker/compare/v0.29.0...v0.30.0
[0.29.0]: https://github.com/ayleen/triss-coworker/compare/v0.28.0...v0.29.0
[0.28.0]: https://github.com/ayleen/triss-coworker/compare/v0.27.1...v0.28.0
[0.27.1]: https://github.com/ayleen/triss-coworker/compare/v0.27.0...v0.27.1
[0.27.0]: https://github.com/ayleen/triss-coworker/compare/v0.26.0...v0.27.0
[0.26.0]: https://github.com/ayleen/triss-coworker/compare/v0.25.0...v0.26.0
[0.25.0]: https://github.com/ayleen/triss-coworker/compare/v0.24.2...v0.25.0
[0.24.2]: https://github.com/ayleen/triss-coworker/compare/v0.24.1...v0.24.2
[0.24.1]: https://github.com/ayleen/triss-coworker/compare/v0.24.0...v0.24.1
[0.24.0]: https://github.com/ayleen/triss-coworker/compare/v0.23.0...v0.24.0
[0.23.0]: https://github.com/ayleen/triss-coworker/compare/v0.22.4...v0.23.0
[0.22.4]: https://github.com/ayleen/triss-coworker/compare/v0.22.3...v0.22.4
[0.22.3]: https://github.com/ayleen/triss-coworker/compare/v0.22.2...v0.22.3
[0.22.2]: https://github.com/ayleen/triss-coworker/compare/v0.22.1...v0.22.2
[0.22.1]: https://github.com/ayleen/triss-coworker/compare/v0.22.0...v0.22.1
[0.22.0]: https://github.com/ayleen/triss-coworker/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/ayleen/triss-coworker/compare/v0.20.1...v0.21.0
[0.20.1]: https://github.com/ayleen/triss-coworker/compare/v0.20.0...v0.20.1
[0.20.0]: https://github.com/ayleen/triss-coworker/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/ayleen/triss-coworker/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/ayleen/triss-coworker/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/ayleen/triss-coworker/compare/v0.16.1...v0.17.0
[0.16.1]: https://github.com/ayleen/triss-coworker/compare/v0.16.0...v0.16.1
[0.16.0]: https://github.com/ayleen/triss-coworker/compare/v0.15.2...v0.16.0
[0.15.2]: https://github.com/ayleen/triss-coworker/compare/v0.15.1...v0.15.2
[0.15.1]: https://github.com/ayleen/triss-coworker/compare/v0.15.0...v0.15.1
[0.15.0]: https://github.com/ayleen/triss-coworker/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/ayleen/triss-coworker/compare/v0.13.1...v0.14.0
[0.13.1]: https://github.com/ayleen/triss-coworker/compare/v0.13.0...v0.13.1
[0.13.0]: https://github.com/ayleen/triss-coworker/releases/tag/v0.13.0

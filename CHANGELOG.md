# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.0] - 2027-01-01

These fixes make some checks stricter, so a run that passed before can now fail.

### Added

- `--strict` (Action input `strict`): warnings also lead to exit code `1`.
- `checks.backpressure.exclude`: leaves out streams that have nothing to do with the response.
- `checks.retryStorm.callsPerRequest`: for endpoints that call the dependency more than once per
  request, which used to look like retries.
- Report metrics `excludedWrites`, `callsPerRequest` and `failedBeforeSignal`.

### Fixed

- Concurrency: a scenario in which no request succeeded passed when only `maxSuccesses` was set.
  It is now an error.
- Graceful shutdown: requests now use keep-alive connections that stay open, so a service that
  hangs on them after `server.close()` no longer passes.
- Graceful shutdown: requests that failed before the signal were counted as lost by the shutdown.
  `completed`, `failedResponses` and `dropped` now cover only requests in flight at the signal.
- Event loop: a long delay that was too rare to move p99 now gives a warning.
- Event loop: blocking right after the start of the measurement was missed.
- Event loop: reported delays no longer include the sampling interval (10ms by default).
- Backpressure: writes to stdout and stderr are no longer counted.
- Backpressure and graceful shutdown: an endpoint that only returns errors, such as a wrong path,
  is now an error instead of a warning.
- The `fixed-service` example closes keep-alive connections during shutdown.

## [0.1.1] - 2026-09-25

### Added

- GitHub Action (`uses: kirilkirkov/node-resilience-check@v1`) with `config`, `only`, `seed`,
  `verbose` and `report-path` inputs and `exit-code` / `report-path` outputs. It wraps
  `resilience-check verify` and ships as a self-contained bundle in `dist/action/`.

## [0.1.0] - Unreleased

First public version.

### Added

- `resilience-check verify`: starts the service with a preload agent (`NODE_OPTIONS=--import`),
  waits for its health check, runs the enabled checks, prints results as they arrive and
  exits with `0`, `1`, `2` or `130` for CI.
- Event loop check: event-loop delay (mean, p50, p95, p99, max) and utilization measured with
  `monitorEventLoopDelay()` while loading an endpoint.
- Backpressure check: a slow-reading client plus `write()` instrumentation for `Writable`,
  `Duplex` and `http.OutgoingMessage` that counts writes made while waiting for `'drain'` and
  reports the application source location.
- Retry behavior check: a localhost HTTP fault proxy (`status` and `reset` faults) injected via
  an environment variable; retry amplification plus heuristics for missing jitter and backoff.
- Concurrency invariant testing: simultaneous requests via pre-opened connections, success
  assertions, optional setup request, rounds and seeded jitter (`--seed`).
- Graceful shutdown check: `SIGTERM`/`SIGINT` to the Node.js process serving HTTP while
  requests are in flight; completed, failed and dropped requests, exit time, missing handler.
- `resilience-check init` with start-command detection, and `resilience-check doctor`.
- Readable configuration validation with "did you mean" suggestions.
- Versioned JSON report (`--json`), automatic plain output without a TTY or with `NO_COLOR`.
- Runnable `broken-service` and `fixed-service` examples.

[Unreleased]: https://github.com/kirilkirkov/node-resilience-check/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/kirilkirkov/node-resilience-check/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/kirilkirkov/node-resilience-check/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/kirilkirkov/node-resilience-check/releases/tag/v0.1.0

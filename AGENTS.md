# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Adding a backend touches four places, and nothing type-checks that you did all four:** the `LN_BACKEND_TYPE` enum in `startos/fileModels/store.json.ts`, the variants in `startos/actions/setLightning.ts`, the env/mount branch in `startos/main.ts`, and an optional dependency enabled by that choice in `startos/dependencies.ts`.
- **Reach Core Lightning's gRPC host by the literal `'grpc'`**: cln exports only its `peer` and `watchtower` host ids. LND's, phoenixd's, Fulcrum's and Electrs's host ids and ports come from their packages' exports.
- **Don't soften `main` throwing when the backend is unreachable** into a warning or a retry loop: a wallet that starts without its node shows an empty balance, which reads as loss of funds.
- **Keep `store.json` on the `startos` volume** — the application must never see it — **and `merge` into it**: a `write` drops the setup code init seeded.

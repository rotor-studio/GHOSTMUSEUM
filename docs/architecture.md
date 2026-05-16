# Architecture

## Current shape
The MVP is split into four layers:

1. `museum-data/` as the canonical repository of curatorial data.
2. `src/lib/` as the shared domain layer used by both UI and CLI.
3. `src/app/` as the local museum interface.
4. `src/lib/connectors/` as external storage boundaries that remain disabled by default.

## Data flow
- JSON files are loaded from disk at runtime.
- Validation happens through strict Zod schemas.
- The survival index is derived from artworks and known nodes.
- The web app renders the resulting snapshot.
- The CLI reuses the same loaders and validators.

## Extension points
- Replace JSON files with signed manifests or content-addressed bundles.
- Add real connector implementations behind the existing interfaces.
- Export static bundles for third-party hosts or offline exhibition kits.

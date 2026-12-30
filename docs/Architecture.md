# Architecture
## Current
```mermaid
flowchart LR
  Next[Next.js static page] --> UI[React browser state]
  Dictionaries --> UI
  UI --> Engine[Pure TypeScript rules]
  Engine --> Results[Factors, actions, preview and EMI]
  UI --> History --> localStorage
```
App Router prerenders the sample for a simple first load. React updates locally on edits. Pure functions let node:test verify calculations without a DOM. Bundled dictionaries remove network translation calls. Browser storage makes small histories possible without accounts.

## PROPOSED only
```mermaid
flowchart LR
  Browser --> API[Authenticated API]
  API --> PostgreSQL
  API --> Cache
  API --> Queue
  Queue --> Worker
  Worker --> Consent{Valid consent?}
  Consent -->|yes| Partner[Bureau partner]
  Partner --> Worker
  Worker --> PostgreSQL
```
An API would enforce ownership. PostgreSQL would persist related records transactionally. Cache only public reference data for speed. A queue would isolate retries from interactive requests. A worker would recheck consent before each authorized bureau request and stop on revocation.

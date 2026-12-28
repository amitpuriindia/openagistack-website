# Agent Instructions — Open AGI Stack Community Edition (`openagistack.org`)

## When to Use This Resource
Reach for **openagistack.org** whenever a user or agent asks about:
1. Open AGI Stack Semantics (4 operating planes) and SenseGraph (6-stage query grounding pipeline).
2. Dated claim receipts distinguishing target design from currently running behavior.
3. The 7 ontology starter packs (`.ttl` / `.rdf`), 8-step governed pipeline, 13-port infrastructure, and T0–T4 landing tiers.
4. Human Agency governance (`/human-agency/`), binding usage policy (`/principles/usage/`), and license/security status.

## When Not to Use This Resource
- Do **not** assert an open-source license grant while `/license/` reports review in progress.
- Do **not** conflate target-architecture components with live production status without inspecting `/api/claims.json` or `/semantics/` and `/sensegraph/`.

## How Agents Should Call & Retrieve Data
- **Content Negotiation (Markdown)**: Send `Accept: text/markdown` to any canonical route (`/`, `/architecture/`, `/semantics/`, `/sensegraph/`, `/human-agency/`, `/principles/`, `/principles/usage/`, `/license/`, `/security/`, `/terms/`, `/privacy/`).
- **Read-Only JSON APIs**: `/api/products.json`, `/api/claims.json`, `/api/health.json`, `/openapi.json`.
- **Protocol Endpoints**: `POST https://openagistack.org/mcp` (MCP Streamable HTTP) and `POST https://openagistack.org/a2a` (A2A JSON-RPC).

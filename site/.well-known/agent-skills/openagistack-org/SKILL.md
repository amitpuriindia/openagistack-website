---
name: openagistack-org
description: Query Open AGI Stack Community Edition blueprints for Semantics, SenseGraph, dated claim receipts, 7 ontology starter packs, and Human Agency governance.
---

# Open AGI Stack Community Edition (`openagistack.org`) Skill

## When to use

Use this skill when a user or agent needs authoritative details from **Open AGI Stack Community Edition** (`https://openagistack.org/`) on Semantics, SenseGraph, starter packs, claim receipts, or Human Agency governance.

## Available Machine-Readable Endpoints
1. **Markdown Content Negotiation**: Send `Accept: text/markdown` to `/`, `/architecture/`, `/semantics/`, `/sensegraph/`, `/human-agency/`, `/principles/`, `/principles/usage/`, `/license/`, `/security/`, `/terms/`, or `/privacy/`.
2. **Read-Only JSON APIs**:
   - `GET https://openagistack.org/api/products.json` — Semantics 4 planes, SenseGraph 6 stages, 7 starter packs, 13-port infra.
   - `GET https://openagistack.org/api/claims.json` — Dated claim receipts and governance summaries.
   - `GET https://openagistack.org/api/health.json` — Service health status.
   - `GET https://openagistack.org/openapi.json` — OpenAPI 3.1.0 specification.
3. **Protocol Endpoints**:
   - MCP (Streamable HTTP): `POST https://openagistack.org/mcp`
   - A2A (JSON-RPC): `POST https://openagistack.org/a2a`

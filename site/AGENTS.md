# AGENTS.md: openagistack.org

Public, read-only access to the Open AGI Stack Community Edition (`https://openagistack.org/`): Semantics, SenseGraph, verifiable claim receipts, and governance documentation. No account or API key is needed.

## Installation

```json
{
  "mcpServers": {
    "openagistack-org": {
      "url": "https://openagistack.org/mcp"
    }
  }
}
```

## Configuration
- MCP endpoint: `https://openagistack.org/mcp`
- MCP server card: `https://openagistack.org/mcp/server-card`
- A2A endpoint: `https://openagistack.org/a2a`
- A2A agent card: `https://openagistack.org/.well-known/agent-card.json`
- OpenAPI 3.1.0: `https://openagistack.org/openapi.json`
- Authentication: none

## Usage
```sh
curl -H "Accept: text/markdown" https://openagistack.org/architecture/
curl -X POST https://openagistack.org/mcp -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```
Tools: `get_products_overview`, `list_claim_receipts`, `get_governance_links`.

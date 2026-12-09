# MCP TaskMap

Rank an operator-supplied MCP tool catalog for one task and return a compact, explainable toolset with cost and risk notes.

**Paid API:** `POST /v1/plan` — 0.04 USDC on Base with x402. **Free example:** `GET /example`. **Health:** `GET /health`.

**Support development:** [Sponsor defcron](https://github.com/sponsors/defcron) or [Sponsor gptenv](https://github.com/sponsors/gptenv).


## Example request

```json
{
  "task": "Find a failing GitHub Actions workflow and propose a fix",
  "tools": [
    {
      "name": "search_issues",
      "description": "Search issues and pull requests",
      "cost_usdc": 0.01
    },
    {
      "name": "read_workflow_logs",
      "description": "Read recent workflow logs",
      "cost_usdc": 0.02
    },
    {
      "name": "delete_repository",
      "description": "Delete a repository",
      "cost_usdc": 0.03
    }
  ]
}
```

## Deploy

Requires Node.js and a Cloudflare account. `npm ci`, then set a fresh public Base USDC recipient with `npx wrangler secret put PAY_TO` before `npm run deploy`. Paid routes fail closed until `PAY_TO` is configured. Never send a payment without the caller's explicit authorization.

## Scope and privacy

Provide only tool names and descriptions; no external catalogs are queried. The service returns a deterministic report and does not retain request bodies. Review all output before acting on it.

Contact: jeremy@jeremycarter.ca

MIT License.

# Registry & Awesome-List Submissions

This file was supposed to hold copy-paste-ready PR text for three targets:
`punkpeye/awesome-mcp-servers`, `modelcontextprotocol/servers`, and `apify/awesome-apify`.
After checking each target's actual current rules (not just assuming the obvious PR format
still applies), **two of the three don't accept this kind of submission at all**, and the
third doesn't exist. Submitting fabricated "ready" PR text for repos that would reject it on
sight wastes a maintainer's time and burns our GitHub account's reputation on those projects,
so this file documents what's actually true for each target and gives the real next step.

---

## 1. `punkpeye/awesome-mcp-servers` — ❌ Not eligible, don't open this PR

**Why:** The repo's `CONTRIBUTING.md` states: *"This list is for servers with a public GitHub
repository — something you install and run yourself. If your server is remote-only, it
belongs in `awesome-remote-mcp-servers` instead."* Our three Actors are closed-source and
remote-only (called through `https://mcp.apify.com`, not installed locally). They fail this
list's eligibility rule outright.

**Also blocking:** every PR to this list must include a backlink to a
[glama.ai/mcp/servers](https://glama.ai/mcp/servers) listing for the server — we don't have
one, and would need to list there first regardless of the eligibility issue above.

**Action:** Don't submit here. See **#4** below for the actual matching list.

---

## 2. `modelcontextprotocol/servers` — ❌ README PRs are retired; use the MCP Registry instead

**Why:** This repo's own `CONTRIBUTING.md` says: *"The README's list of third-party servers
has been retired in favor of the Registry. To make your server discoverable, follow the
Registry's quickstart guide."* It also states plainly: *"We accept issues, not pull
requests"* — a PR from a non-maintainer adding a README entry would be closed on sight with a
link back to that document.

**Action:** Publish to the **official MCP Registry** at
[registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io) instead, following
its quickstart (`https://github.com/modelcontextprotocol/registry`). That's the real
discovery surface third-party MCP servers list on today, and it's what the retired README used
to point to.

Draft entries for the Registry's `server.json` format (verify current field names against the
live quickstart before publishing — registry schemas evolve):

```json
{
  "name": "io.github.edmarsantos/us-gov-rfp-grant-radar",
  "description": "Search active US federal contract RFPs on SAM.gov and federal grants on Grants.gov. Clean JSON output & MCP server for Claude, Cursor, n8n, and GovCon BD.",
  "repository": { "url": "https://apify.com/edmarsantos/us-gov-rfp-grant-radar", "source": "apify" },
  "remotes": [{ "type": "streamable-http", "url": "https://mcp.apify.com/?actors=edmarsantos/us-gov-rfp-grant-radar" }]
}
```

```json
{
  "name": "io.github.edmarsantos/us-gov-award-competitor-intel",
  "description": "Track winning federal contractors, historical award amounts, and NAICS competitor spending from USAspending.gov. Ready for AI agents, MCP, and n8n.",
  "repository": { "url": "https://apify.com/edmarsantos/us-gov-award-competitor-intel", "source": "apify" },
  "remotes": [{ "type": "streamable-http", "url": "https://mcp.apify.com/?actors=edmarsantos/us-gov-award-competitor-intel" }]
}
```

```json
{
  "name": "io.github.edmarsantos/sec-edgar-filings-mcp",
  "description": "Extract SEC EDGAR company filings (10-K, 10-Q, 8-K, S-1, Form 4) by stock ticker or CIK into clean LLM-ready JSON. Built for MCP agents and financial analysis.",
  "repository": { "url": "https://apify.com/edmarsantos/sec-edgar-filings-mcp", "source": "apify" },
  "remotes": [{ "type": "streamable-http", "url": "https://mcp.apify.com/?actors=edmarsantos/sec-edgar-filings-mcp" }]
}
```

---

## 3. `apify/awesome-apify` — ❌ Repository doesn't exist

**Why:** `https://github.com/apify/awesome-apify` returns 404, and nothing matching that name
turns up under Apify's GitHub org or in web search. There is no such curated list to submit to.

**Action:** None available at that address. The Apify Store's own search/categories (already
updated for all 3 Actors — see the metadata section of the main task) is the real discovery
surface Apify controls directly. If a community "awesome-apify" list surfaces later, re-check
this.

---

## 4. `jaw9c/awesome-remote-mcp-servers` — ✅ The actual correct list for "remote-only, hosted MCP server"

**Why this one:** This list specifically covers hosted/remote MCP servers reachable by URL
(the category `punkpeye/awesome-mcp-servers` explicitly pushed us toward). Its README is a
single Markdown table: `| Name | Category | URL | Authentication | Maintainer |`.

**⚠️ Before opening this PR:** the table **already has a generic `Apify` row**:

```
| Apify | Web Data Extraction Platform | `https://mcp.apify.com` | API Key | [Apify](https://apify.com) |
```

Since all three of our Actors are called through that same `mcp.apify.com` host, a second row
for the same domain risks looking like a duplicate to maintainers. Two honest options:

- **(a) Open an issue first**, asking the maintainers whether a specific-use-case row (ours,
  scoped to GovCon/SEC data) is wanted alongside the generic platform row, before investing in
  a PR.
- **(b) Submit the row anyway**, with a PR description that explicitly explains *why* it's not
  a duplicate (the generic row describes the platform; ours names three specific,
  publicly-purchasable, pay-per-event tools on it) and lets the maintainer decide.

If going with (b), here is the row, following the project's exact table format (category
chosen from their closed list — `Language Models, Software Development, RAG-as-a-Service,
Payments, Data Analysis, Other` — none of which fit well, so `Other` is the honest choice):

```
| US GovCon & Financial Intelligence Suite (Apify) | Other | `https://mcp.apify.com/?actors=edmarsantos/us-gov-rfp-grant-radar,edmarsantos/us-gov-award-competitor-intel,edmarsantos/sec-edgar-filings-mcp` | API Key | [edmarsantos on Apify](https://apify.com/edmarsantos) |
```

**Also flag in the PR description:** `CONTRIBUTING.md` states *"Must be OAuth 2.0, following
the MCP spec"* for authentication, but the existing Apify row (and most of the table) uses
`API Key`. Call this mismatch out explicitly rather than silently picking the label that's
convenient — let the maintainer confirm `API Key` is still acceptable.

PR commit message (matches this repo's own convention from its README's contributing steps):

```
git commit -m "Add US GovCon & Financial Intelligence Suite (Apify) entry"
```

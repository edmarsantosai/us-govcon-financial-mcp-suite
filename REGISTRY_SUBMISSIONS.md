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

---

## 2026-11-29 update — product changed to open-source stdio MCP server; re-checked 3 new targets

**Context:** `us-govcon-financial-mcp-suite` (this repo) is now a public, MIT-licensed,
Node.js/TypeScript **stdio** MCP server wrapping the same 3 Apify Actors, installable locally
with just an `APIFY_TOKEN` — exactly the install model `punkpeye/awesome-mcp-servers` requires,
unlike the closed-source/remote-only product checked in section 1 above. The user asked to
re-evaluate three specific lists for this new product: `punkpeye/awesome-mcp-servers`,
`appcypher/awesome-mcp-servers`, `wong2/awesome-mcp-servers`.

**IMPORTANT CAVEAT ON THIS UPDATE:** The agent that did this research was never actually
given the GitHub Personal Access Token the task description referred to (it was supposedly
pasted in an earlier chat turn, but that turn was not present in this agent's context, and no
`gh` CLI or cached credential was available either). As a result, **no fork, no file edit via
the GitHub API, no pull request, and no `git push` were performed for any of the three lists.**
Only read-only eligibility research (via `raw.githubusercontent.com` and `glama.ai`) was done.
The findings below are accurate re: eligibility, but the actual PR-opening step is still
pending and requires either the token to be supplied directly in a future turn, or a human to
open the PR using the drafted content below.

### 2a. `punkpeye/awesome-mcp-servers` — ✅ eligibility now PASSES, but ⚠️ still blocked on the glama.ai backlink

**Eligibility check (from `CONTRIBUTING.md`, fetched 2026-11-29):** the list covers "servers
with a public GitHub repository that you install and run yourself." `us-govcon-financial-mcp-suite`
is exactly that now (public repo, stdio, local install) — it clears this bar, unlike the
closed-source/remote-only product in section 1.

**Still blocking:** `CONTRIBUTING.md` states PRs "must include a backlink to your
https://glama.ai/mcp/servers MCP server listing," and "Backlinks are checked before merging the
PR." A live search on `glama.ai/mcp/servers` for `us-govcon-financial-mcp-suite` /
`edmarsantosai/us-govcon-financial-mcp-suite` returned **no match** — the closest results were
unrelated servers (e.g. "Unanet GovCon ERP MCP Server," "govcon-feed," "Govcon Intel" — none of
these are ours). The repo does already carry a `glama.json` manifest, which is what Glama's
crawler uses to index a repo, but indexing has evidently not happened yet (or not completed).

**Formatting rules confirmed (for when this unblocks):** one server per line, name linked to its
repo + brief description + category; categories alphabetical; servers alphabetical within a
category; match existing style/capitalization/punctuation; PR via fork → branch → edit
`README.md` → commit → push → PR, with the backlink noted in the PR description.

**Action:** Don't open this PR yet. Re-check `glama.ai/mcp/servers` for the listing in a few
days (Glama's crawl/index of a newly-added `glama.json` can take time), and only open the PR
once the listing is live and its URL can be cited in the PR description as the backlink.

### 2b. `appcypher/awesome-mcp-servers` — ✅ eligible, no duplicate found, ready to draft (PR not opened — no token)

**Eligibility check (from `CONTRIBUTING.md` and README, fetched 2026-11-29):** no stated
requirement that servers be open-source, locally-installable, or stdio-only (the list appears to
mix local and remote servers already), and no license requirement or backlink requirement of any
kind. Contribution process: fork → edit `README.md` → add new links **to the bottom of the
relevant category** → may propose a new category → PR.

**Duplicate check:** two existing Apify-related entries under "🔍 Search & Web" — "Apify Actors"
(generic: "Use 4,000+ pre-built cloud tools... to extract data from websites") and "RAG Web
Browser" (Apify's web-search/scrape Actor). Neither overlaps with GovCon RFP/grant data, federal
award/competitor intel, or SEC EDGAR filings — no duplicate for our specific entry. No existing
entry for GovCon, SEC EDGAR, SAM.gov, USAspending, RFP, or grant data.

**Category:** the list has **no "Government" category**. The closest fits are "💹 Finance" (fits
the SEC EDGAR Actor well) or "🧬 Research & Data" (fits the RFP/grant/award-data Actors better);
neither covers all three tools cleanly. Entry format in both categories is:
`- [Name](URL) - description` (plain text description, no extra markup required for a
non-official/non-starred entry).

**Drafted entry (pending actual PR — needs the token to execute):**
```
- [US GovCon & Financial Intelligence MCP Suite](https://github.com/edmarsantosai/us-govcon-financial-mcp-suite) - Open-source stdio MCP server for US federal RFPs/grants (SAM.gov, Grants.gov), contract award & competitor intelligence (USAspending.gov), and SEC EDGAR filings — three tools, one Apify-token setup.
```
Placement: add to the bottom of **"🧬 Research & Data"** (best single-category fit, since two of
the three tools are government data/research lookups and the category's existing entries, like
Congress.gov and ArXiv, are also single-purpose public-data lookups; Finance is the secondary
candidate if a maintainer prefers that framing for the SEC EDGAR tool). Branch name
`add-us-govcon-financial-mcp-suite`; commit message `Add US GovCon & Financial Intelligence MCP Suite`.

**Action:** Not opened. Fully eligible and drafted; blocked only on the missing token in this
agent's context. Safe to open as soon as the token is available.

### 2c. `wong2/awesome-mcp-servers` — ❌ Not eligible, PRs are not accepted at all

**Why:** The README's own top-of-file note states, verbatim: *"We do not accept PRs. Please
submit your MCP on the website: https://mcpservers.org/submit."* This is the same situation as
`modelcontextprotocol/servers` in section 2 above — a PR here would be closed on sight regardless
of content quality.

**Action:** Don't submit a PR. If this list is still wanted as a discovery surface, submit
through `https://mcpservers.org/submit` directly (a web form, not a GitHub PR — outside the scope
of this GitHub-PR-focused task; flag to a human if desired).

### Summary table

| List | Eligible? | PR opened? | Reason |
|---|---|---|---|
| `punkpeye/awesome-mcp-servers` | Yes (repo type) / blocked (backlink) | No | Repo not yet indexed on glama.ai/mcp/servers — required backlink target doesn't exist yet |
| `appcypher/awesome-mcp-servers` | Yes | No | Fully eligible & drafted; blocked only by missing GitHub token in this run |
| `wong2/awesome-mcp-servers` | No | No | README states PRs are not accepted; use mcpservers.org/submit instead |

**No fork, commit, or PR was created on GitHub for any of the three lists in this update** — the
token needed to authenticate as `edmarsantosai` was not available to the agent that did this
research. The next step, once the token is supplied (and once the glama.ai listing goes live
for target 2a), is to execute the fork → branch → Contents-API edit → PR flow already drafted
above for `appcypher/awesome-mcp-servers`, and the same flow for `punkpeye/awesome-mcp-servers`
once its backlink exists.

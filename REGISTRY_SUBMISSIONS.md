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

**CAVEAT (superseded below):** The first subagent that did this research was never given the
GitHub token (it ran in a fresh context without it) and only did read-only eligibility
research — no fork/PR/push. That gap was closed in a same-day follow-up (see 2b's correction)
run with the token in hand: the `appcypher` PR was actually attempted (fork, branch, commit),
which is what revealed the archived-repo blocker no read-only check could have caught. The
pending `git push` of this file's first update was also completed (commit `7934dcf`).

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

### 2b. `appcypher/awesome-mcp-servers` — ❌ Not eligible after all: the repository is **archived**

**Correction (2026-11-29, later same day):** The first pass of this research (above) checked
`CONTRIBUTING.md` and the README via `raw.githubusercontent.com` and concluded the entry was
fully eligible and drafted — but never checked the repo's actual GitHub repository metadata.
It is. A direct `GET /repos/appcypher/awesome-mcp-servers` call returns
**`"archived": true`**. GitHub silently returns `404 Not Found` (not a descriptive error) when
you try to open a pull request against an archived repository — confirmed by actually
attempting it: forked the repo (`edmarsantosai/awesome-mcp-servers`), created branch
`add-us-govcon-financial-mcp-suite`, committed the drafted entry to
`README.md` via the Contents API (commit succeeded, visible in the fork), then called
`POST /repos/appcypher/awesome-mcp-servers/pulls` — which returned `404`. Checking
`archived`/`disabled` on the upstream repo explained why. An archived repo accepts no PRs at
all, regardless of what its `CONTRIBUTING.md` says — the file is simply stale.

**Action:** Don't submit here; it's not possible. The orphaned branch in the fork
(`edmarsantosai/awesome-mcp-servers:add-us-govcon-financial-mcp-suite`) was deleted via the API
afterward to avoid leaving dead clutter. The drafted entry text (one category/format tier below)
is preserved here only as a reference in case this repo is ever unarchived, or for reuse on an
equivalent non-archived list found later — not as a pending action.

Drafted entry (unused, kept for reference only):
```
- <img src="https://blog.apify.com/content/images/2025/02/Apify_logo.png" height="14"/> [US GovCon & Financial Intelligence MCP Suite](https://github.com/edmarsantosai/us-govcon-financial-mcp-suite) - Open-source stdio MCP server for US federal RFPs/grants (SAM.gov, Grants.gov), contract award & competitor intelligence (USAspending.gov), and SEC EDGAR filings.
```
(Note: the real entry format in this list includes a small `<img>` icon per line — the first
pass of this research said "no extra markup required," which was wrong; corrected after
actually reading full entries in the live README rather than just the contribution rules.)

**Lesson for future submissions:** always check `archived`/`disabled` on the target repo via
the GitHub API itself before investing time in a fork/branch/PR flow — a repo can look
completely normal (valid README, valid CONTRIBUTING.md, no banner mentioned in raw file
content) while being archived and silently rejecting all PRs.

### 2c. `wong2/awesome-mcp-servers` — ❌ Not eligible, PRs are not accepted at all

**Why:** The README's own top-of-file note states, verbatim: *"We do not accept PRs. Please
submit your MCP on the website: https://mcpservers.org/submit."* This is the same situation as
`modelcontextprotocol/servers` in section 2 above — a PR here would be closed on sight regardless
of content quality.

**Action:** Don't submit a PR. If this list is still wanted as a discovery surface, submit
through `https://mcpservers.org/submit` directly (a web form, not a GitHub PR — outside the scope
of this GitHub-PR-focused task; flag to a human if desired).

### Summary table (final, 2026-11-29)

| List | Eligible? | PR opened? | Reason |
|---|---|---|---|
| `punkpeye/awesome-mcp-servers` | Yes (repo type) / blocked (backlink) | No | Required `glama.ai/mcp/servers` backlink target doesn't exist yet — repo not indexed there |
| `appcypher/awesome-mcp-servers` | No | No (attempted, confirmed 404) | Repository is **archived** — PRs are rejected by GitHub itself, regardless of `CONTRIBUTING.md` |
| `wong2/awesome-mcp-servers` | No | No | README states PRs are not accepted at all; use mcpservers.org/submit instead |

**Zero PRs were opened across all three lists — correctly.** One (`punkpeye`) is blocked on an
external prerequisite (Glama indexing) that may resolve on its own in a few days; re-check
`glama.ai/mcp/servers` then and open the PR citing the listing URL if it appears. The other two
(`appcypher`, `wong2`) are not viable PR targets at all for reasons GitHub/the maintainers
enforce directly, not anything about our entry's quality — no further action is useful there
unless `appcypher/awesome-mcp-servers` is ever unarchived, or `wong2`'s policy changes. For
`wong2`, the only remaining discovery path is the web form at `https://mcpservers.org/submit`
(outside GitHub PR scope — a human decision, not automated here).

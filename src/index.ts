#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const APIFY_API_BASE = "https://api.apify.com/v2";

/** Apify actor slugs this wrapper proxies to, keyed by MCP tool name. */
const ACTORS = {
  search_us_gov_rfps_and_grants: "edmarsantos~us-gov-rfp-grant-radar",
  search_us_gov_contract_awards: "edmarsantos~us-gov-award-competitor-intel",
  get_sec_edgar_company_filings: "edmarsantos~sec-edgar-filings-mcp",
} as const;

type ToolName = keyof typeof ACTORS;

function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined),
  ) as Partial<T>;
}

/**
 * Runs an Apify Actor synchronously and returns its dataset items.
 * The Apify token is sent as a Bearer header (never in the URL/query string)
 * so it never ends up in logs, proxies, or shell history.
 */
async function runApifyActor(actorSlug: string, input: Record<string, unknown>) {
  const token = process.env.APIFY_TOKEN;
  if (!token) {
    throw new Error(
      "Missing APIFY_TOKEN environment variable. Get a free token at " +
        "https://console.apify.com/account/integrations and set it in your MCP client config.",
    );
  }

  const url = `${APIFY_API_BASE}/acts/${actorSlug}/run-sync-get-dataset-items`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `Apify Actor ${actorSlug} returned HTTP ${response.status}: ${body.slice(0, 500)}`,
    );
  }

  return response.json();
}

async function callToolActor(tool: ToolName, input: Record<string, unknown>) {
  const items = await runApifyActor(ACTORS[tool], stripUndefined(input));
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(items, null, 2),
      },
    ],
  };
}

const server = new McpServer({
  name: "us-govcon-financial-mcp",
  version: "0.1.0",
});

server.tool(
  "search_us_gov_rfps_and_grants",
  "Searches open US federal contract solicitations (SAM.gov) and grant opportunities (Grants.gov) by keyword, NAICS code, and set-aside type. Answers 'what's open to bid right now?'",
  {
    keywords: z
      .string()
      .describe("Search term to match in opportunity titles/text (e.g. 'cybersecurity')."),
    sources: z
      .array(z.enum(["sam_gov", "grants_gov"]))
      .optional()
      .describe("Which government data sources to query. Defaults to both."),
    naicsCode: z
      .string()
      .optional()
      .describe("Optional NAICS industry code to narrow SAM.gov results (e.g. '541511')."),
    setAsideCode: z
      .string()
      .optional()
      .describe("Optional SAM.gov set-aside type code (e.g. 'SBA', '8A', 'WOSB', 'SDVOSB', 'HUBZone')."),
    daysBack: z
      .number()
      .int()
      .min(1)
      .max(90)
      .optional()
      .describe("How many days back to search for newly posted opportunities. Default 14."),
    maxResults: z
      .number()
      .int()
      .min(1)
      .max(100)
      .optional()
      .describe("Maximum number of opportunities to return per source. Default 25."),
  },
  async (input) => callToolActor("search_us_gov_rfps_and_grants", input),
);

server.tool(
  "search_us_gov_contract_awards",
  "Queries USAspending.gov (US Treasury) for federal contract and grant awards by keyword, NAICS code, or recipient name. Answers 'who already won contracts in this space, and for how much?'",
  {
    keywords: z
      .string()
      .describe("Search term to match in award descriptions (e.g. 'cybersecurity')."),
    awardCategory: z
      .enum(["contracts", "grants", "all"])
      .optional()
      .describe("Which kind of federal spending to search. Default 'contracts'."),
    naicsCode: z
      .string()
      .optional()
      .describe("Optional NAICS industry code to narrow results (e.g. '541511')."),
    recipientName: z
      .string()
      .optional()
      .describe("Optional recipient name to look up a specific competitor's award history (e.g. 'Booz Allen')."),
    daysBack: z
      .number()
      .int()
      .min(7)
      .max(1095)
      .optional()
      .describe("How many days back to search, based on period of performance start date. Default 90."),
    maxResults: z
      .number()
      .int()
      .min(1)
      .max(100)
      .optional()
      .describe("Maximum number of awards to return per category, sorted by amount descending. Default 25."),
  },
  async (input) => callToolActor("search_us_gov_contract_awards", input),
);

server.tool(
  "get_sec_edgar_company_filings",
  "Pulls recent SEC EDGAR filings (10-K, 10-Q, 8-K, Form 4, S-1, DEF 14A) for one or more stock tickers directly from data.sec.gov. Answers 'how is that contractor performing financially?'",
  {
    tickers: z
      .string()
      .describe("Comma-separated stock tickers (e.g. 'PLTR, LDOS, BAH')."),
    forms: z
      .array(z.enum(["10-K", "10-Q", "8-K", "4", "S-1", "DEF 14A"]))
      .optional()
      .describe("Which SEC form types to include. Defaults to 10-K, 10-Q, 8-K."),
    maxFilingsPerCompany: z
      .number()
      .int()
      .min(1)
      .max(50)
      .optional()
      .describe("Maximum number of most-recent filings to return per company. Default 10."),
  },
  async (input) => callToolActor("get_sec_edgar_company_filings", input),
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error starting us-govcon-financial-mcp server:", error);
  process.exit(1);
});

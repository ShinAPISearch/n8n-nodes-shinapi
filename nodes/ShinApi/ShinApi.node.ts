import {
  type IExecuteSingleFunctions,
  type IN8nHttpFullResponse,
  type INodeExecutionData,
  type INodeType,
  type INodeTypeDescription,
  NodeConnectionTypes,
} from "n8n-workflow";
import { itemsOf } from "./results";

export const QUERY_WORDS =
  "Search query in Japanese. Translate the user's question; keep names such as NISA or iPhone as written.";
export const RESULTS_MAX = 32;
export const RESULTS_DEFAULT = 8;

const listOf =
  "={{ String($value).split(/[,，、]/).map((one) => one.trim()).filter((one) => one) }}";

async function shaped(
  this: IExecuteSingleFunctions,
  _items: INodeExecutionData[],
  response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
  return itemsOf(response.body, this.getNodeParameter("simplify", true) === true);
}

export class ShinApi implements INodeType {
  description: INodeTypeDescription = {
    displayName: "ShinAPI",
    name: "shinApi",
    icon: { light: "file:../../icons/shinapi.svg", dark: "file:../../icons/shinapi.dark.svg" },
    group: ["transform"],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: "Search Japanese web pages",
    defaults: { name: "ShinAPI" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "shinApiApi", required: true }],
    requestDefaults: {
      baseURL: "https://api.shinapi.com",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
    },
    properties: [
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        options: [
          {
            name: "Search",
            value: "search",
            description: "Search Japanese web pages",
            action: "Search web pages",
            routing: {
              request: { method: "POST", url: "/v1/search" },
              output: { postReceive: [shaped] },
            },
          },
        ],
        default: "search",
      },
      {
        displayName: "Query",
        name: "query",
        type: "string",
        required: true,
        default: "",
        placeholder: "e.g. 最低賃金 2025年度 東京都",
        description: QUERY_WORDS,
        displayOptions: { show: { operation: ["search"] } },
        routing: { send: { type: "body", property: "query" } },
      },
      {
        displayName: "Max Results",
        name: "maxResults",
        type: "number",
        typeOptions: { minValue: 1, maxValue: RESULTS_MAX },
        default: RESULTS_DEFAULT,
        description: "Max number of results to return",
        displayOptions: { show: { operation: ["search"] } },
        routing: { send: { type: "body", property: "max_results" } },
      },
      {
        displayName: "Simplify",
        name: "simplify",
        type: "boolean",
        default: true,
        description:
          "Whether to return a simplified version of the response instead of the raw data",
        displayOptions: { show: { operation: ["search"] } },
      },
      {
        displayName: "Options",
        name: "options",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["search"] } },
        options: [
          {
            displayName: "Exclude Domains",
            name: "excludeDomains",
            type: "string",
            default: "",
            placeholder: "e.g. example.co.jp",
            description:
              "Sites to leave out, separated by commas, each a host such as example.co.jp",
            routing: { send: { type: "body", property: "exclude_domains", value: listOf } },
          },
          {
            displayName: "Exclude Text",
            name: "excludeText",
            type: "string",
            default: "",
            description:
              "Phrases to leave out, separated by commas: no passage whose title or text holds one is returned",
            routing: { send: { type: "body", property: "exclude_text", value: listOf } },
          },
          {
            displayName: "Include Domains",
            name: "includeDomains",
            type: "string",
            default: "",
            placeholder: "e.g. nta.go.jp",
            description:
              "Sites to search alone, separated by commas, each a host such as nta.go.jp",
            routing: { send: { type: "body", property: "include_domains", value: listOf } },
          },
        ],
      },
    ],
  };
}

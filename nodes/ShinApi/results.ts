import type { IDataObject, INodeExecutionData } from "n8n-workflow";

export const SIMPLE_FIELDS = [
  "title",
  "url",
  "publisher",
  "published_date",
  "license",
  "attribution",
  "content",
] as const;

const isObject = (value: unknown): value is IDataObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const simple = (result: IDataObject): IDataObject =>
  Object.fromEntries(SIMPLE_FIELDS.map((field) => [field, result[field] ?? null]));

export function itemsOf(response: unknown, simplify: boolean): INodeExecutionData[] {
  if (!isObject(response)) return [{ json: {} }];
  const results = Array.isArray(response.results) ? response.results.filter(isObject) : [];
  if (results.length === 0) return [{ json: response }];
  return results.map((result) => ({ json: simplify ? simple(result) : result }));
}

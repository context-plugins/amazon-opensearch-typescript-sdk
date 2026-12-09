import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The severity of the Auto-Tune action. Valid values are LOW, MEDIUM, and HIGH. */
export const SeverityAmazonOpenSearchServiceEsApi = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type SeverityAmazonOpenSearchServiceEsApi =
  | (typeof SeverityAmazonOpenSearchServiceEsApi)[keyof typeof SeverityAmazonOpenSearchServiceEsApi]
  | (string & {});

export const severityAmazonOpenSearchServiceEsApiSchema: EnumSchema<SeverityAmazonOpenSearchServiceEsApi> =
  s.enumOf<SeverityAmazonOpenSearchServiceEsApi>(SeverityAmazonOpenSearchServiceEsApi);

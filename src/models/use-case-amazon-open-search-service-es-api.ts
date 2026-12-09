import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The primary use case for the domain. */
export const UseCaseAmazonOpenSearchServiceEsApi = {
  Search: "SEARCH",
  Vector: "VECTOR",
  Observability: "OBSERVABILITY",
  Mixed: "MIXED",
} as const;
export type UseCaseAmazonOpenSearchServiceEsApi =
  | (typeof UseCaseAmazonOpenSearchServiceEsApi)[keyof typeof UseCaseAmazonOpenSearchServiceEsApi]
  | (string & {});

export const useCaseAmazonOpenSearchServiceEsApiSchema: EnumSchema<UseCaseAmazonOpenSearchServiceEsApi> =
  s.enumOf<UseCaseAmazonOpenSearchServiceEsApi>(UseCaseAmazonOpenSearchServiceEsApi);

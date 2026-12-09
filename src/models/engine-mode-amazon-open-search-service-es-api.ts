import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The engine mode for the domain. */
export const EngineModeAmazonOpenSearchServiceEsApi = {
  General: "GENERAL",
  Optimized: "OPTIMIZED",
} as const;
export type EngineModeAmazonOpenSearchServiceEsApi =
  | (typeof EngineModeAmazonOpenSearchServiceEsApi)[keyof typeof EngineModeAmazonOpenSearchServiceEsApi]
  | (string & {});

export const engineModeAmazonOpenSearchServiceEsApiSchema: EnumSchema<EngineModeAmazonOpenSearchServiceEsApi> =
  s.enumOf<EngineModeAmazonOpenSearchServiceEsApi>(EngineModeAmazonOpenSearchServiceEsApi);

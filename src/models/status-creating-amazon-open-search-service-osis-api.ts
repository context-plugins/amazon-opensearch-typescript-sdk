import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the pipeline endpoint. */
export const StatusCreatingAmazonOpenSearchServiceOsisApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  Revoking: "REVOKING",
  Revoked: "REVOKED",
} as const;
export type StatusCreatingAmazonOpenSearchServiceOsisApi =
  | (typeof StatusCreatingAmazonOpenSearchServiceOsisApi)[keyof typeof StatusCreatingAmazonOpenSearchServiceOsisApi]
  | (string & {});

export const statusCreatingAmazonOpenSearchServiceOsisApiSchema: EnumSchema<StatusCreatingAmazonOpenSearchServiceOsisApi> =
  s.enumOf<StatusCreatingAmazonOpenSearchServiceOsisApi>(StatusCreatingAmazonOpenSearchServiceOsisApi);

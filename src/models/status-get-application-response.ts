import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the OpenSearch application. Possible values: CREATING, UPDATING, DELETING,
 * FAILED, ACTIVE, and DELETED.
 */
export const StatusGetApplicationResponse = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type StatusGetApplicationResponse =
  | (typeof StatusGetApplicationResponse)[keyof typeof StatusGetApplicationResponse]
  | (string & {});

export const statusGetApplicationResponseSchema: EnumSchema<StatusGetApplicationResponse> =
  s.enumOf<StatusGetApplicationResponse>(StatusGetApplicationResponse);

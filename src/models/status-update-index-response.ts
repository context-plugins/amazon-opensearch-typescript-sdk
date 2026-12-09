import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the index update operation. */
export const StatusUpdateIndexResponse = {
  Created: "CREATED",
  Updated: "UPDATED",
  Deleted: "DELETED",
} as const;
export type StatusUpdateIndexResponse =
  | (typeof StatusUpdateIndexResponse)[keyof typeof StatusUpdateIndexResponse]
  | (string & {});

export const statusUpdateIndexResponseSchema: EnumSchema<StatusUpdateIndexResponse> =
  s.enumOf<StatusUpdateIndexResponse>(StatusUpdateIndexResponse);

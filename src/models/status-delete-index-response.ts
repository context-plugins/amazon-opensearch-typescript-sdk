import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the index deletion operation. */
export const StatusDeleteIndexResponse = {
  Created: "CREATED",
  Updated: "UPDATED",
  Deleted: "DELETED",
} as const;
export type StatusDeleteIndexResponse =
  | (typeof StatusDeleteIndexResponse)[keyof typeof StatusDeleteIndexResponse]
  | (string & {});

export const statusDeleteIndexResponseSchema: EnumSchema<StatusDeleteIndexResponse> =
  s.enumOf<StatusDeleteIndexResponse>(StatusDeleteIndexResponse);

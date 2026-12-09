import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateIndexResponseSchema,
  type StatusUpdateIndexResponse,
} from "./status-update-index-response.js";

export type UpdateIndexResponse = {
  /** The status of the index update operation. */
  status: StatusUpdateIndexResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIndexResponseSchema: Schema<UpdateIndexResponse> = s.object<UpdateIndexResponse>(
  {
    status: statusUpdateIndexResponseSchema,
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

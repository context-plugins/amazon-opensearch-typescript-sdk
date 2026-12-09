import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteIndexResponseSchema,
  type StatusDeleteIndexResponse,
} from "./status-delete-index-response.js";

export type DeleteIndexResponse = {
  /** The status of the index deletion operation. */
  status: StatusDeleteIndexResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIndexResponseSchema: Schema<DeleteIndexResponse> = s.object<DeleteIndexResponse>(
  {
    status: statusDeleteIndexResponseSchema,
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

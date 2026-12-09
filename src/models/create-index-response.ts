import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonOpenSearchServiceIndexApiSchema,
  type StatusAmazonOpenSearchServiceIndexApi,
} from "./status-amazon-open-search-service-index-api.js";

export type CreateIndexResponse = {
  /** The status of the index creation operation. */
  status: StatusAmazonOpenSearchServiceIndexApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIndexResponseSchema: Schema<CreateIndexResponse> = s.object<CreateIndexResponse>(
  {
    status: statusAmazonOpenSearchServiceIndexApiSchema,
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

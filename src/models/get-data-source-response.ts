import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceTypeSchema, type DataSourceType } from "./data-source-type.js";
import {
  statusAmazonOpenSearchServiceDataSourceApiSchema,
  type StatusAmazonOpenSearchServiceDataSourceApi,
} from "./status-amazon-open-search-service-data-source-api.js";

export type GetDataSourceResponse = {
  /** Exactly one member is set. */
  dataSourceType?: DataSourceType;
  /** The name of the data source. */
  name?: string;
  /** A description of the data source. */
  description?: string;
  /** The status of the data source. */
  status?: StatusAmazonOpenSearchServiceDataSourceApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataSourceResponseSchema: Schema<GetDataSourceResponse> = s.object<GetDataSourceResponse>(
  {
    dataSourceType: s.optional(s.lazy(() => dataSourceTypeSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonOpenSearchServiceDataSourceApiSchema)),
    _keysMap: {
      dataSourceType: "DataSourceType",
      name: "Name",
      description: "Description",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

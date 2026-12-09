import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceDetailsSchema, type DataSourceDetails } from "./data-source-details.js";

export type ListDataSourcesResponse = {
  /** A list of data sources associated with specified domain. */
  dataSources?: DataSourceDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSourcesResponseSchema: Schema<ListDataSourcesResponse> =
  s.object<ListDataSourcesResponse>(
    {
      dataSources: s.optional(s.array(s.lazy(() => dataSourceDetailsSchema))),
      _keysMap: {
        dataSources: "DataSources",
      },
    },
    { additionalProperties: s.json() },
  );

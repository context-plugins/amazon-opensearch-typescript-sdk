import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directQueryDataSourceSchema, type DirectQueryDataSource } from "./direct-query-data-source.js";

export type ListDirectQueryDataSourcesResponse = {
  nextToken?: string;
  /**
   * A list of the direct query data sources that are returned by the ListDirectQueryDataSources API
   * operation.
   */
  directQueryDataSources?: DirectQueryDataSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDirectQueryDataSourcesResponseSchema: Schema<ListDirectQueryDataSourcesResponse> =
  s.object<ListDirectQueryDataSourcesResponse>(
    {
      nextToken: s.optional(s.string()),
      directQueryDataSources: s.optional(s.array(s.lazy(() => directQueryDataSourceSchema))),
      _keysMap: {
        nextToken: "NextToken",
        directQueryDataSources: "DirectQueryDataSources",
      },
    },
    { additionalProperties: s.json() },
  );

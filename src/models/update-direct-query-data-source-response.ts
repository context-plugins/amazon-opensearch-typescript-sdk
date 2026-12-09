import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDirectQueryDataSourceResponse = {
  /** The unique, system-generated identifier that represents the data source. */
  dataSourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDirectQueryDataSourceResponseSchema: Schema<UpdateDirectQueryDataSourceResponse> =
  s.object<UpdateDirectQueryDataSourceResponse>(
    {
      dataSourceArn: s.optional(s.string()),
      _keysMap: {
        dataSourceArn: "DataSourceArn",
      },
    },
    { additionalProperties: s.json() },
  );

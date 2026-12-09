import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directQueryDataSourceTypeSchema,
  type DirectQueryDataSourceType,
} from "./direct-query-data-source-type.js";

export type OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource = {
  /** Exactly one member is set. */
  dataSourceType: DirectQueryDataSourceType;
  /** An optional text field for providing additional context and details about the data source. */
  description?: string;
  /**
   * An optional list of Amazon Resource Names (ARNs) for the OpenSearch collections that are
   * associated with the direct query data source. This field is required for CloudWatchLogs and
   * SecurityLake datasource types.
   */
  openSearchArns?: string[];
  /**
   * An optional IAM access policy document that defines the updated permissions for accessing the
   * direct query data source. The policy document must be in valid JSON format and follow IAM
   * policy syntax. If not specified, the existing access policy if present remains unchanged.
   */
  dataSourceAccessPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSourceSchema: Schema<OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource> =
  s.object<OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource>(
    {
      dataSourceType: directQueryDataSourceTypeSchema,
      description: s.optional(s.string()),
      openSearchArns: s.optional(s.array(s.string())),
      dataSourceAccessPolicy: s.optional(s.string()),
      _keysMap: {
        dataSourceType: "DataSourceType",
        description: "Description",
        openSearchArns: "OpenSearchArns",
        dataSourceAccessPolicy: "DataSourceAccessPolicy",
      },
    },
    { additionalProperties: s.json() },
  );

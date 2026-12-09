import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directQueryDataSourceTypeSchema,
  type DirectQueryDataSourceType,
} from "./direct-query-data-source-type.js";

export type GetDirectQueryDataSourceResponse = {
  /**
   * A unique, user-defined label to identify the data source within your OpenSearch Service
   * environment.
   */
  dataSourceName?: string;
  /** Exactly one member is set. */
  dataSourceType?: DirectQueryDataSourceType;
  /** A description that provides additional context and details about the data source. */
  description?: string;
  /**
   * A list of Amazon Resource Names (ARNs) for the OpenSearch collections that are associated with
   * the direct query data source.
   */
  openSearchArns?: string[];
  /**
   * The IAM access policy document that defines the permissions for accessing the direct query data
   * source. Returns the current policy configuration in JSON format, or null if no custom policy is
   * configured.
   */
  dataSourceAccessPolicy?: string;
  /** The unique, system-generated identifier that represents the data source. */
  dataSourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDirectQueryDataSourceResponseSchema: Schema<GetDirectQueryDataSourceResponse> =
  s.object<GetDirectQueryDataSourceResponse>(
    {
      dataSourceName: s.optional(s.string()),
      dataSourceType: s.optional(s.lazy(() => directQueryDataSourceTypeSchema)),
      description: s.optional(s.string()),
      openSearchArns: s.optional(s.array(s.string())),
      dataSourceAccessPolicy: s.optional(s.string()),
      dataSourceArn: s.optional(s.string()),
      _keysMap: {
        dataSourceName: "DataSourceName",
        dataSourceType: "DataSourceType",
        description: "Description",
        openSearchArns: "OpenSearchArns",
        dataSourceAccessPolicy: "DataSourceAccessPolicy",
        dataSourceArn: "DataSourceArn",
      },
    },
    { additionalProperties: s.json() },
  );

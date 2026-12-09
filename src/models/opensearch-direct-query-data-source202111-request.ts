import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directQueryDataSourceTypeSchema,
  type DirectQueryDataSourceType,
} from "./direct-query-data-source-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type OpensearchDirectQueryDataSource202111Request = {
  /**
   * A unique, user-defined label to identify the data source within your OpenSearch Service
   * environment.
   */
  dataSourceName: string;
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
   * An optional IAM access policy document that defines the permissions for accessing the data
   * source. The policy document must be in valid JSON format and follow IAM policy syntax.
   */
  dataSourceAccessPolicy?: string;
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDirectQueryDataSource202111RequestSchema: Schema<OpensearchDirectQueryDataSource202111Request> =
  s.object<OpensearchDirectQueryDataSource202111Request>(
    {
      dataSourceName: s.string(),
      dataSourceType: directQueryDataSourceTypeSchema,
      description: s.optional(s.string()),
      openSearchArns: s.optional(s.array(s.string())),
      dataSourceAccessPolicy: s.optional(s.string()),
      tagList: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dataSourceName: "DataSourceName",
        dataSourceType: "DataSourceType",
        description: "Description",
        openSearchArns: "OpenSearchArns",
        dataSourceAccessPolicy: "DataSourceAccessPolicy",
        tagList: "TagList",
      },
    },
    { additionalProperties: s.json() },
  );

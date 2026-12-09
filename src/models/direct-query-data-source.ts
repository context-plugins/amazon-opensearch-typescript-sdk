import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directQueryDataSourceTypeSchema,
  type DirectQueryDataSourceType,
} from "./direct-query-data-source-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type DirectQueryDataSource = {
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
  /** The unique, system-generated identifier that represents the data source. */
  dataSourceArn?: string;
  /** A list of tags attached to a direct query data source. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directQueryDataSourceSchema: Schema<DirectQueryDataSource> = s.object<DirectQueryDataSource>(
  {
    dataSourceName: s.optional(s.string()),
    dataSourceType: s.optional(s.lazy(() => directQueryDataSourceTypeSchema)),
    description: s.optional(s.string()),
    openSearchArns: s.optional(s.array(s.string())),
    dataSourceArn: s.optional(s.string()),
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      dataSourceName: "DataSourceName",
      dataSourceType: "DataSourceType",
      description: "Description",
      openSearchArns: "OpenSearchArns",
      dataSourceArn: "DataSourceArn",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);

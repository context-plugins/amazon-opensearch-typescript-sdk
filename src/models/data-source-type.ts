import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3GlueDataCatalogSchema, type S3GlueDataCatalog } from "./s3-glue-data-catalog.js";

/** Exactly one member is set. */
export type DataSourceType = {
  s3GlueDataCatalog?: S3GlueDataCatalog;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceTypeSchema: Schema<DataSourceType> = s.object<DataSourceType>(
  {
    s3GlueDataCatalog: s.optional(s.lazy(() => s3GlueDataCatalogSchema)),
    _keysMap: {
      s3GlueDataCatalog: "S3GlueDataCatalog",
    },
  },
  { additionalProperties: s.json() },
);

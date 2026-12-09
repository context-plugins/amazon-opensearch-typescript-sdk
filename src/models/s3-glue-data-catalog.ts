import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3GlueDataCatalog = {
  /** >The Amazon Resource Name (ARN) for the S3 Glue Data Catalog. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3GlueDataCatalogSchema: Schema<S3GlueDataCatalog> = s.object<S3GlueDataCatalog>(
  {
    roleArn: s.optional(s.string()),
    _keysMap: {
      roleArn: "RoleArn",
    },
  },
  { additionalProperties: s.json() },
);

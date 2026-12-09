import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackageSource = {
  /** The name of the Amazon S3 bucket containing the package. */
  s3BucketName?: string;
  /** Key (file name) of the package. */
  s3Key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageSourceSchema: Schema<PackageSource> = s.object<PackageSource>(
  {
    s3BucketName: s.optional(s.string()),
    s3Key: s.optional(s.string()),
    _keysMap: {
      s3BucketName: "S3BucketName",
      s3Key: "S3Key",
    },
  },
  { additionalProperties: s.json() },
);

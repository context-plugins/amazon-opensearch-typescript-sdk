import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityLakeDirectQueryDataSource = {
  /**
   * The unique identifier of the IAM role that grants OpenSearch Service permission to access the
   * specified data source.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityLakeDirectQueryDataSourceSchema: Schema<SecurityLakeDirectQueryDataSource> =
  s.object<SecurityLakeDirectQueryDataSource>(
    {
      roleArn: s.string(),
      _keysMap: {
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );

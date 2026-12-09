import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSource = {
  dataSourceArn?: string;
  /** Detailed description of a data source. */
  dataSourceDescription?: string;
  /** The ARN of the IAM role to be used for cross account/region data source association. */
  iamRoleForDataSourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSchema: Schema<DataSource> = s.object<DataSource>(
  {
    dataSourceArn: s.optional(s.string()),
    dataSourceDescription: s.optional(s.string()),
    iamRoleForDataSourceArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

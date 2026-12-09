import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MigrationSource = {
  /** The Amazon Resource Name (ARN) of the data source to migrate saved objects from. */
  datasourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const migrationSourceSchema: Schema<MigrationSource> = s.object<MigrationSource>(
  {
    datasourceArn: s.string(),
  },
  { additionalProperties: s.json() },
);

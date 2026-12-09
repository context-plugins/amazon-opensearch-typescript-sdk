import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { migrationErrorSchema, type MigrationError } from "./migration-error.js";
import { migrationSourceSchema, type MigrationSource } from "./migration-source.js";

export type GetMigrationResponse = {
  /** The unique identifier of the migration job. */
  migrationId?: string;
  /**
   * The current status of the migration job. Valid values are PENDING, IN_PROGRESS, SUCCEEDED, and
   * FAILED.
   */
  status?: string;
  /** The unique identifier of the OpenSearch application associated with the migration. */
  applicationId?: string;
  source?: MigrationSource;
  /** The number of saved objects exported from the source data source. */
  exportedCount?: number;
  /** The number of saved objects successfully imported into the target workspace. */
  importedCount?: number;
  error?: MigrationError;
  /** The date and time when the migration job was created. */
  createdAt?: Date;
  /** The date and time when the migration job was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMigrationResponseSchema: Schema<GetMigrationResponse> = s.object<GetMigrationResponse>(
  {
    migrationId: s.optional(s.string()),
    status: s.optional(s.string()),
    applicationId: s.optional(s.string()),
    source: s.optional(s.lazy(() => migrationSourceSchema)),
    exportedCount: s.optional(s.int()),
    importedCount: s.optional(s.int()),
    error: s.optional(s.lazy(() => migrationErrorSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMigrationResponse = {
  /** The unique identifier of the migration job. */
  migrationId?: string;
  /**
   * The initial status of the migration job. The status is PENDING when a migration is first
   * created.
   */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMigrationResponseSchema: Schema<StartMigrationResponse> = s.object<StartMigrationResponse>(
  {
    migrationId: s.optional(s.string()),
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

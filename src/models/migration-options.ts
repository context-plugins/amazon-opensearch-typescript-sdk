import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportOptionsSchema, type ExportOptions } from "./export-options.js";
import { migrationSourceSchema, type MigrationSource } from "./migration-source.js";
import { migrationWorkspaceSchema, type MigrationWorkspace } from "./migration-workspace.js";

export type MigrationOptions = {
  source: MigrationSource;
  workspace: MigrationWorkspace;
  exportOptions?: ExportOptions;
  /**
   * The strategy for resolving conflicts when saved objects already exist in the target workspace.
   * Valid values are CREATE_NEW_COPIES, which creates new objects with unique IDs, and overwrite,
   * which replaces existing objects.
   */
  conflictResolution?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const migrationOptionsSchema: Schema<MigrationOptions> = s.object<MigrationOptions>(
  {
    source: migrationSourceSchema,
    workspace: migrationWorkspaceSchema,
    exportOptions: s.optional(s.lazy(() => exportOptionsSchema)),
    conflictResolution: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

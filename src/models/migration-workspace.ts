import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MigrationWorkspace = {
  /**
   * The unique identifier of an existing workspace to use as the migration target. Specify either
   * this parameter or createWorkspace.
   */
  workspaceId?: string;
  /**
   * Specifies whether to create a new workspace as the migration target. If true, you must also
   * specify name.
   */
  createWorkspace?: boolean;
  /** The name of the new workspace to create. Required when createWorkspace is true. */
  name?: string;
  /** The type of the new workspace to create. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const migrationWorkspaceSchema: Schema<MigrationWorkspace> = s.object<MigrationWorkspace>(
  {
    workspaceId: s.optional(s.string()),
    createWorkspace: s.optional(s.boolean()),
    name: s.optional(s.string()),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

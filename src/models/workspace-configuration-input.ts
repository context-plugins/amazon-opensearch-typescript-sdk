import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspaceConfigurationInput = {
  /**
   * The name of the workspace to create. Must be between 1 and 40 characters and can contain
   * alphanumeric characters, parentheses, brackets, hyphens, underscores, and spaces.
   */
  name: string;
  /**
   * The type of workspace to create, which determines the use-case features enabled for the
   * workspace. Valid values are OBSERVABILITY, SECURITY_ANALYTICS, and SEARCH.
   */
  workspaceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceConfigurationInputSchema: Schema<WorkspaceConfigurationInput> =
  s.object<WorkspaceConfigurationInput>(
    {
      name: s.string(),
      workspaceType: s.string(),
    },
    { additionalProperties: s.json() },
  );

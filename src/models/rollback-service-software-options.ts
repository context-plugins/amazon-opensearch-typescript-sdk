import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackServiceSoftwareOptions = {
  /** The current service software version on the domain. */
  currentVersion?: string;
  /** The service software version that the domain will roll back to. */
  newVersion?: string;
  /** Whether a service software rollback is available for the domain. */
  rollbackAvailable?: boolean;
  /** A description of the rollback status. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackServiceSoftwareOptionsSchema: Schema<RollbackServiceSoftwareOptions> =
  s.object<RollbackServiceSoftwareOptions>(
    {
      currentVersion: s.optional(s.string()),
      newVersion: s.optional(s.string()),
      rollbackAvailable: s.optional(s.boolean()),
      description: s.optional(s.string()),
      _keysMap: {
        currentVersion: "CurrentVersion",
        newVersion: "NewVersion",
        rollbackAvailable: "RollbackAvailable",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );

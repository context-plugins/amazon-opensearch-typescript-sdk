import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of dry run to perform. Basic only returns the type of deployment (blue/green or dynamic)
 * that the update will cause. Verbose runs an additional check to validate the changes you're
 * making. For more information, see Validating a domain update.
 */
export const DryRunMode = {
  Basic: "Basic",
  Verbose: "Verbose",
} as const;
export type DryRunMode = (typeof DryRunMode)[keyof typeof DryRunMode] | (string & {});

export const dryRunModeSchema: EnumSchema<DryRunMode> = s.enumOf<DryRunMode>(DryRunMode);

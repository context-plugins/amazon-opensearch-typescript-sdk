import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The desired state of the natural language query generation feature. Valid values are ENABLED and
 * DISABLED.
 */
export const DesiredState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DesiredState = (typeof DesiredState)[keyof typeof DesiredState] | (string & {});

export const desiredStateSchema: EnumSchema<DesiredState> = s.enumOf<DesiredState>(DesiredState);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the unit of a maintenance schedule duration. Valid value is HOURS. See the Developer
 * Guide for more information.
 */
export const UnitEsDuration = {
  Hours: "HOURS",
} as const;
export type UnitEsDuration = (typeof UnitEsDuration)[keyof typeof UnitEsDuration] | (string & {});

export const unitEsDurationSchema: EnumSchema<UnitEsDuration> = s.enumOf<UnitEsDuration>(UnitEsDuration);

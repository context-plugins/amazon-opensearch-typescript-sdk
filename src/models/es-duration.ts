import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitEsDurationSchema, type UnitEsDuration } from "./unit-es-duration.js";

export type EsDuration = {
  /**
   * Integer to specify the value of a maintenance schedule duration. See the Developer Guide for
   * more information.
   */
  value?: number;
  /**
   * Specifies the unit of a maintenance schedule duration. Valid value is HOURS. See the Developer
   * Guide for more information.
   */
  unit?: UnitEsDuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDurationSchema: Schema<EsDuration> = s.object<EsDuration>(
  {
    value: s.optional(s.int()),
    unit: s.optional(s.lazy(() => unitEsDurationSchema)),
    _keysMap: {
      value: "Value",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);

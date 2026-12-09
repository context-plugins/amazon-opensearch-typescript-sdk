import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";

export type Duration = {
  /** Integer to specify the value of a maintenance schedule duration. */
  value?: number;
  /** The unit of measurement for the duration of a maintenance schedule. */
  unit?: Unit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const durationSchema: Schema<Duration> = s.object<Duration>(
  {
    value: s.optional(s.int()),
    unit: s.optional(s.lazy(() => unitSchema)),
    _keysMap: {
      value: "Value",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);

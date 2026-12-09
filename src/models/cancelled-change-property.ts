import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelledChangeProperty = {
  /** The name of the property whose change was cancelled. */
  propertyName?: string;
  /**
   * The pending value of the property that was cancelled. This would have been the eventual value
   * of the property if the chance had not been cancelled.
   */
  cancelledValue?: string;
  /** The current value of the property, after the change was cancelled. */
  activeValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelledChangePropertySchema: Schema<CancelledChangeProperty> =
  s.object<CancelledChangeProperty>(
    {
      propertyName: s.optional(s.string()),
      cancelledValue: s.optional(s.string()),
      activeValue: s.optional(s.string()),
      _keysMap: {
        propertyName: "PropertyName",
        cancelledValue: "CancelledValue",
        activeValue: "ActiveValue",
      },
    },
    { additionalProperties: s.json() },
  );

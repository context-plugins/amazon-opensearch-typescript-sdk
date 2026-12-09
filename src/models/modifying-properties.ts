import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { valueTypeSchema, type ValueType } from "./value-type.js";

export type ModifyingProperties = {
  /** The name of the property that is currently being modified. */
  name?: string;
  /** The current value of the domain property that is being modified. */
  activeValue?: string;
  /** The value that the property that is currently being modified will eventually have. */
  pendingValue?: string;
  /**
   * The type of value that is currently being modified. Properties can have two types: PLAIN_TEXT:
   * Contain direct values such as "1", "True", or "c5.large.search". STRINGIFIED_JSON: Contain
   * content in JSON format, such as {"Enabled":"True"}".
   */
  valueType?: ValueType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyingPropertiesSchema: Schema<ModifyingProperties> = s.object<ModifyingProperties>(
  {
    name: s.optional(s.string()),
    activeValue: s.optional(s.string()),
    pendingValue: s.optional(s.string()),
    valueType: s.optional(s.lazy(() => valueTypeSchema)),
    _keysMap: {
      name: "Name",
      activeValue: "ActiveValue",
      pendingValue: "PendingValue",
      valueType: "ValueType",
    },
  },
  { additionalProperties: s.json() },
);

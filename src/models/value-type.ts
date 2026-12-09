import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of value that is currently being modified. Properties can have two types: PLAIN_TEXT:
 * Contain direct values such as "1", "True", or "c5.large.search". STRINGIFIED_JSON: Contain
 * content in JSON format, such as {"Enabled":"True"}".
 */
export const ValueType = {
  PlainText: "PLAIN_TEXT",
  StringifiedJson: "STRINGIFIED_JSON",
} as const;
export type ValueType = (typeof ValueType)[keyof typeof ValueType] | (string & {});

export const valueTypeSchema: EnumSchema<ValueType> = s.enumOf<ValueType>(ValueType);

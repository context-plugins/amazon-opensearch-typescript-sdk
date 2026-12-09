import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the comparison treats this field. */
export const Policy = {
  Redacted: "redacted",
} as const;
export type Policy = (typeof Policy)[keyof typeof Policy] | (string & {});

export const policySchema: EnumSchema<Policy> = s.enumOf<Policy>(Policy);

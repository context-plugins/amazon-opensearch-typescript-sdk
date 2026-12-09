import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation that was performed on the package scope. */
export const Operation = {
  Add: "ADD",
  Override: "OVERRIDE",
  Remove: "REMOVE",
} as const;
export type Operation = (typeof Operation)[keyof typeof Operation] | (string & {});

export const operationSchema: EnumSchema<Operation> = s.enumOf<Operation>(Operation);

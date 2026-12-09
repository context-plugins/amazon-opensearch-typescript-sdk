import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the entity. */
export const State = {
  RequiresIndexDocuments: "RequiresIndexDocuments",
  Processing: "Processing",
  Active: "Active",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);

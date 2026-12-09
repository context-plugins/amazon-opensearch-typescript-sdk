import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides the OptionState for the Elasticsearch domain. */
export const StateEsOptionStatus = {
  RequiresIndexDocuments: "RequiresIndexDocuments",
  Processing: "Processing",
  Active: "Active",
} as const;
export type StateEsOptionStatus =
  | (typeof StateEsOptionStatus)[keyof typeof StateEsOptionStatus]
  | (string & {});

export const stateEsOptionStatusSchema: EnumSchema<StateEsOptionStatus> =
  s.enumOf<StateEsOptionStatus>(StateEsOptionStatus);

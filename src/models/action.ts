import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action that the service takes. */
export const Action = {
  AutomaticCutoverToPrimaryCluster: "AutomaticCutoverToPrimaryCluster",
  DeletePrimaryCluster: "DeletePrimaryCluster",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);

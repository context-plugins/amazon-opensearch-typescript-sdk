import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Ends the retention period now. Valid only after cutover completes. */
export const RetentionAction = {
  RollbackToPrimaryCluster: "RollbackToPrimaryCluster",
  DeletePrimaryCluster: "DeletePrimaryCluster",
} as const;
export type RetentionAction = (typeof RetentionAction)[keyof typeof RetentionAction] | (string & {});

export const retentionActionSchema: EnumSchema<RetentionAction> = s.enumOf<RetentionAction>(RetentionAction);

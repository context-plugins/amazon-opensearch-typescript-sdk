import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The cluster to cut over to. ClonedCluster makes the cloned cluster serve the domain.
 * PrimaryCluster keeps the primary cluster and ends the upgrade.
 */
export const TargetCutoverRequestOptions = {
  ClonedCluster: "ClonedCluster",
  PrimaryCluster: "PrimaryCluster",
} as const;
export type TargetCutoverRequestOptions =
  | (typeof TargetCutoverRequestOptions)[keyof typeof TargetCutoverRequestOptions]
  | (string & {});

export const targetCutoverRequestOptionsSchema: EnumSchema<TargetCutoverRequestOptions> =
  s.enumOf<TargetCutoverRequestOptions>(TargetCutoverRequestOptions);

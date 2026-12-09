import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetCutoverRequestOptionsSchema,
  type TargetCutoverRequestOptions,
} from "./target-cutover-request-options.js";

export type CutoverRequestOptions = {
  /**
   * The cluster to cut over to. ClonedCluster makes the cloned cluster serve the domain.
   * PrimaryCluster keeps the primary cluster and ends the upgrade.
   */
  target: TargetCutoverRequestOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cutoverRequestOptionsSchema: Schema<CutoverRequestOptions> = s.object<CutoverRequestOptions>(
  {
    target: targetCutoverRequestOptionsSchema,
    _keysMap: {
      target: "Target",
    },
  },
  { additionalProperties: s.json() },
);

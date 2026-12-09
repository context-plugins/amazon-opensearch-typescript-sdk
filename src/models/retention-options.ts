import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retentionActionSchema, type RetentionAction } from "./retention-action.js";

/** Exactly one member is set. */
export type RetentionOptions = {
  /**
   * The number of hours to keep the cluster that you cut over from. The retention period starts
   * when cutover completes. The minimum is 1 hour. In an UpdateClone response after cutover
   * completes, this value is the number of hours remaining in the retention period, rounded up.
   */
  retentionInHours?: number;
  /** Ends the retention period now. Valid only after cutover completes. */
  retentionAction?: RetentionAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retentionOptionsSchema: Schema<RetentionOptions> = s.object<RetentionOptions>(
  {
    retentionInHours: s.optional(s.int()),
    retentionAction: s.optional(s.lazy(() => retentionActionSchema)),
    _keysMap: {
      retentionInHours: "RetentionInHours",
      retentionAction: "RetentionAction",
    },
  },
  { additionalProperties: s.json() },
);

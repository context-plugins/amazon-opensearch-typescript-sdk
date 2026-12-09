import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsDomainConfigCancel201511Request = {
  /**
   * When set to True, returns the list of change IDs and properties that will be cancelled without
   * actually cancelling the change.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainConfigCancel201511RequestSchema: Schema<EsDomainConfigCancel201511Request> =
  s.object<EsDomainConfigCancel201511Request>(
    {
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );

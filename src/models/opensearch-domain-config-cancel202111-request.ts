import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainConfigCancel202111Request = {
  /**
   * When set to True, returns the list of change IDs and properties that will be cancelled without
   * actually cancelling the change.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainConfigCancel202111RequestSchema: Schema<OpensearchDomainConfigCancel202111Request> =
  s.object<OpensearchDomainConfigCancel202111Request>(
    {
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );

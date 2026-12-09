import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cancelledChangePropertySchema, type CancelledChangeProperty } from "./cancelled-change-property.js";

export type CancelDomainConfigChangeResponse = {
  /** The unique identifiers of the changes that were cancelled. */
  cancelledChangeIds?: string[];
  /** The domain change properties that were cancelled. */
  cancelledChangeProperties?: CancelledChangeProperty[];
  /** Whether or not the request was a dry run. If True, the changes were not actually cancelled. */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelDomainConfigChangeResponseSchema: Schema<CancelDomainConfigChangeResponse> =
  s.object<CancelDomainConfigChangeResponse>(
    {
      cancelledChangeIds: s.optional(s.array(s.string())),
      cancelledChangeProperties: s.optional(s.array(s.lazy(() => cancelledChangePropertySchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        cancelledChangeIds: "CancelledChangeIds",
        cancelledChangeProperties: "CancelledChangeProperties",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );

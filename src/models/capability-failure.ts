import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type CapabilityFailure = {
  /** The reason for the capability failure. Possible values: KMS_KEY_INSUFFICIENT_PERMISSION. */
  reason?: Reason;
  /** Additional details about the capability failure. */
  details?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilityFailureSchema: Schema<CapabilityFailure> = s.object<CapabilityFailure>(
  {
    reason: s.optional(s.lazy(() => reasonSchema)),
    details: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

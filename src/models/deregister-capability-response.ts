import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type DeregisterCapabilityResponse = {
  /**
   * The status of the deregistration operation. Returns deleting when the capability is being
   * removed.
   */
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterCapabilityResponseSchema: Schema<DeregisterCapabilityResponse> =
  s.object<DeregisterCapabilityResponse>(
    {
      status: s.optional(s.lazy(() => statusSchema)),
    },
    { additionalProperties: s.json() },
  );

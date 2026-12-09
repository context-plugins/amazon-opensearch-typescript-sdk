import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capabilityExtendedResponseConfigSchema,
  type CapabilityExtendedResponseConfig,
} from "./capability-extended-response-config.js";
import { capabilityFailureSchema, type CapabilityFailure } from "./capability-failure.js";
import { statusVariantTdukchSchema, type StatusVariantTdukch } from "./status-variant-tdukch.js";

export type GetCapabilityResponse = {
  /** The name of the capability. */
  capabilityName?: string;
  /** The unique identifier of the OpenSearch UI application. */
  applicationId?: string;
  /**
   * The current status of the capability. Possible values: creating, create_failed, active,
   * updating, update_failed, deleting, delete_failed.
   */
  status?: StatusVariantTdukch;
  /** Exactly one member is set. */
  capabilityConfig?: CapabilityExtendedResponseConfig;
  /**
   * A list of failures associated with the capability, if any. Each failure includes a reason and
   * details about what went wrong.
   */
  failures?: CapabilityFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapabilityResponseSchema: Schema<GetCapabilityResponse> = s.object<GetCapabilityResponse>(
  {
    capabilityName: s.optional(s.string()),
    applicationId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusVariantTdukchSchema)),
    capabilityConfig: s.optional(s.lazy(() => capabilityExtendedResponseConfigSchema)),
    failures: s.optional(s.array(s.lazy(() => capabilityFailureSchema))),
  },
  { additionalProperties: s.json() },
);

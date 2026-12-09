import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capabilityBaseResponseConfigSchema,
  type CapabilityBaseResponseConfig,
} from "./capability-base-response-config.js";
import { statusVariantTdukchSchema, type StatusVariantTdukch } from "./status-variant-tdukch.js";

export type RegisterCapabilityResponse = {
  /** The name of the registered capability. */
  capabilityName?: string;
  /** The unique identifier of the OpenSearch UI application. */
  applicationId?: string;
  /**
   * The current status of the capability. Possible values: creating, create_failed, active,
   * updating, update_failed, deleting, delete_failed.
   */
  status?: StatusVariantTdukch;
  /** Exactly one member is set. */
  capabilityConfig?: CapabilityBaseResponseConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerCapabilityResponseSchema: Schema<RegisterCapabilityResponse> =
  s.object<RegisterCapabilityResponse>(
    {
      capabilityName: s.optional(s.string()),
      applicationId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantTdukchSchema)),
      capabilityConfig: s.optional(s.lazy(() => capabilityBaseResponseConfigSchema)),
    },
    { additionalProperties: s.json() },
  );

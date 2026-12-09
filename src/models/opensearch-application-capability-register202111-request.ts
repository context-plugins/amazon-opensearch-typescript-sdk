import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capabilityBaseRequestConfigSchema,
  type CapabilityBaseRequestConfig,
} from "./capability-base-request-config.js";

export type OpensearchApplicationCapabilityRegister202111Request = {
  /**
   * The name of the capability to register. Must be between 3 and 30 characters and contain only
   * alphanumeric characters and hyphens. This identifies the type of capability being enabled for
   * the application. For registering AI Assistant capability, use ai-capability
   */
  capabilityName: string;
  /** Exactly one member is set. */
  capabilityConfig: CapabilityBaseRequestConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchApplicationCapabilityRegister202111RequestSchema: Schema<OpensearchApplicationCapabilityRegister202111Request> =
  s.object<OpensearchApplicationCapabilityRegister202111Request>(
    {
      capabilityName: s.string(),
      capabilityConfig: capabilityBaseRequestConfigSchema,
    },
    { additionalProperties: s.json() },
  );

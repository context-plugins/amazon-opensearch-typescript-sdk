import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityConfigSummary = {
  /** The unique identifier of the security configuration. */
  id?: string;
  /** The type of security configuration. */
  type?: string;
  /** The version of the security configuration. */
  configVersion?: string;
  /** The description of the security configuration. */
  description?: string;
  /** The Epoch time when the security configuration was created. */
  createdDate?: number;
  /** The timestamp of when the configuration was last modified. */
  lastModifiedDate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityConfigSummarySchema: Schema<SecurityConfigSummary> = s.object<SecurityConfigSummary>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    configVersion: s.optional(s.string()),
    description: s.optional(s.string()),
    createdDate: s.optional(s.int()),
    lastModifiedDate: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

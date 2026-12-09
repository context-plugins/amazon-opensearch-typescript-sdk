import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type AccessPoliciesStatus = {
  /**
   * The access policy configured for the domain. Access policies can be resource-based, IP-based,
   * or IAM-based. For more information, see Configuring access policies.
   */
  options: string;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPoliciesStatusSchema: Schema<AccessPoliciesStatus> = s.object<AccessPoliciesStatus>(
  {
    options: s.string(),
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

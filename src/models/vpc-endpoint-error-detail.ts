import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcEndpointErrorDetail = {
  /** The unique identifier of the VPC endpoint. */
  id?: string;
  /** An error message describing the reason for the failure. */
  errorMessage?: string;
  /** The error code for the failed request. */
  errorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointErrorDetailSchema: Schema<VpcEndpointErrorDetail> = s.object<VpcEndpointErrorDetail>(
  {
    id: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    errorCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

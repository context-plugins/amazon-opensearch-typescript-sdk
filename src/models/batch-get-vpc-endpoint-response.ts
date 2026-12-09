import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointDetailSchema, type VpcEndpointDetail } from "./vpc-endpoint-detail.js";
import { vpcEndpointErrorDetailSchema, type VpcEndpointErrorDetail } from "./vpc-endpoint-error-detail.js";

export type BatchGetVpcEndpointResponse = {
  /** Details about the specified VPC endpoint. */
  vpcEndpointDetails?: VpcEndpointDetail[];
  /** Error information for a failed request. */
  vpcEndpointErrorDetails?: VpcEndpointErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetVpcEndpointResponseSchema: Schema<BatchGetVpcEndpointResponse> =
  s.object<BatchGetVpcEndpointResponse>(
    {
      vpcEndpointDetails: s.optional(s.array(s.lazy(() => vpcEndpointDetailSchema))),
      vpcEndpointErrorDetails: s.optional(s.array(s.lazy(() => vpcEndpointErrorDetailSchema))),
    },
    { additionalProperties: s.json() },
  );

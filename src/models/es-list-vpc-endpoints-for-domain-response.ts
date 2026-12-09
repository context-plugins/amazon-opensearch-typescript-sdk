import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointSummarySchema, type VpcEndpointSummary } from "./vpc-endpoint-summary.js";

export type EsListVpcEndpointsForDomainResponse = {
  /** Provides list of VpcEndpointSummary summarizing details of the VPC endpoints. */
  vpcEndpointSummaryList: VpcEndpointSummary[];
  /** Information about each endpoint associated with the domain. */
  nextToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esListVpcEndpointsForDomainResponseSchema: Schema<EsListVpcEndpointsForDomainResponse> =
  s.object<EsListVpcEndpointsForDomainResponse>(
    {
      vpcEndpointSummaryList: s.array(s.lazy(() => vpcEndpointSummarySchema)),
      nextToken: s.string(),
      _keysMap: {
        vpcEndpointSummaryList: "VpcEndpointSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

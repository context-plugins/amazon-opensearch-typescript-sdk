import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointSummarySchema, type VpcEndpointSummary } from "./vpc-endpoint-summary.js";

export type EsListVpcEndpointsResponse = {
  /** Information about each endpoint. */
  vpcEndpointSummaryList: VpcEndpointSummary[];
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esListVpcEndpointsResponseSchema: Schema<EsListVpcEndpointsResponse> =
  s.object<EsListVpcEndpointsResponse>(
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

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcEndpointDetail = {
  /** The unique identifier of the endpoint. */
  id?: string;
  /** The name of the endpoint. */
  name?: string;
  /** The ID of the VPC from which you access OpenSearch Serverless. */
  vpcId?: string;
  /** The ID of the subnets from which you access OpenSearch Serverless. */
  subnetIds?: string[];
  /**
   * The unique identifiers of the security groups that define the ports, protocols, and sources for
   * inbound traffic that you are authorizing into your endpoint.
   */
  securityGroupIds?: string[];
  /** The current status of the endpoint. */
  status?: string;
  /** The date the endpoint was created. */
  createdDate?: number;
  /** A failure code associated with the request. */
  failureCode?: string;
  /** A message associated with the failure code. */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointDetailSchema: Schema<VpcEndpointDetail> = s.object<VpcEndpointDetail>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    status: s.optional(s.string()),
    createdDate: s.optional(s.int()),
    failureCode: s.optional(s.string()),
    failureMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

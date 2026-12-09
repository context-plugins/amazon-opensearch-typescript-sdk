import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcOptions = {
  /**
   * A list of subnet IDs associated with the VPC endpoints for the domain. If your domain uses
   * multiple Availability Zones, you need to provide two subnet IDs, one per zone. Otherwise,
   * provide only one.
   */
  subnetIds?: string[];
  /**
   * The list of security group IDs associated with the VPC endpoints for the domain. If you do not
   * provide a security group ID, OpenSearch Service uses the default security group for the VPC.
   */
  securityGroupIds?: string[];
  /**
   * Controls whether egress traffic from the domain is routed through the customer VPC. When true,
   * outbound traffic flows through the VPC. When false, outbound traffic goes through the public
   * internet.
   */
  egressEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcOptionsSchema: Schema<VpcOptions> = s.object<VpcOptions>(
  {
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    egressEnabled: s.optional(s.boolean()),
    _keysMap: {
      subnetIds: "SubnetIds",
      securityGroupIds: "SecurityGroupIds",
      egressEnabled: "EgressEnabled",
    },
  },
  { additionalProperties: s.json() },
);

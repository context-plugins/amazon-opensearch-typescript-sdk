import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcDerivedInfo = {
  /** The ID for your VPC. Amazon VPC generates this value when you create a VPC. */
  vpcId?: string;
  /** A list of subnet IDs associated with the VPC endpoints for the domain. */
  subnetIds?: string[];
  /** The list of Availability Zones associated with the VPC subnets. */
  availabilityZones?: string[];
  /** The list of security group IDs associated with the VPC endpoints for the domain. */
  securityGroupIds?: string[];
  /**
   * Indicates whether egress traffic from the domain is routed through the customer VPC. When true,
   * outbound traffic flows through the VPC. When false, outbound traffic goes through the public
   * internet.
   */
  egressEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcDerivedInfoSchema: Schema<VpcDerivedInfo> = s.object<VpcDerivedInfo>(
  {
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    availabilityZones: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    egressEnabled: s.optional(s.boolean()),
    _keysMap: {
      vpcId: "VPCId",
      subnetIds: "SubnetIds",
      availabilityZones: "AvailabilityZones",
      securityGroupIds: "SecurityGroupIds",
      egressEnabled: "EgressEnabled",
    },
  },
  { additionalProperties: s.json() },
);

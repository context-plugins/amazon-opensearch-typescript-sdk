import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsVpcDerivedInfo = {
  /**
   * The VPC Id for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.
   */
  vpcId?: string;
  /** Specifies the subnets for VPC endpoint. */
  subnetIds?: string[];
  /**
   * The availability zones for the Elasticsearch domain. Exists only if the domain was created with
   * VPCOptions.
   */
  availabilityZones?: string[];
  /** Specifies the security groups for VPC endpoint. */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esVpcDerivedInfoSchema: Schema<EsVpcDerivedInfo> = s.object<EsVpcDerivedInfo>(
  {
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    availabilityZones: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    _keysMap: {
      vpcId: "VPCId",
      subnetIds: "SubnetIds",
      availabilityZones: "AvailabilityZones",
      securityGroupIds: "SecurityGroupIds",
    },
  },
  { additionalProperties: s.json() },
);

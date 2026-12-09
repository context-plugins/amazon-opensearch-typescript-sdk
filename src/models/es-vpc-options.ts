import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsVpcOptions = {
  /** Specifies the subnets for VPC endpoint. */
  subnetIds?: string[];
  /** Specifies the security groups for VPC endpoint. */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esVpcOptionsSchema: Schema<EsVpcOptions> = s.object<EsVpcOptions>(
  {
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    _keysMap: {
      subnetIds: "SubnetIds",
      securityGroupIds: "SecurityGroupIds",
    },
  },
  { additionalProperties: s.json() },
);

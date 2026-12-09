import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines whether you or Amazon OpenSearch Ingestion service create and manage the VPC endpoint
 * configured for the pipeline.
 */
export const VpcEndpointManagement = {
  Customer: "CUSTOMER",
  Service: "SERVICE",
} as const;
export type VpcEndpointManagement =
  | (typeof VpcEndpointManagement)[keyof typeof VpcEndpointManagement]
  | (string & {});

export const vpcEndpointManagementSchema: EnumSchema<VpcEndpointManagement> =
  s.enumOf<VpcEndpointManagement>(VpcEndpointManagement);

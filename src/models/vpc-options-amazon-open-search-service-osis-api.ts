import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcAttachmentOptionsSchema, type VpcAttachmentOptions } from "./vpc-attachment-options.js";
import { vpcEndpointManagementSchema, type VpcEndpointManagement } from "./vpc-endpoint-management.js";

export type VpcOptionsAmazonOpenSearchServiceOsisApi = {
  /** A list of subnet IDs associated with the VPC endpoint. */
  subnetIds: string[];
  /** A list of security groups associated with the VPC endpoint. */
  securityGroupIds?: string[];
  vpcAttachmentOptions?: VpcAttachmentOptions;
  /**
   * Defines whether you or Amazon OpenSearch Ingestion service create and manage the VPC endpoint
   * configured for the pipeline.
   */
  vpcEndpointManagement?: VpcEndpointManagement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcOptionsAmazonOpenSearchServiceOsisApiSchema: Schema<VpcOptionsAmazonOpenSearchServiceOsisApi> =
  s.object<VpcOptionsAmazonOpenSearchServiceOsisApi>(
    {
      subnetIds: s.array(s.string()),
      securityGroupIds: s.optional(s.array(s.string())),
      vpcAttachmentOptions: s.optional(s.lazy(() => vpcAttachmentOptionsSchema)),
      vpcEndpointManagement: s.optional(s.lazy(() => vpcEndpointManagementSchema)),
      _keysMap: {
        subnetIds: "SubnetIds",
        securityGroupIds: "SecurityGroupIds",
        vpcAttachmentOptions: "VpcAttachmentOptions",
        vpcEndpointManagement: "VpcEndpointManagement",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcOptionsAmazonOpenSearchServiceOsisApiSchema,
  type VpcOptionsAmazonOpenSearchServiceOsisApi,
} from "./vpc-options-amazon-open-search-service-osis-api.js";

export type OsisVpcEndpoint = {
  /** The unique identifier of the endpoint. */
  vpcEndpointId?: string;
  /**
   * The ID for your VPC. Amazon Web Services PrivateLink generates this value when you create a
   * VPC.
   */
  vpcId?: string;
  vpcOptions?: VpcOptionsAmazonOpenSearchServiceOsisApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisVpcEndpointSchema: Schema<OsisVpcEndpoint> = s.object<OsisVpcEndpoint>(
  {
    vpcEndpointId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    vpcOptions: s.optional(s.lazy(() => vpcOptionsAmazonOpenSearchServiceOsisApiSchema)),
    _keysMap: {
      vpcEndpointId: "VpcEndpointId",
      vpcId: "VpcId",
      vpcOptions: "VpcOptions",
    },
  },
  { additionalProperties: s.json() },
);

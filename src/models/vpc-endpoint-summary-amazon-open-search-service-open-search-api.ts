import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCreatefailedSchema, type StatusCreatefailed } from "./status-createfailed.js";

export type VpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApi = {
  /** The unique identifier of the endpoint. */
  vpcEndpointId?: string;
  /** The creator of the endpoint. */
  vpcEndpointOwner?: string;
  /** The Amazon Resource Name (ARN) of the domain associated with the endpoint. */
  domainArn?: string;
  /** The current status of the endpoint. */
  status?: StatusCreatefailed;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApiSchema: Schema<VpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApi> =
  s.object<VpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApi>(
    {
      vpcEndpointId: s.optional(s.string()),
      vpcEndpointOwner: s.optional(s.string()),
      domainArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCreatefailedSchema)),
      _keysMap: {
        vpcEndpointId: "VpcEndpointId",
        vpcEndpointOwner: "VpcEndpointOwner",
        domainArn: "DomainArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

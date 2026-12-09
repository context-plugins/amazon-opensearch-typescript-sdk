import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCreatingSchema, type StatusCreating } from "./status-creating.js";
import { vpcDerivedInfoSchema, type VpcDerivedInfo } from "./vpc-derived-info.js";

export type VpcEndpoint = {
  /** The unique identifier of the endpoint. */
  vpcEndpointId?: string;
  /** The creator of the endpoint. */
  vpcEndpointOwner?: string;
  /** The Amazon Resource Name (ARN) of the domain associated with the endpoint. */
  domainArn?: string;
  vpcOptions?: VpcDerivedInfo;
  /** The current status of the endpoint. */
  status?: StatusCreating;
  /** The connection endpoint ID for connecting to the domain. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointSchema: Schema<VpcEndpoint> = s.object<VpcEndpoint>(
  {
    vpcEndpointId: s.optional(s.string()),
    vpcEndpointOwner: s.optional(s.string()),
    domainArn: s.optional(s.string()),
    vpcOptions: s.optional(s.lazy(() => vpcDerivedInfoSchema)),
    status: s.optional(s.lazy(() => statusCreatingSchema)),
    endpoint: s.optional(s.string()),
    _keysMap: {
      vpcEndpointId: "VpcEndpointId",
      vpcEndpointOwner: "VpcEndpointOwner",
      domainArn: "DomainArn",
      vpcOptions: "VpcOptions",
      status: "Status",
      endpoint: "Endpoint",
    },
  },
  { additionalProperties: s.json() },
);

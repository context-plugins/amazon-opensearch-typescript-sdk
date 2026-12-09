import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceOpensearchDomainRevokeVpcEndpointAccess202111RequestSchema,
  type ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request,
} from "./service-opensearch-domain-revoke-vpc-endpoint-access202111-request.js";
import { serviceOptionsSchema, type ServiceOptions } from "./service-options.js";

export type OpensearchDomainRevokeVpcEndpointAccess202111Request = {
  /** The account ID to revoke access from. */
  account?: string;
  /** The service SP to revoke access from. */
  service?: ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request;
  serviceOptions?: ServiceOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainRevokeVpcEndpointAccess202111RequestSchema: Schema<OpensearchDomainRevokeVpcEndpointAccess202111Request> =
  s.object<OpensearchDomainRevokeVpcEndpointAccess202111Request>(
    {
      account: s.optional(s.string()),
      service: s.optional(s.lazy(() => serviceOpensearchDomainRevokeVpcEndpointAccess202111RequestSchema)),
      serviceOptions: s.optional(s.lazy(() => serviceOptionsSchema)),
      _keysMap: {
        account: "Account",
        service: "Service",
        serviceOptions: "ServiceOptions",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The service SP to revoke access from. */
export const ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request = {
  ApplicationOpensearchserviceAmazonawsCom: "application.opensearchservice.amazonaws.com",
} as const;
export type ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request =
  | (typeof ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request)[keyof typeof ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request]
  | (string & {});

export const serviceOpensearchDomainRevokeVpcEndpointAccess202111RequestSchema: EnumSchema<ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request> =
  s.enumOf<ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request>(
    ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request,
  );

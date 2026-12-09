import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceOptionsSchema, type ServiceOptions } from "./service-options.js";
import { serviceSchema, type Service } from "./service.js";

export type OpensearchDomainAuthorizeVpcEndpointAccess202111Request = {
  /** The Amazon Web Services account ID to grant access to. */
  account?: string;
  /** The Amazon Web Services service SP to grant access to. */
  service?: Service;
  serviceOptions?: ServiceOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainAuthorizeVpcEndpointAccess202111RequestSchema: Schema<OpensearchDomainAuthorizeVpcEndpointAccess202111Request> =
  s.object<OpensearchDomainAuthorizeVpcEndpointAccess202111Request>(
    {
      account: s.optional(s.string()),
      service: s.optional(s.lazy(() => serviceSchema)),
      serviceOptions: s.optional(s.lazy(() => serviceOptionsSchema)),
      _keysMap: {
        account: "Account",
        service: "Service",
        serviceOptions: "ServiceOptions",
      },
    },
    { additionalProperties: s.json() },
  );

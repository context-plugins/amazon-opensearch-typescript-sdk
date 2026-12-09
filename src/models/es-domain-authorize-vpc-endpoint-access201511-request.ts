import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsDomainAuthorizeVpcEndpointAccess201511Request = {
  /** The account ID to grant access to. */
  account: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainAuthorizeVpcEndpointAccess201511RequestSchema: Schema<EsDomainAuthorizeVpcEndpointAccess201511Request> =
  s.object<EsDomainAuthorizeVpcEndpointAccess201511Request>(
    {
      account: s.string(),
      _keysMap: {
        account: "Account",
      },
    },
    { additionalProperties: s.json() },
  );

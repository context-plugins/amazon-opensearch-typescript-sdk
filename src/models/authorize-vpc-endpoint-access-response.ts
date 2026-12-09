import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizedPrincipalSchema, type AuthorizedPrincipal } from "./authorized-principal.js";

export type AuthorizeVpcEndpointAccessResponse = {
  authorizedPrincipal: AuthorizedPrincipal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizeVpcEndpointAccessResponseSchema: Schema<AuthorizeVpcEndpointAccessResponse> =
  s.object<AuthorizeVpcEndpointAccessResponse>(
    {
      authorizedPrincipal: authorizedPrincipalSchema,
      _keysMap: {
        authorizedPrincipal: "AuthorizedPrincipal",
      },
    },
    { additionalProperties: s.json() },
  );

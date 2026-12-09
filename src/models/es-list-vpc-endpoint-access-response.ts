import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esAuthorizedPrincipalSchema, type EsAuthorizedPrincipal } from "./es-authorized-principal.js";

export type EsListVpcEndpointAccessResponse = {
  /**
   * List of AuthorizedPrincipal describing the details of the permissions to manage VPC endpoints
   * against the specified domain.
   */
  authorizedPrincipalList: EsAuthorizedPrincipal[];
  /** Provides an identifier to allow retrieval of paginated results. */
  nextToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esListVpcEndpointAccessResponseSchema: Schema<EsListVpcEndpointAccessResponse> =
  s.object<EsListVpcEndpointAccessResponse>(
    {
      authorizedPrincipalList: s.array(s.lazy(() => esAuthorizedPrincipalSchema)),
      nextToken: s.string(),
      _keysMap: {
        authorizedPrincipalList: "AuthorizedPrincipalList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

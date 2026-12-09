import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizedPrincipalSchema, type AuthorizedPrincipal } from "./authorized-principal.js";

export type ListVpcEndpointAccessResponse = {
  /** A list of IAM principals that can currently access the domain. */
  authorizedPrincipalList: AuthorizedPrincipal[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVpcEndpointAccessResponseSchema: Schema<ListVpcEndpointAccessResponse> =
  s.object<ListVpcEndpointAccessResponse>(
    {
      authorizedPrincipalList: s.array(s.lazy(() => authorizedPrincipalSchema)),
      nextToken: s.string(),
      _keysMap: {
        authorizedPrincipalList: "AuthorizedPrincipalList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

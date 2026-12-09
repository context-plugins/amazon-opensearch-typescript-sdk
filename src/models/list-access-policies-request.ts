import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAccessPoliciesRequest = {
  /** The type of access policy. */
  type: string;
  /** Resource filters (can be collections or indexes) that policies can apply to. */
  resource?: string[];
  /**
   * If your initial ListAccessPolicies operation returns a nextToken, you can include the returned
   * nextToken in subsequent ListAccessPolicies operations, which returns results in the next page.
   */
  nextToken?: string;
  /**
   * An optional parameter that specifies the maximum number of results to return. You can use
   * nextToken to get the next page of results. The default is 20.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessPoliciesRequestSchema: Schema<ListAccessPoliciesRequest> =
  s.object<ListAccessPoliciesRequest>(
    {
      type: s.string(),
      resource: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

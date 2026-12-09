import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPolicySummarySchema, type AccessPolicySummary } from "./access-policy-summary.js";

export type ListAccessPoliciesResponse = {
  /** Details about the requested access policies. */
  accessPolicySummaries?: AccessPolicySummary[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessPoliciesResponseSchema: Schema<ListAccessPoliciesResponse> =
  s.object<ListAccessPoliciesResponse>(
    {
      accessPolicySummaries: s.optional(s.array(s.lazy(() => accessPolicySummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

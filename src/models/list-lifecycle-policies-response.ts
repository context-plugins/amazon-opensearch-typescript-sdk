import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicySummarySchema, type LifecyclePolicySummary } from "./lifecycle-policy-summary.js";

export type ListLifecyclePoliciesResponse = {
  /** Details about the requested lifecycle policies. */
  lifecyclePolicySummaries?: LifecyclePolicySummary[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLifecyclePoliciesResponseSchema: Schema<ListLifecyclePoliciesResponse> =
  s.object<ListLifecyclePoliciesResponse>(
    {
      lifecyclePolicySummaries: s.optional(s.array(s.lazy(() => lifecyclePolicySummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

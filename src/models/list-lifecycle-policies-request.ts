import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLifecyclePoliciesRequest = {
  /** The type of lifecycle policy. */
  type: string;
  /**
   * Resource filters that policies can apply to. Currently, the only supported resource type is
   * index.
   */
  resources?: string[];
  /**
   * If your initial ListLifecyclePolicies operation returns a nextToken, you can include the
   * returned nextToken in subsequent ListLifecyclePolicies operations, which returns results in the
   * next page.
   */
  nextToken?: string;
  /**
   * An optional parameter that specifies the maximum number of results to return. You can use use
   * nextToken to get the next page of results. The default is 10.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLifecyclePoliciesRequestSchema: Schema<ListLifecyclePoliciesRequest> =
  s.object<ListLifecyclePoliciesRequest>(
    {
      type: s.string(),
      resources: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

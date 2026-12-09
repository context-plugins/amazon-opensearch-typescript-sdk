import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityConfigSummarySchema, type SecurityConfigSummary } from "./security-config-summary.js";

export type ListSecurityConfigsResponse = {
  /** Details about the security configurations in your account. */
  securityConfigSummaries?: SecurityConfigSummary[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityConfigsResponseSchema: Schema<ListSecurityConfigsResponse> =
  s.object<ListSecurityConfigsResponse>(
    {
      securityConfigSummaries: s.optional(s.array(s.lazy(() => securityConfigSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

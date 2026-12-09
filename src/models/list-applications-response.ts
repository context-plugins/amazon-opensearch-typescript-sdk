import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSummarySchema, type ApplicationSummary } from "./application-summary.js";

export type ListApplicationsResponse = {
  /**
   * Summarizes OpenSearch applications, including ID, ARN, name, endpoint, status, creation time,
   * and last update time.
   */
  applicationSummaries?: ApplicationSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsResponseSchema: Schema<ListApplicationsResponse> =
  s.object<ListApplicationsResponse>(
    {
      applicationSummaries: s.optional(s.array(s.lazy(() => applicationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationSummaries: "ApplicationSummaries",
      },
    },
    { additionalProperties: s.json() },
  );

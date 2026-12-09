import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonOpenSearchServiceOpenSearchApiSchema,
  type StatusAmazonOpenSearchServiceOpenSearchApi,
} from "./status-amazon-open-search-service-open-search-api.js";

export type ApplicationSummary = {
  /** The unique identifier of an OpenSearch application. */
  id?: string;
  arn?: string;
  /** The name of an OpenSearch application. */
  name?: string;
  /** The endpoint URL of an OpenSearch application. */
  endpoint?: string;
  /**
   * The current status of an OpenSearch application. Possible values: CREATING, UPDATING, DELETING,
   * FAILED, ACTIVE, and DELETED.
   */
  status?: StatusAmazonOpenSearchServiceOpenSearchApi;
  /** The timestamp when an OpenSearch application was created. */
  createdAt?: Date;
  /** The timestamp of the last update to an OpenSearch application. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSummarySchema: Schema<ApplicationSummary> = s.object<ApplicationSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    endpoint: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonOpenSearchServiceOpenSearchApiSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

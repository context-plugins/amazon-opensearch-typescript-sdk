import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FipsEndpoints = {
  /**
   * FIPS-compliant collection endpoint used to submit index, search, and data upload requests to an
   * OpenSearch Serverless collection. This endpoint uses FIPS 140-3 validated cryptography and is
   * required for federal government workloads.
   */
  collectionEndpoint?: string;
  /**
   * FIPS-compliant endpoint used to access OpenSearch Dashboards. This endpoint uses FIPS 140-3
   * validated cryptography and is required for federal government workloads that need dashboard
   * visualization capabilities.
   */
  dashboardEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fipsEndpointsSchema: Schema<FipsEndpoints> = s.object<FipsEndpoints>(
  {
    collectionEndpoint: s.optional(s.string()),
    dashboardEndpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

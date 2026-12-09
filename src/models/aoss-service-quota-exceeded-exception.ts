import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AossServiceQuotaExceededException = {
  /** Description of the error. */
  message: string;
  /** Identifier of the resource affected. */
  resourceId?: string;
  /** Type of the resource affected. */
  resourceType?: string;
  /** Service Quotas requirement to identify originating service. */
  serviceCode: string;
  /** Service Quotas requirement to identify originating quota. */
  quotaCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aossServiceQuotaExceededExceptionSchema: Schema<AossServiceQuotaExceededException> =
  s.object<AossServiceQuotaExceededException>(
    {
      message: s.string(),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      serviceCode: s.string(),
      quotaCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

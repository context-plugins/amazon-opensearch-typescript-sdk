import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityConfigDetailSchema, type SecurityConfigDetail } from "./security-config-detail.js";

export type CreateSecurityConfigResponse = {
  securityConfigDetail?: SecurityConfigDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityConfigResponseSchema: Schema<CreateSecurityConfigResponse> =
  s.object<CreateSecurityConfigResponse>(
    {
      securityConfigDetail: s.optional(s.lazy(() => securityConfigDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

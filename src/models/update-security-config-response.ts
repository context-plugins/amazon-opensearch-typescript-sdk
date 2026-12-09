import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityConfigDetailSchema, type SecurityConfigDetail } from "./security-config-detail.js";

export type UpdateSecurityConfigResponse = {
  securityConfigDetail?: SecurityConfigDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSecurityConfigResponseSchema: Schema<UpdateSecurityConfigResponse> =
  s.object<UpdateSecurityConfigResponse>(
    {
      securityConfigDetail: s.optional(s.lazy(() => securityConfigDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

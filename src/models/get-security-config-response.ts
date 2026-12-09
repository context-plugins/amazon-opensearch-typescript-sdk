import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityConfigDetailSchema, type SecurityConfigDetail } from "./security-config-detail.js";

export type GetSecurityConfigResponse = {
  securityConfigDetail?: SecurityConfigDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSecurityConfigResponseSchema: Schema<GetSecurityConfigResponse> =
  s.object<GetSecurityConfigResponse>(
    {
      securityConfigDetail: s.optional(s.lazy(() => securityConfigDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

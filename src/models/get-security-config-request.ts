import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSecurityConfigRequest = {
  /** The unique identifier of the security configuration. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSecurityConfigRequestSchema: Schema<GetSecurityConfigRequest> =
  s.object<GetSecurityConfigRequest>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );

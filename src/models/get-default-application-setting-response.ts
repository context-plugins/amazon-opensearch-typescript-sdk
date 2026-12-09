import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDefaultApplicationSettingResponse = {
  applicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDefaultApplicationSettingResponseSchema: Schema<GetDefaultApplicationSettingResponse> =
  s.object<GetDefaultApplicationSettingResponse>(
    {
      applicationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

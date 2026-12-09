import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutDefaultApplicationSettingResponse = {
  applicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDefaultApplicationSettingResponseSchema: Schema<PutDefaultApplicationSettingResponse> =
  s.object<PutDefaultApplicationSettingResponse>(
    {
      applicationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

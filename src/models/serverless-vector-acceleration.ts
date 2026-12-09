import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerlessVectorAcceleration = {
  /** Specifies whether serverless vector acceleration is enabled for the domain. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverlessVectorAccelerationSchema: Schema<ServerlessVectorAcceleration> =
  s.object<ServerlessVectorAcceleration>(
    {
      enabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );

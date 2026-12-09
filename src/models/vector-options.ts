import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VectorOptions = {
  /** Specifies whether serverless vector acceleration is enabled for the collection. */
  serverlessVectorAcceleration: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorOptionsSchema: Schema<VectorOptions> = s.object<VectorOptions>(
  {
    serverlessVectorAcceleration: s.string(),
    _keysMap: {
      serverlessVectorAcceleration: "ServerlessVectorAcceleration",
    },
  },
  { additionalProperties: s.json() },
);

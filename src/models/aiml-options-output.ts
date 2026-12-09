import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  naturalLanguageQueryGenerationOptionsOutputSchema,
  type NaturalLanguageQueryGenerationOptionsOutput,
} from "./natural-language-query-generation-options-output.js";
import { s3VectorsEngineSchema, type S3VectorsEngine } from "./s3-vectors-engine.js";
import {
  serverlessVectorAccelerationSchema,
  type ServerlessVectorAcceleration,
} from "./serverless-vector-acceleration.js";

export type AimlOptionsOutput = {
  naturalLanguageQueryGenerationOptions?: NaturalLanguageQueryGenerationOptionsOutput;
  s3VectorsEngine?: S3VectorsEngine;
  serverlessVectorAcceleration?: ServerlessVectorAcceleration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aimlOptionsOutputSchema: Schema<AimlOptionsOutput> = s.object<AimlOptionsOutput>(
  {
    naturalLanguageQueryGenerationOptions: s.optional(
      s.lazy(() => naturalLanguageQueryGenerationOptionsOutputSchema),
    ),
    s3VectorsEngine: s.optional(s.lazy(() => s3VectorsEngineSchema)),
    serverlessVectorAcceleration: s.optional(s.lazy(() => serverlessVectorAccelerationSchema)),
    _keysMap: {
      naturalLanguageQueryGenerationOptions: "NaturalLanguageQueryGenerationOptions",
      s3VectorsEngine: "S3VectorsEngine",
      serverlessVectorAcceleration: "ServerlessVectorAcceleration",
    },
  },
  { additionalProperties: s.json() },
);

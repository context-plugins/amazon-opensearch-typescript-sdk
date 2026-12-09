import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineSchema, type Pipeline } from "./pipeline.js";

export type CreatePipelineResponse = {
  pipeline?: Pipeline;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPipelineResponseSchema: Schema<CreatePipelineResponse> = s.object<CreatePipelineResponse>(
  {
    pipeline: s.optional(s.lazy(() => pipelineSchema)),
    _keysMap: {
      pipeline: "Pipeline",
    },
  },
  { additionalProperties: s.json() },
);

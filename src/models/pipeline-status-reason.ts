import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineStatusReason = {
  /** A description of why a pipeline has a certain status. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineStatusReasonSchema: Schema<PipelineStatusReason> = s.object<PipelineStatusReason>(
  {
    description: s.optional(s.string()),
    _keysMap: {
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineDestination = {
  /** The name of the service receiving data from the pipeline. */
  serviceName?: string;
  /** The endpoint receiving data from the pipeline. */
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineDestinationSchema: Schema<PipelineDestination> = s.object<PipelineDestination>(
  {
    serviceName: s.optional(s.string()),
    endpoint: s.optional(s.string()),
    _keysMap: {
      serviceName: "ServiceName",
      endpoint: "Endpoint",
    },
  },
  { additionalProperties: s.json() },
);

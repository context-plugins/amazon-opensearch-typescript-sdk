import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineBlueprintSchema, type PipelineBlueprint } from "./pipeline-blueprint.js";

export type GetPipelineBlueprintResponse = {
  blueprint?: PipelineBlueprint;
  /** The format of the blueprint. */
  format?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineBlueprintResponseSchema: Schema<GetPipelineBlueprintResponse> =
  s.object<GetPipelineBlueprintResponse>(
    {
      blueprint: s.optional(s.lazy(() => pipelineBlueprintSchema)),
      format: s.optional(s.string()),
      _keysMap: {
        blueprint: "Blueprint",
        format: "Format",
      },
    },
    { additionalProperties: s.json() },
  );

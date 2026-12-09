import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineBlueprintSummarySchema,
  type PipelineBlueprintSummary,
} from "./pipeline-blueprint-summary.js";

export type ListPipelineBlueprintsResponse = {
  /** A list of available blueprints for Data Prepper. */
  blueprints?: PipelineBlueprintSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelineBlueprintsResponseSchema: Schema<ListPipelineBlueprintsResponse> =
  s.object<ListPipelineBlueprintsResponse>(
    {
      blueprints: s.optional(s.array(s.lazy(() => pipelineBlueprintSummarySchema))),
      _keysMap: {
        blueprints: "Blueprints",
      },
    },
    { additionalProperties: s.json() },
  );

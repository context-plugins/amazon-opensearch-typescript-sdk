import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineSummarySchema, type PipelineSummary } from "./pipeline-summary.js";

export type ListPipelinesResponse = {
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page.
   */
  nextToken?: string;
  /** A list of all existing Data Prepper pipelines. */
  pipelines?: PipelineSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelinesResponseSchema: Schema<ListPipelinesResponse> = s.object<ListPipelinesResponse>(
  {
    nextToken: s.optional(s.string()),
    pipelines: s.optional(s.array(s.lazy(() => pipelineSummarySchema))),
    _keysMap: {
      nextToken: "NextToken",
      pipelines: "Pipelines",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeProgressStatusSchema, type ChangeProgressStatus } from "./change-progress-status.js";

export type GetPipelineChangeProgressResponse = {
  /** The current status of the change happening on the pipeline. */
  changeProgressStatuses?: ChangeProgressStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineChangeProgressResponseSchema: Schema<GetPipelineChangeProgressResponse> =
  s.object<GetPipelineChangeProgressResponse>(
    {
      changeProgressStatuses: s.optional(s.array(s.lazy(() => changeProgressStatusSchema))),
      _keysMap: {
        changeProgressStatuses: "ChangeProgressStatuses",
      },
    },
    { additionalProperties: s.json() },
  );

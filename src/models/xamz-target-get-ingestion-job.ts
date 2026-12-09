import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetIngestionJob = {
  OpenSearchServerlessGetIngestionJob: "OpenSearchServerless.GetIngestionJob",
} as const;
export type XAmzTargetGetIngestionJob =
  | (typeof XAmzTargetGetIngestionJob)[keyof typeof XAmzTargetGetIngestionJob]
  | (string & {});

export const xAmzTargetGetIngestionJobSchema: EnumSchema<XAmzTargetGetIngestionJob> =
  s.enumOf<XAmzTargetGetIngestionJob>(XAmzTargetGetIngestionJob);

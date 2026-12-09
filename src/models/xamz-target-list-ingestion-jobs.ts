import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIngestionJobs = {
  OpenSearchServerlessListIngestionJobs: "OpenSearchServerless.ListIngestionJobs",
} as const;
export type XAmzTargetListIngestionJobs =
  | (typeof XAmzTargetListIngestionJobs)[keyof typeof XAmzTargetListIngestionJobs]
  | (string & {});

export const xAmzTargetListIngestionJobsSchema: EnumSchema<XAmzTargetListIngestionJobs> =
  s.enumOf<XAmzTargetListIngestionJobs>(XAmzTargetListIngestionJobs);

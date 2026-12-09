import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateIngestionJob = {
  OpenSearchServerlessCreateIngestionJob: "OpenSearchServerless.CreateIngestionJob",
} as const;
export type XAmzTargetCreateIngestionJob =
  | (typeof XAmzTargetCreateIngestionJob)[keyof typeof XAmzTargetCreateIngestionJob]
  | (string & {});

export const xAmzTargetCreateIngestionJobSchema: EnumSchema<XAmzTargetCreateIngestionJob> =
  s.enumOf<XAmzTargetCreateIngestionJob>(XAmzTargetCreateIngestionJob);

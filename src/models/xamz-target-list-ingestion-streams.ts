import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIngestionStreams = {
  OpenSearchServerlessListIngestionStreams: "OpenSearchServerless.ListIngestionStreams",
} as const;
export type XAmzTargetListIngestionStreams =
  | (typeof XAmzTargetListIngestionStreams)[keyof typeof XAmzTargetListIngestionStreams]
  | (string & {});

export const xAmzTargetListIngestionStreamsSchema: EnumSchema<XAmzTargetListIngestionStreams> =
  s.enumOf<XAmzTargetListIngestionStreams>(XAmzTargetListIngestionStreams);

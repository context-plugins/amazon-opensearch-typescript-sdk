import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetIngestionStream = {
  OpenSearchServerlessGetIngestionStream: "OpenSearchServerless.GetIngestionStream",
} as const;
export type XAmzTargetGetIngestionStream =
  | (typeof XAmzTargetGetIngestionStream)[keyof typeof XAmzTargetGetIngestionStream]
  | (string & {});

export const xAmzTargetGetIngestionStreamSchema: EnumSchema<XAmzTargetGetIngestionStream> =
  s.enumOf<XAmzTargetGetIngestionStream>(XAmzTargetGetIngestionStream);

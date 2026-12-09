import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteIngestionStream = {
  OpenSearchServerlessDeleteIngestionStream: "OpenSearchServerless.DeleteIngestionStream",
} as const;
export type XAmzTargetDeleteIngestionStream =
  | (typeof XAmzTargetDeleteIngestionStream)[keyof typeof XAmzTargetDeleteIngestionStream]
  | (string & {});

export const xAmzTargetDeleteIngestionStreamSchema: EnumSchema<XAmzTargetDeleteIngestionStream> =
  s.enumOf<XAmzTargetDeleteIngestionStream>(XAmzTargetDeleteIngestionStream);

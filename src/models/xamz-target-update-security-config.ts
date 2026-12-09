import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSecurityConfig = {
  OpenSearchServerlessUpdateSecurityConfig: "OpenSearchServerless.UpdateSecurityConfig",
} as const;
export type XAmzTargetUpdateSecurityConfig =
  | (typeof XAmzTargetUpdateSecurityConfig)[keyof typeof XAmzTargetUpdateSecurityConfig]
  | (string & {});

export const xAmzTargetUpdateSecurityConfigSchema: EnumSchema<XAmzTargetUpdateSecurityConfig> =
  s.enumOf<XAmzTargetUpdateSecurityConfig>(XAmzTargetUpdateSecurityConfig);

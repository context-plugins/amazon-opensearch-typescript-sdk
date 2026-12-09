import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSecurityConfig = {
  OpenSearchServerlessGetSecurityConfig: "OpenSearchServerless.GetSecurityConfig",
} as const;
export type XAmzTargetGetSecurityConfig =
  | (typeof XAmzTargetGetSecurityConfig)[keyof typeof XAmzTargetGetSecurityConfig]
  | (string & {});

export const xAmzTargetGetSecurityConfigSchema: EnumSchema<XAmzTargetGetSecurityConfig> =
  s.enumOf<XAmzTargetGetSecurityConfig>(XAmzTargetGetSecurityConfig);

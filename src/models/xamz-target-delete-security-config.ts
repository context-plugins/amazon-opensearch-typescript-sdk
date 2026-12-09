import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSecurityConfig = {
  OpenSearchServerlessDeleteSecurityConfig: "OpenSearchServerless.DeleteSecurityConfig",
} as const;
export type XAmzTargetDeleteSecurityConfig =
  | (typeof XAmzTargetDeleteSecurityConfig)[keyof typeof XAmzTargetDeleteSecurityConfig]
  | (string & {});

export const xAmzTargetDeleteSecurityConfigSchema: EnumSchema<XAmzTargetDeleteSecurityConfig> =
  s.enumOf<XAmzTargetDeleteSecurityConfig>(XAmzTargetDeleteSecurityConfig);

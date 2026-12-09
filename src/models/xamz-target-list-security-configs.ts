import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSecurityConfigs = {
  OpenSearchServerlessListSecurityConfigs: "OpenSearchServerless.ListSecurityConfigs",
} as const;
export type XAmzTargetListSecurityConfigs =
  | (typeof XAmzTargetListSecurityConfigs)[keyof typeof XAmzTargetListSecurityConfigs]
  | (string & {});

export const xAmzTargetListSecurityConfigsSchema: EnumSchema<XAmzTargetListSecurityConfigs> =
  s.enumOf<XAmzTargetListSecurityConfigs>(XAmzTargetListSecurityConfigs);

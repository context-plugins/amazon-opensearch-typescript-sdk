import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccountSettings = {
  OpenSearchServerlessGetAccountSettings: "OpenSearchServerless.GetAccountSettings",
} as const;
export type XAmzTargetGetAccountSettings =
  | (typeof XAmzTargetGetAccountSettings)[keyof typeof XAmzTargetGetAccountSettings]
  | (string & {});

export const xAmzTargetGetAccountSettingsSchema: EnumSchema<XAmzTargetGetAccountSettings> =
  s.enumOf<XAmzTargetGetAccountSettings>(XAmzTargetGetAccountSettings);

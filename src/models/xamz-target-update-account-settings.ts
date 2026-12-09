import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAccountSettings = {
  OpenSearchServerlessUpdateAccountSettings: "OpenSearchServerless.UpdateAccountSettings",
} as const;
export type XAmzTargetUpdateAccountSettings =
  | (typeof XAmzTargetUpdateAccountSettings)[keyof typeof XAmzTargetUpdateAccountSettings]
  | (string & {});

export const xAmzTargetUpdateAccountSettingsSchema: EnumSchema<XAmzTargetUpdateAccountSettings> =
  s.enumOf<XAmzTargetUpdateAccountSettings>(XAmzTargetUpdateAccountSettings);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the capability failure. Possible values: KMS_KEY_INSUFFICIENT_PERMISSION. */
export const Reason = {
  KmsKeyInsufficientPermission: "KMS_KEY_INSUFFICIENT_PERMISSION",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);

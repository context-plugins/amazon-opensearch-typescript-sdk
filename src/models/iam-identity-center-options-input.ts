import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamIdentityCenterOptionsInput = {
  /** Specifies whether IAM Identity Center is enabled or disabled. */
  enabled?: boolean;
  iamIdentityCenterInstanceArn?: string;
  /** The ARN of the IAM role associated with the IAM Identity Center application. */
  iamRoleForIdentityCenterApplicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamIdentityCenterOptionsInputSchema: Schema<IamIdentityCenterOptionsInput> =
  s.object<IamIdentityCenterOptionsInput>(
    {
      enabled: s.optional(s.boolean()),
      iamIdentityCenterInstanceArn: s.optional(s.string()),
      iamRoleForIdentityCenterApplicationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

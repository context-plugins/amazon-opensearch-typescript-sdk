import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateIamIdentityCenterConfigOptions = {
  /** The user attribute for this IAM Identity Center integration. Defaults to UserId. */
  userAttribute?: string;
  /** The group attribute for this IAM Identity Center integration. Defaults to GroupId. */
  groupAttribute?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIamIdentityCenterConfigOptionsSchema: Schema<UpdateIamIdentityCenterConfigOptions> =
  s.object<UpdateIamIdentityCenterConfigOptions>(
    {
      userAttribute: s.optional(s.string()),
      groupAttribute: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

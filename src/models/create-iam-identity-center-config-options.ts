import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateIamIdentityCenterConfigOptions = {
  /** The ARN of the IAM Identity Center instance used to integrate with OpenSearch Serverless. */
  instanceArn: string;
  /** The user attribute for this IAM Identity Center integration. Defaults to UserId. */
  userAttribute?: string;
  /** The group attribute for this IAM Identity Center integration. Defaults to GroupId. */
  groupAttribute?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIamIdentityCenterConfigOptionsSchema: Schema<CreateIamIdentityCenterConfigOptions> =
  s.object<CreateIamIdentityCenterConfigOptions>(
    {
      instanceArn: s.string(),
      userAttribute: s.optional(s.string()),
      groupAttribute: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

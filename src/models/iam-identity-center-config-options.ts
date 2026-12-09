import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamIdentityCenterConfigOptions = {
  /** The ARN of the IAM Identity Center instance used to integrate with OpenSearch Serverless. */
  instanceArn?: string;
  /**
   * The ARN of the IAM Identity Center application used to integrate with OpenSearch Serverless.
   */
  applicationArn?: string;
  /**
   * The name of the IAM Identity Center application used to integrate with OpenSearch Serverless.
   */
  applicationName?: string;
  /**
   * The description of the IAM Identity Center application used to integrate with OpenSearch
   * Serverless.
   */
  applicationDescription?: string;
  /** The user attribute for this IAM Identity Center integration. Defaults to UserId */
  userAttribute?: string;
  /** The group attribute for this IAM Identity Center integration. Defaults to GroupId. */
  groupAttribute?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamIdentityCenterConfigOptionsSchema: Schema<IamIdentityCenterConfigOptions> =
  s.object<IamIdentityCenterConfigOptions>(
    {
      instanceArn: s.optional(s.string()),
      applicationArn: s.optional(s.string()),
      applicationName: s.optional(s.string()),
      applicationDescription: s.optional(s.string()),
      userAttribute: s.optional(s.string()),
      groupAttribute: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

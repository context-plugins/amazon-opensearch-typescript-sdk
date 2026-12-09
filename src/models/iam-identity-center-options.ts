import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamIdentityCenterOptions = {
  /** Indicates whether IAM Identity Center is enabled for the OpenSearch application. */
  enabled?: boolean;
  iamIdentityCenterInstanceArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role assigned to the IAM Identity Center application
   * for the OpenSearch application.
   */
  iamRoleForIdentityCenterApplicationArn?: string;
  iamIdentityCenterApplicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamIdentityCenterOptionsSchema: Schema<IamIdentityCenterOptions> =
  s.object<IamIdentityCenterOptions>(
    {
      enabled: s.optional(s.boolean()),
      iamIdentityCenterInstanceArn: s.optional(s.string()),
      iamRoleForIdentityCenterApplicationArn: s.optional(s.string()),
      iamIdentityCenterApplicationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

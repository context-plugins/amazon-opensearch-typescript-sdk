import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsCognitoOptions = {
  /** Specifies the option to enable Cognito for Kibana authentication. */
  enabled?: boolean;
  /** Specifies the Cognito user pool ID for Kibana authentication. */
  userPoolId?: string;
  /** Specifies the Cognito identity pool ID for Kibana authentication. */
  identityPoolId?: string;
  /**
   * Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esCognitoOptionsSchema: Schema<EsCognitoOptions> = s.object<EsCognitoOptions>(
  {
    enabled: s.optional(s.boolean()),
    userPoolId: s.optional(s.string()),
    identityPoolId: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    _keysMap: {
      enabled: "Enabled",
      userPoolId: "UserPoolId",
      identityPoolId: "IdentityPoolId",
      roleArn: "RoleArn",
    },
  },
  { additionalProperties: s.json() },
);

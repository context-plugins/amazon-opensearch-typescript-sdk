import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoOptions = {
  /** Whether to enable or disable Amazon Cognito authentication for OpenSearch Dashboards. */
  enabled?: boolean;
  /**
   * The Amazon Cognito user pool ID that you want OpenSearch Service to use for OpenSearch
   * Dashboards authentication.
   */
  userPoolId?: string;
  /**
   * The Amazon Cognito identity pool ID that you want OpenSearch Service to use for OpenSearch
   * Dashboards authentication.
   */
  identityPoolId?: string;
  /**
   * The AmazonOpenSearchServiceCognitoAccess role that allows OpenSearch Service to configure your
   * user pool and identity pool.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoOptionsSchema: Schema<CognitoOptions> = s.object<CognitoOptions>(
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

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamFederationConfigOptions = {
  /**
   * The group attribute for this IAM federation integration. This attribute is used to map identity
   * provider groups to OpenSearch Serverless permissions.
   */
  groupAttribute?: string;
  /**
   * The user attribute for this IAM federation integration. This attribute is used to identify
   * users in the federated authentication process.
   */
  userAttribute?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamFederationConfigOptionsSchema: Schema<IamFederationConfigOptions> =
  s.object<IamFederationConfigOptions>(
    {
      groupAttribute: s.optional(s.string()),
      userAttribute: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

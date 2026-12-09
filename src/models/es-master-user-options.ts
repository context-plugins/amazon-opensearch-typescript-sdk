import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsMasterUserOptions = {
  /** ARN for the master user (if IAM is enabled). */
  masterUserArn?: string;
  /**
   * The master user's username, which is stored in the Amazon Elasticsearch Service domain's
   * internal database.
   */
  masterUserName?: string;
  /**
   * The master user's password, which is stored in the Amazon Elasticsearch Service domain's
   * internal database.
   */
  masterUserPassword?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esMasterUserOptionsSchema: Schema<EsMasterUserOptions> = s.object<EsMasterUserOptions>(
  {
    masterUserArn: s.optional(s.string()),
    masterUserName: s.optional(s.string()),
    masterUserPassword: s.optional(s.string()),
    _keysMap: {
      masterUserArn: "MasterUserARN",
      masterUserName: "MasterUserName",
      masterUserPassword: "MasterUserPassword",
    },
  },
  { additionalProperties: s.json() },
);

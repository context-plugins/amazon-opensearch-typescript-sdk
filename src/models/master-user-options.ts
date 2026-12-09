import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MasterUserOptions = {
  /**
   * Amazon Resource Name (ARN) for the master user. Only specify if InternalUserDatabaseEnabled is
   * false.
   */
  masterUserArn?: string;
  /** User name for the master user. Only specify if InternalUserDatabaseEnabled is true. */
  masterUserName?: string;
  /** Password for the master user. Only specify if InternalUserDatabaseEnabled is true. */
  masterUserPassword?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const masterUserOptionsSchema: Schema<MasterUserOptions> = s.object<MasterUserOptions>(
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

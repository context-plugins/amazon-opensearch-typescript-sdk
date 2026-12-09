import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rolesKeySchema, type RolesKey } from "./roles-key.js";
import { subjectKeySchema, type SubjectKey } from "./subject-key.js";

export type IdentityCenterOptions = {
  /** Indicates whether IAM Identity Center is enabled for the application. */
  enabledApiAccess?: boolean;
  /** The Amazon Resource Name (ARN) of the IAM Identity Center instance. */
  identityCenterInstanceArn?: string;
  /** The Region of the IAM Identity Center instance. */
  identityCenterInstanceRegion?: string;
  /**
   * Specifies the attribute that contains the subject identifier (such as username, user ID, or
   * email) in IAM Identity Center.
   */
  subjectKey?: SubjectKey;
  /**
   * Specifies the attribute that contains the backend role identifier (such as group name or group
   * ID) in IAM Identity Center.
   */
  rolesKey?: RolesKey;
  /**
   * The ARN of the IAM Identity Center application that integrates with Amazon OpenSearch Service.
   */
  identityCenterApplicationArn?: string;
  /** The identifier of the IAM Identity Store. */
  identityStoreId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityCenterOptionsSchema: Schema<IdentityCenterOptions> = s.object<IdentityCenterOptions>(
  {
    enabledApiAccess: s.optional(s.boolean()),
    identityCenterInstanceArn: s.optional(s.string()),
    identityCenterInstanceRegion: s.optional(s.string()),
    subjectKey: s.optional(s.lazy(() => subjectKeySchema)),
    rolesKey: s.optional(s.lazy(() => rolesKeySchema)),
    identityCenterApplicationArn: s.optional(s.string()),
    identityStoreId: s.optional(s.string()),
    _keysMap: {
      enabledApiAccess: "EnabledAPIAccess",
      identityCenterInstanceArn: "IdentityCenterInstanceARN",
      identityCenterInstanceRegion: "IdentityCenterInstanceRegion",
      subjectKey: "SubjectKey",
      rolesKey: "RolesKey",
      identityCenterApplicationArn: "IdentityCenterApplicationARN",
      identityStoreId: "IdentityStoreId",
    },
  },
  { additionalProperties: s.json() },
);

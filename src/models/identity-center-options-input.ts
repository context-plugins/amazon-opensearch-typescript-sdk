import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rolesKeySchema, type RolesKey } from "./roles-key.js";
import { subjectKeySchema, type SubjectKey } from "./subject-key.js";

export type IdentityCenterOptionsInput = {
  /**
   * Indicates whether IAM Identity Center is enabled for API access in Amazon OpenSearch Service.
   */
  enabledApiAccess?: boolean;
  /**
   * The ARN of the IAM Identity Center instance used to create an OpenSearch UI application that
   * uses IAM Identity Center for authentication.
   */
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityCenterOptionsInputSchema: Schema<IdentityCenterOptionsInput> =
  s.object<IdentityCenterOptionsInput>(
    {
      enabledApiAccess: s.optional(s.boolean()),
      identityCenterInstanceArn: s.optional(s.string()),
      identityCenterInstanceRegion: s.optional(s.string()),
      subjectKey: s.optional(s.lazy(() => subjectKeySchema)),
      rolesKey: s.optional(s.lazy(() => rolesKeySchema)),
      _keysMap: {
        enabledApiAccess: "EnabledAPIAccess",
        identityCenterInstanceArn: "IdentityCenterInstanceARN",
        identityCenterInstanceRegion: "IdentityCenterInstanceRegion",
        subjectKey: "SubjectKey",
        rolesKey: "RolesKey",
      },
    },
    { additionalProperties: s.json() },
  );

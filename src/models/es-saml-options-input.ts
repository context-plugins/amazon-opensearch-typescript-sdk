import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esSamlIdpSchema, type EsSamlIdp } from "./es-saml-idp.js";

export type EsSamlOptionsInput = {
  /** True if SAML is enabled. */
  enabled?: boolean;
  idp?: EsSamlIdp;
  /**
   * The SAML master username, which is stored in the Amazon Elasticsearch Service domain's internal
   * database.
   */
  masterUserName?: string;
  /** The backend role to which the SAML master user is mapped to. */
  masterBackendRole?: string;
  /** The key to use for matching the SAML Subject attribute. */
  subjectKey?: string;
  /** The key to use for matching the SAML Roles attribute. */
  rolesKey?: string;
  /**
   * The duration, in minutes, after which a user session becomes inactive. Acceptable values are
   * between 1 and 1440, and the default value is 60.
   */
  sessionTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esSamlOptionsInputSchema: Schema<EsSamlOptionsInput> = s.object<EsSamlOptionsInput>(
  {
    enabled: s.optional(s.boolean()),
    idp: s.optional(s.lazy(() => esSamlIdpSchema)),
    masterUserName: s.optional(s.string()),
    masterBackendRole: s.optional(s.string()),
    subjectKey: s.optional(s.string()),
    rolesKey: s.optional(s.string()),
    sessionTimeoutMinutes: s.optional(s.int()),
    _keysMap: {
      enabled: "Enabled",
      idp: "Idp",
      masterUserName: "MasterUserName",
      masterBackendRole: "MasterBackendRole",
      subjectKey: "SubjectKey",
      rolesKey: "RolesKey",
      sessionTimeoutMinutes: "SessionTimeoutMinutes",
    },
  },
  { additionalProperties: s.json() },
);

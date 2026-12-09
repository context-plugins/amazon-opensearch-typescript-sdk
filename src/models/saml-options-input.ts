import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { samlIdpSchema, type SamlIdp } from "./saml-idp.js";

export type SamlOptionsInput = {
  /** True to enable SAML authentication for a domain. */
  enabled?: boolean;
  idp?: SamlIdp;
  /** The SAML master user name, which is stored in the domain's internal user database. */
  masterUserName?: string;
  /** The backend role that the SAML master user is mapped to. */
  masterBackendRole?: string;
  /** Element of the SAML assertion to use for the user name. Default is NameID. */
  subjectKey?: string;
  /** Element of the SAML assertion to use for backend roles. Default is roles. */
  rolesKey?: string;
  /**
   * The duration, in minutes, after which a user session becomes inactive. Acceptable values are
   * between 1 and 1440, and the default value is 60.
   */
  sessionTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlOptionsInputSchema: Schema<SamlOptionsInput> = s.object<SamlOptionsInput>(
  {
    enabled: s.optional(s.boolean()),
    idp: s.optional(s.lazy(() => samlIdpSchema)),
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

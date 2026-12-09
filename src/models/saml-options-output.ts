import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { samlIdpSchema, type SamlIdp } from "./saml-idp.js";

export type SamlOptionsOutput = {
  /** True if SAML is enabled. */
  enabled?: boolean;
  idp?: SamlIdp;
  /** The key used for matching the SAML subject attribute. */
  subjectKey?: string;
  /** The key used for matching the SAML roles attribute. */
  rolesKey?: string;
  /** The duration, in minutes, after which a user session becomes inactive. */
  sessionTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlOptionsOutputSchema: Schema<SamlOptionsOutput> = s.object<SamlOptionsOutput>(
  {
    enabled: s.optional(s.boolean()),
    idp: s.optional(s.lazy(() => samlIdpSchema)),
    subjectKey: s.optional(s.string()),
    rolesKey: s.optional(s.string()),
    sessionTimeoutMinutes: s.optional(s.int()),
    _keysMap: {
      enabled: "Enabled",
      idp: "Idp",
      subjectKey: "SubjectKey",
      rolesKey: "RolesKey",
      sessionTimeoutMinutes: "SessionTimeoutMinutes",
    },
  },
  { additionalProperties: s.json() },
);

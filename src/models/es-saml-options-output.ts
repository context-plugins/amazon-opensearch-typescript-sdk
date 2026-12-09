import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esSamlIdpSchema, type EsSamlIdp } from "./es-saml-idp.js";

export type EsSamlOptionsOutput = {
  /** True if SAML is enabled. */
  enabled?: boolean;
  idp?: EsSamlIdp;
  /** The key used for matching the SAML Subject attribute. */
  subjectKey?: string;
  /** The key used for matching the SAML Roles attribute. */
  rolesKey?: string;
  /** The duration, in minutes, after which a user session becomes inactive. */
  sessionTimeoutMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esSamlOptionsOutputSchema: Schema<EsSamlOptionsOutput> = s.object<EsSamlOptionsOutput>(
  {
    enabled: s.optional(s.boolean()),
    idp: s.optional(s.lazy(() => esSamlIdpSchema)),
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

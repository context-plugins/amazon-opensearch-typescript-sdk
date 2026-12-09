import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamFederationOptionsOutput = {
  /** Indicates whether IAM identity federation is currently enabled for the domain. */
  enabled?: boolean;
  /** The configured key in the SAML assertion for the user's subject identifier. */
  subjectKey?: string;
  /** The configured key in the SAML assertion for the user's role information. */
  rolesKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamFederationOptionsOutputSchema: Schema<IamFederationOptionsOutput> =
  s.object<IamFederationOptionsOutput>(
    {
      enabled: s.optional(s.boolean()),
      subjectKey: s.optional(s.string()),
      rolesKey: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        subjectKey: "SubjectKey",
        rolesKey: "RolesKey",
      },
    },
    { additionalProperties: s.json() },
  );

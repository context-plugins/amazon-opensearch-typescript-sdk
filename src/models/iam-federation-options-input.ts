import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamFederationOptionsInput = {
  /** Specifies whether IAM identity federation is enabled for the OpenSearch domain. */
  enabled?: boolean;
  /** The key in the SAML assertion that contains the user's subject identifier. */
  subjectKey?: string;
  /** The key in the SAML assertion that contains the user's role information. */
  rolesKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamFederationOptionsInputSchema: Schema<IamFederationOptionsInput> =
  s.object<IamFederationOptionsInput>(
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

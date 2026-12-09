import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JwtOptionsInput = {
  /** True to enable JWT authentication and authorization for a domain. */
  enabled?: boolean;
  /** Element of the JWT assertion to use for the user name. */
  subjectKey?: string;
  /** Element of the JWT assertion to use for roles. */
  rolesKey?: string;
  /**
   * The URL endpoint that hosts the JSON Web Key Set (JWKS) containing public keys used to verify
   * JWT signatures.
   */
  jwksUrl?: string;
  /** Element of the JWT assertion used by the cluster to verify JWT signatures. */
  publicKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jwtOptionsInputSchema: Schema<JwtOptionsInput> = s.object<JwtOptionsInput>(
  {
    enabled: s.optional(s.boolean()),
    subjectKey: s.optional(s.string()),
    rolesKey: s.optional(s.string()),
    jwksUrl: s.optional(s.string()),
    publicKey: s.optional(s.string()),
    _keysMap: {
      enabled: "Enabled",
      subjectKey: "SubjectKey",
      rolesKey: "RolesKey",
      jwksUrl: "JwksUrl",
      publicKey: "PublicKey",
    },
  },
  { additionalProperties: s.json() },
);

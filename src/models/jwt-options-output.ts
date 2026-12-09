import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JwtOptionsOutput = {
  /** True if JWT use is enabled. */
  enabled?: boolean;
  /** The key used for matching the JWT subject attribute. */
  subjectKey?: string;
  /** The key used for matching the JWT roles attribute. */
  rolesKey?: string;
  /**
   * The configured JWKS URL endpoint from which the cluster retrieves public keys to verify JWT
   * requests.
   */
  jwksUrl?: string;
  /** The key used to verify the signature of incoming JWT requests. */
  publicKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jwtOptionsOutputSchema: Schema<JwtOptionsOutput> = s.object<JwtOptionsOutput>(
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

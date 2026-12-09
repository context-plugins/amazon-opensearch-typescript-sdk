import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esMasterUserOptionsSchema, type EsMasterUserOptions } from "./es-master-user-options.js";
import { esSamlOptionsInputSchema, type EsSamlOptionsInput } from "./es-saml-options-input.js";

export type EsAdvancedSecurityOptionsInput = {
  /** True if advanced security is enabled. */
  enabled?: boolean;
  /** True if the internal user database is enabled. */
  internalUserDatabaseEnabled?: boolean;
  masterUserOptions?: EsMasterUserOptions;
  samlOptions?: EsSamlOptionsInput;
  /**
   * True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is
   * enabled on existing domains.
   */
  anonymousAuthEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAdvancedSecurityOptionsInputSchema: Schema<EsAdvancedSecurityOptionsInput> =
  s.object<EsAdvancedSecurityOptionsInput>(
    {
      enabled: s.optional(s.boolean()),
      internalUserDatabaseEnabled: s.optional(s.boolean()),
      masterUserOptions: s.optional(s.lazy(() => esMasterUserOptionsSchema)),
      samlOptions: s.optional(s.lazy(() => esSamlOptionsInputSchema)),
      anonymousAuthEnabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
        internalUserDatabaseEnabled: "InternalUserDatabaseEnabled",
        masterUserOptions: "MasterUserOptions",
        samlOptions: "SAMLOptions",
        anonymousAuthEnabled: "AnonymousAuthEnabled",
      },
    },
    { additionalProperties: s.json() },
  );

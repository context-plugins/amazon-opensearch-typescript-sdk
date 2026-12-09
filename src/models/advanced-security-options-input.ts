import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamFederationOptionsInputSchema,
  type IamFederationOptionsInput,
} from "./iam-federation-options-input.js";
import { jwtOptionsInputSchema, type JwtOptionsInput } from "./jwt-options-input.js";
import { masterUserOptionsSchema, type MasterUserOptions } from "./master-user-options.js";
import { samlOptionsInputSchema, type SamlOptionsInput } from "./saml-options-input.js";

export type AdvancedSecurityOptionsInput = {
  /** True to enable fine-grained access control. */
  enabled?: boolean;
  /** True to enable the internal user database. */
  internalUserDatabaseEnabled?: boolean;
  masterUserOptions?: MasterUserOptions;
  samlOptions?: SamlOptionsInput;
  jwtOptions?: JwtOptionsInput;
  iamFederationOptions?: IamFederationOptionsInput;
  /**
   * True to enable a 30-day migration period during which administrators can create role mappings.
   * Only necessary when enabling fine-grained access control on an existing domain.
   */
  anonymousAuthEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedSecurityOptionsInputSchema: Schema<AdvancedSecurityOptionsInput> =
  s.object<AdvancedSecurityOptionsInput>(
    {
      enabled: s.optional(s.boolean()),
      internalUserDatabaseEnabled: s.optional(s.boolean()),
      masterUserOptions: s.optional(s.lazy(() => masterUserOptionsSchema)),
      samlOptions: s.optional(s.lazy(() => samlOptionsInputSchema)),
      jwtOptions: s.optional(s.lazy(() => jwtOptionsInputSchema)),
      iamFederationOptions: s.optional(s.lazy(() => iamFederationOptionsInputSchema)),
      anonymousAuthEnabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
        internalUserDatabaseEnabled: "InternalUserDatabaseEnabled",
        masterUserOptions: "MasterUserOptions",
        samlOptions: "SAMLOptions",
        jwtOptions: "JWTOptions",
        iamFederationOptions: "IAMFederationOptions",
        anonymousAuthEnabled: "AnonymousAuthEnabled",
      },
    },
    { additionalProperties: s.json() },
  );

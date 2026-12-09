import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamFederationOptionsOutputSchema,
  type IamFederationOptionsOutput,
} from "./iam-federation-options-output.js";
import { jwtOptionsOutputSchema, type JwtOptionsOutput } from "./jwt-options-output.js";
import { samlOptionsOutputSchema, type SamlOptionsOutput } from "./saml-options-output.js";

export type AdvancedSecurityOptions = {
  /** True if fine-grained access control is enabled. */
  enabled?: boolean;
  /** True if the internal user database is enabled. */
  internalUserDatabaseEnabled?: boolean;
  samlOptions?: SamlOptionsOutput;
  jwtOptions?: JwtOptionsOutput;
  iamFederationOptions?: IamFederationOptionsOutput;
  /**
   * Date and time when the migration period will be disabled. Only necessary when enabling
   * fine-grained access control on an existing domain.
   */
  anonymousAuthDisableDate?: Date;
  /**
   * True if a 30-day migration period is enabled, during which administrators can create role
   * mappings. Only necessary when enabling fine-grained access control on an existing domain.
   */
  anonymousAuthEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedSecurityOptionsSchema: Schema<AdvancedSecurityOptions> =
  s.object<AdvancedSecurityOptions>(
    {
      enabled: s.optional(s.boolean()),
      internalUserDatabaseEnabled: s.optional(s.boolean()),
      samlOptions: s.optional(s.lazy(() => samlOptionsOutputSchema)),
      jwtOptions: s.optional(s.lazy(() => jwtOptionsOutputSchema)),
      iamFederationOptions: s.optional(s.lazy(() => iamFederationOptionsOutputSchema)),
      anonymousAuthDisableDate: s.optional(s.dateTime()),
      anonymousAuthEnabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
        internalUserDatabaseEnabled: "InternalUserDatabaseEnabled",
        samlOptions: "SAMLOptions",
        jwtOptions: "JWTOptions",
        iamFederationOptions: "IAMFederationOptions",
        anonymousAuthDisableDate: "AnonymousAuthDisableDate",
        anonymousAuthEnabled: "AnonymousAuthEnabled",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamFederationConfigOptionsSchema,
  type IamFederationConfigOptions,
} from "./iam-federation-config-options.js";
import { samlConfigOptionsSchema, type SamlConfigOptions } from "./saml-config-options.js";
import {
  updateIamIdentityCenterConfigOptionsSchema,
  type UpdateIamIdentityCenterConfigOptions,
} from "./update-iam-identity-center-config-options.js";

export type UpdateSecurityConfigRequest = {
  /**
   * The security configuration identifier. For SAML the ID will be
   * saml/&lt;accountId&gt;/&lt;idpProviderName&gt;. For example, saml/123456789123/OKTADev.
   */
  id: string;
  /**
   * The version of the security configuration to be updated. You can find the most recent version
   * of a security configuration using the GetSecurityPolicy command.
   */
  configVersion: string;
  /** A description of the security configuration. */
  description?: string;
  samlOptions?: SamlConfigOptions;
  iamIdentityCenterOptionsUpdates?: UpdateIamIdentityCenterConfigOptions;
  iamFederationOptions?: IamFederationConfigOptions;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSecurityConfigRequestSchema: Schema<UpdateSecurityConfigRequest> =
  s.object<UpdateSecurityConfigRequest>(
    {
      id: s.string(),
      configVersion: s.string(),
      description: s.optional(s.string()),
      samlOptions: s.optional(s.lazy(() => samlConfigOptionsSchema)),
      iamIdentityCenterOptionsUpdates: s.optional(s.lazy(() => updateIamIdentityCenterConfigOptionsSchema)),
      iamFederationOptions: s.optional(s.lazy(() => iamFederationConfigOptionsSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

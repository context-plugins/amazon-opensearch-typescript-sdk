import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createIamIdentityCenterConfigOptionsSchema,
  type CreateIamIdentityCenterConfigOptions,
} from "./create-iam-identity-center-config-options.js";
import {
  iamFederationConfigOptionsSchema,
  type IamFederationConfigOptions,
} from "./iam-federation-config-options.js";
import { samlConfigOptionsSchema, type SamlConfigOptions } from "./saml-config-options.js";

export type CreateSecurityConfigRequest = {
  /** The type of security configuration. */
  type: string;
  /** The name of the security configuration. */
  name: string;
  /** A description of the security configuration. */
  description?: string;
  samlOptions?: SamlConfigOptions;
  iamIdentityCenterOptions?: CreateIamIdentityCenterConfigOptions;
  iamFederationOptions?: IamFederationConfigOptions;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityConfigRequestSchema: Schema<CreateSecurityConfigRequest> =
  s.object<CreateSecurityConfigRequest>(
    {
      type: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      samlOptions: s.optional(s.lazy(() => samlConfigOptionsSchema)),
      iamIdentityCenterOptions: s.optional(s.lazy(() => createIamIdentityCenterConfigOptionsSchema)),
      iamFederationOptions: s.optional(s.lazy(() => iamFederationConfigOptionsSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

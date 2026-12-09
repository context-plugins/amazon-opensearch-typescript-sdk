import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamFederationConfigOptionsSchema,
  type IamFederationConfigOptions,
} from "./iam-federation-config-options.js";
import {
  iamIdentityCenterConfigOptionsSchema,
  type IamIdentityCenterConfigOptions,
} from "./iam-identity-center-config-options.js";
import { samlConfigOptionsSchema, type SamlConfigOptions } from "./saml-config-options.js";

export type SecurityConfigDetail = {
  /** The unique identifier of the security configuration. */
  id?: string;
  /** The type of security configuration. */
  type?: string;
  /** The version of the security configuration. */
  configVersion?: string;
  /** The description of the security configuration. */
  description?: string;
  samlOptions?: SamlConfigOptions;
  iamIdentityCenterOptions?: IamIdentityCenterConfigOptions;
  iamFederationOptions?: IamFederationConfigOptions;
  /** The date the configuration was created. */
  createdDate?: number;
  /** The timestamp of when the configuration was last modified. */
  lastModifiedDate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityConfigDetailSchema: Schema<SecurityConfigDetail> = s.object<SecurityConfigDetail>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    configVersion: s.optional(s.string()),
    description: s.optional(s.string()),
    samlOptions: s.optional(s.lazy(() => samlConfigOptionsSchema)),
    iamIdentityCenterOptions: s.optional(s.lazy(() => iamIdentityCenterConfigOptionsSchema)),
    iamFederationOptions: s.optional(s.lazy(() => iamFederationConfigOptionsSchema)),
    createdDate: s.optional(s.int()),
    lastModifiedDate: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

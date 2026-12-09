import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SamlConfigOptions = {
  /** The XML IdP metadata file generated from your identity provider. */
  metadata: string;
  /** A user attribute for this SAML integration. */
  userAttribute?: string;
  /** The group attribute for this SAML integration. */
  groupAttribute?: string;
  /** Custom entity ID attribute to override the default entity ID for this SAML integration. */
  openSearchServerlessEntityId?: string;
  /** The session timeout, in minutes. Default is 60 minutes (12 hours). */
  sessionTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlConfigOptionsSchema: Schema<SamlConfigOptions> = s.object<SamlConfigOptions>(
  {
    metadata: s.string(),
    userAttribute: s.optional(s.string()),
    groupAttribute: s.optional(s.string()),
    openSearchServerlessEntityId: s.optional(s.string()),
    sessionTimeout: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

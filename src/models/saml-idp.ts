import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SamlIdp = {
  /** The metadata of the SAML application, in XML format. */
  metadataContent: string;
  /** The unique entity ID of the application in the SAML identity provider. */
  entityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlIdpSchema: Schema<SamlIdp> = s.object<SamlIdp>(
  {
    metadataContent: s.string(),
    entityId: s.string(),
    _keysMap: {
      metadataContent: "MetadataContent",
      entityId: "EntityId",
    },
  },
  { additionalProperties: s.json() },
);

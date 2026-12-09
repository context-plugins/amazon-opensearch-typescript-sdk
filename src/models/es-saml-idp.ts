import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsSamlIdp = {
  /** The Metadata of the SAML application in xml format. */
  metadataContent: string;
  /** The unique Entity ID of the application in SAML Identity Provider. */
  entityId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esSamlIdpSchema: Schema<EsSamlIdp> = s.object<EsSamlIdp>(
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

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyStoreAccessOptionSchema, type KeyStoreAccessOption } from "./key-store-access-option.js";

export type PackageAssociationConfiguration = {
  keyStoreAccessOption?: KeyStoreAccessOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageAssociationConfigurationSchema: Schema<PackageAssociationConfiguration> =
  s.object<PackageAssociationConfiguration>(
    {
      keyStoreAccessOption: s.optional(s.lazy(() => keyStoreAccessOptionSchema)),
      _keysMap: {
        keyStoreAccessOption: "KeyStoreAccessOption",
      },
    },
    { additionalProperties: s.json() },
  );

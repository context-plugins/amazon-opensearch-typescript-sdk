import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esStorageTypeLimitSchema, type EsStorageTypeLimit } from "./es-storage-type-limit.js";

export type EsStorageType = {
  storageTypeName?: string;
  storageSubTypeName?: string;
  /** List of limits that are applicable for given storage type. */
  storageTypeLimits?: EsStorageTypeLimit[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esStorageTypeSchema: Schema<EsStorageType> = s.object<EsStorageType>(
  {
    storageTypeName: s.optional(s.string()),
    storageSubTypeName: s.optional(s.string()),
    storageTypeLimits: s.optional(s.array(s.lazy(() => esStorageTypeLimitSchema))),
    _keysMap: {
      storageTypeName: "StorageTypeName",
      storageSubTypeName: "StorageSubTypeName",
      storageTypeLimits: "StorageTypeLimits",
    },
  },
  { additionalProperties: s.json() },
);

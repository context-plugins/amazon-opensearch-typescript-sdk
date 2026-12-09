import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageTypeLimitSchema, type StorageTypeLimit } from "./storage-type-limit.js";

export type StorageType = {
  /** The name of the storage type. */
  storageTypeName?: string;
  /** The storage sub-type, such as gp3 or io1. */
  storageSubTypeName?: string;
  /** Limits that are applicable for the given storage type. */
  storageTypeLimits?: StorageTypeLimit[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageTypeSchema: Schema<StorageType> = s.object<StorageType>(
  {
    storageTypeName: s.optional(s.string()),
    storageSubTypeName: s.optional(s.string()),
    storageTypeLimits: s.optional(s.array(s.lazy(() => storageTypeLimitSchema))),
    _keysMap: {
      storageTypeName: "StorageTypeName",
      storageSubTypeName: "StorageSubTypeName",
      storageTypeLimits: "StorageTypeLimits",
    },
  },
  { additionalProperties: s.json() },
);

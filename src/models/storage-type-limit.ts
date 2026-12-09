import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StorageTypeLimit = {
  /**
   * Name of storage limits that are applicable for the given storage type. If StorageType is ebs,
   * the following options are available: MinimumVolumeSize - Minimum volume size that is available
   * for the given storage type. Can be empty if not applicable. MaximumVolumeSize - Maximum volume
   * size that is available for the given storage type. Can be empty if not applicable. MaximumIops
   * - Maximum amount of IOPS that is available for the given the storage type. Can be empty if not
   * applicable. MinimumIops - Minimum amount of IOPS that is available for the given the storage
   * type. Can be empty if not applica
   */
  limitName?: string;
  /** The limit values. */
  limitValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageTypeLimitSchema: Schema<StorageTypeLimit> = s.object<StorageTypeLimit>(
  {
    limitName: s.optional(s.string()),
    limitValues: s.optional(s.array(s.string())),
    _keysMap: {
      limitName: "LimitName",
      limitValues: "LimitValues",
    },
  },
  { additionalProperties: s.json() },
);

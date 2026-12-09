import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsStorageTypeLimit = {
  /**
   * Name of storage limits that are applicable for given storage type. If StorageType is ebs,
   * following storage options are applicable MinimumVolumeSize Minimum amount of volume size that
   * is applicable for given storage type.It can be empty if it is not applicable. MaximumVolumeSize
   * Maximum amount of volume size that is applicable for given storage type.It can be empty if it
   * is not applicable. MaximumIops Maximum amount of Iops that is applicable for given storage
   * type.It can be empty if it is not applicable. MinimumIops Minimum amount of Iops that is
   * applicable for given storage type.It can be em
   */
  limitName?: string;
  /** Values for the StorageTypeLimit$LimitName . */
  limitValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esStorageTypeLimitSchema: Schema<EsStorageTypeLimit> = s.object<EsStorageTypeLimit>(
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

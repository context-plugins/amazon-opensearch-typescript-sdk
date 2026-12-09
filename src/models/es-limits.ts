import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esAdditionalLimitSchema, type EsAdditionalLimit } from "./es-additional-limit.js";
import { esStorageTypeSchema, type EsStorageType } from "./es-storage-type.js";
import { instanceLimitsSchema, type InstanceLimits } from "./instance-limits.js";

export type EsLimits = {
  /**
   * StorageType represents the list of storage related types and attributes that are available for
   * given InstanceType.
   */
  storageTypes?: EsStorageType[];
  instanceLimits?: InstanceLimits;
  /**
   * List of additional limits that are specific to a given InstanceType and for each of it's
   * InstanceRole .
   */
  additionalLimits?: EsAdditionalLimit[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esLimitsSchema: Schema<EsLimits> = s.object<EsLimits>(
  {
    storageTypes: s.optional(s.array(s.lazy(() => esStorageTypeSchema))),
    instanceLimits: s.optional(s.lazy(() => instanceLimitsSchema)),
    additionalLimits: s.optional(s.array(s.lazy(() => esAdditionalLimitSchema))),
    _keysMap: {
      storageTypes: "StorageTypes",
      instanceLimits: "InstanceLimits",
      additionalLimits: "AdditionalLimits",
    },
  },
  { additionalProperties: s.json() },
);

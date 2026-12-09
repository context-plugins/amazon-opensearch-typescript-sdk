import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalLimitSchema, type AdditionalLimit } from "./additional-limit.js";
import { instanceLimitsSchema, type InstanceLimits } from "./instance-limits.js";
import { storageTypeSchema, type StorageType } from "./storage-type.js";

export type Limits = {
  /** Storage-related attributes that are available for a given instance type. */
  storageTypes?: StorageType[];
  instanceLimits?: InstanceLimits;
  /**
   * List of additional limits that are specific to a given instance type for each of its instance
   * roles.
   */
  additionalLimits?: AdditionalLimit[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitsSchema: Schema<Limits> = s.object<Limits>(
  {
    storageTypes: s.optional(s.array(s.lazy(() => storageTypeSchema))),
    instanceLimits: s.optional(s.lazy(() => instanceLimitsSchema)),
    additionalLimits: s.optional(s.array(s.lazy(() => additionalLimitSchema))),
    _keysMap: {
      storageTypes: "StorageTypes",
      instanceLimits: "InstanceLimits",
      additionalLimits: "AdditionalLimits",
    },
  },
  { additionalProperties: s.json() },
);

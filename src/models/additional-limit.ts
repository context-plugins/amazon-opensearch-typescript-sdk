import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdditionalLimit = {
  /**
   * MaximumNumberOfDataNodesSupported - This attribute only applies to master nodes and specifies
   * the maximum number of data nodes of a given instance type a master node can support.
   * MaximumNumberOfDataNodesWithoutMasterNode - This attribute only applies to data nodes and
   * specifies the maximum number of data nodes of a given instance type can exist without a master
   * node governing them.
   */
  limitName?: string;
  /** The values of the additional instance type limits. */
  limitValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalLimitSchema: Schema<AdditionalLimit> = s.object<AdditionalLimit>(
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

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsAdditionalLimit = {
  /**
   * Name of Additional Limit is specific to a given InstanceType and for each of it's InstanceRole
   * etc. Attributes and their details: MaximumNumberOfDataNodesSupported This attribute will be
   * present in Master node only to specify how much data nodes upto which given
   * ESPartitionInstanceType can support as master node. MaximumNumberOfDataNodesWithoutMasterNode
   * This attribute will be present in Data node only to specify how much data nodes of given
   * ESPartitionInstanceType upto which you don't need any master nodes to govern them.
   */
  limitName?: string;
  /** Value for given AdditionalLimit$LimitName . */
  limitValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAdditionalLimitSchema: Schema<EsAdditionalLimit> = s.object<EsAdditionalLimit>(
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

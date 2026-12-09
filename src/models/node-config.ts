import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type NodeConfig = {
  /** A boolean value indicating whether a specific node type is active or inactive. */
  enabled?: boolean;
  /** The instance type of a particular node within the cluster. */
  type?: Type;
  /** The number of nodes of a specific type within the cluster. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeConfigSchema: Schema<NodeConfig> = s.object<NodeConfig>(
  {
    enabled: s.optional(s.boolean()),
    type: s.optional(s.lazy(() => typeSchema)),
    count: s.optional(s.int()),
    _keysMap: {
      enabled: "Enabled",
      type: "Type",
      count: "Count",
    },
  },
  { additionalProperties: s.json() },
);

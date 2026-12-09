import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeConfigSchema, type NodeConfig } from "./node-config.js";
import { nodeTypeSchema, type NodeType } from "./node-type.js";

export type NodeOption = {
  /** Defines the type of node, such as coordinating nodes. */
  nodeType?: NodeType;
  nodeConfig?: NodeConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeOptionSchema: Schema<NodeOption> = s.object<NodeOption>(
  {
    nodeType: s.optional(s.lazy(() => nodeTypeSchema)),
    nodeConfig: s.optional(s.lazy(() => nodeConfigSchema)),
    _keysMap: {
      nodeType: "NodeType",
      nodeConfig: "NodeConfig",
    },
  },
  { additionalProperties: s.json() },
);

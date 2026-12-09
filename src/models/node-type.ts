import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Defines the type of node, such as coordinating nodes. */
export const NodeType = {
  Coordinator: "coordinator",
} as const;
export type NodeType = (typeof NodeType)[keyof typeof NodeType] | (string & {});

export const nodeTypeSchema: EnumSchema<NodeType> = s.enumOf<NodeType>(NodeType);

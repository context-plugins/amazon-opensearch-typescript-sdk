import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the nodes is a data, master, or UltraWarm node. */
export const NodeTypeDomainNodesStatus = {
  Data: "Data",
  Ultrawarm: "Ultrawarm",
  Master: "Master",
  Warm: "Warm",
} as const;
export type NodeTypeDomainNodesStatus =
  | (typeof NodeTypeDomainNodesStatus)[keyof typeof NodeTypeDomainNodesStatus]
  | (string & {});

export const nodeTypeDomainNodesStatusSchema: EnumSchema<NodeTypeDomainNodesStatus> =
  s.enumOf<NodeTypeDomainNodesStatus>(NodeTypeDomainNodesStatus);

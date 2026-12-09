import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates if the node is active or in standby. */
export const NodeStatus = {
  Active: "Active",
  StandBy: "StandBy",
  NotAvailable: "NotAvailable",
} as const;
export type NodeStatus = (typeof NodeStatus)[keyof typeof NodeStatus] | (string & {});

export const nodeStatusSchema: EnumSchema<NodeStatus> = s.enumOf<NodeStatus>(NodeStatus);

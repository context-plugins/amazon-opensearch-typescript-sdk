import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the domain has an elected master node. Available - The domain has an elected
 * master node. UnAvailable - The master node hasn't yet been elected, and a quorum to elect a new
 * master node hasn't been reached.
 */
export const MasterNode = {
  Available: "Available",
  UnAvailable: "UnAvailable",
} as const;
export type MasterNode = (typeof MasterNode)[keyof typeof MasterNode] | (string & {});

export const masterNodeSchema: EnumSchema<MasterNode> = s.enumOf<MasterNode>(MasterNode);

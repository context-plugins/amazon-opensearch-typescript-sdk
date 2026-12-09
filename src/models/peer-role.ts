import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The peer's role in the relationship, either PRIMARY or SECONDARY. */
export const PeerRole = {
  Primary: "PRIMARY",
  Secondary: "SECONDARY",
} as const;
export type PeerRole = (typeof PeerRole)[keyof typeof PeerRole] | (string & {});

export const peerRoleSchema: EnumSchema<PeerRole> = s.enumOf<PeerRole>(PeerRole);

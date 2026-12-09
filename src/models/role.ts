import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The domain's role in the arrangement, either PRIMARY or SECONDARY. Absent when the domain is not
 * replicating.
 */
export const Role = {
  Primary: "PRIMARY",
  Secondary: "SECONDARY",
} as const;
export type Role = (typeof Role)[keyof typeof Role] | (string & {});

export const roleSchema: EnumSchema<Role> = s.enumOf<Role>(Role);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the attribute that contains the backend role identifier (such as group name or group
 * ID) in IAM Identity Center.
 */
export const RolesKey = {
  GroupName: "GroupName",
  GroupId: "GroupId",
} as const;
export type RolesKey = (typeof RolesKey)[keyof typeof RolesKey] | (string & {});

export const rolesKeySchema: EnumSchema<RolesKey> = s.enumOf<RolesKey>(RolesKey);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the capability. Possible values: creating, create_failed, active, updating,
 * update_failed, deleting, delete_failed.
 */
export const StatusVariantTdukch = {
  Creating: "creating",
  CreateFailed: "create_failed",
  Active: "active",
  Updating: "updating",
  UpdateFailed: "update_failed",
  Deleting: "deleting",
  DeleteFailed: "delete_failed",
} as const;
export type StatusVariantTdukch =
  | (typeof StatusVariantTdukch)[keyof typeof StatusVariantTdukch]
  | (string & {});

export const statusVariantTdukchSchema: EnumSchema<StatusVariantTdukch> =
  s.enumOf<StatusVariantTdukch>(StatusVariantTdukch);

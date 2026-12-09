import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the deregistration operation. Returns deleting when the capability is being
 * removed.
 */
export const Status = {
  Creating: "creating",
  CreateFailed: "create_failed",
  Active: "active",
  Updating: "updating",
  UpdateFailed: "update_failed",
  Deleting: "deleting",
  DeleteFailed: "delete_failed",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);

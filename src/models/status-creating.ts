import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the endpoint. */
export const StatusCreating = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Active: "ACTIVE",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusCreating = (typeof StatusCreating)[keyof typeof StatusCreating] | (string & {});

export const statusCreatingSchema: EnumSchema<StatusCreating> = s.enumOf<StatusCreating>(StatusCreating);

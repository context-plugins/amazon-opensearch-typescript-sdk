import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the pipeline. */
export const StatusCreatingUpdating = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  Starting: "STARTING",
  StartFailed: "START_FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type StatusCreatingUpdating =
  | (typeof StatusCreatingUpdating)[keyof typeof StatusCreatingUpdating]
  | (string & {});

export const statusCreatingUpdatingSchema: EnumSchema<StatusCreatingUpdating> =
  s.enumOf<StatusCreatingUpdating>(StatusCreatingUpdating);

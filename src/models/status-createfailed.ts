import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the endpoint. */
export const StatusCreatefailed = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Active: "ACTIVE",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusCreatefailed = (typeof StatusCreatefailed)[keyof typeof StatusCreatefailed] | (string & {});

export const statusCreatefailedSchema: EnumSchema<StatusCreatefailed> =
  s.enumOf<StatusCreatefailed>(StatusCreatefailed);

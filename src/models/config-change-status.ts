import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the configuration change. */
export const ConfigChangeStatus = {
  Pending: "Pending",
  Initializing: "Initializing",
  Validating: "Validating",
  ValidationFailed: "ValidationFailed",
  ApplyingChanges: "ApplyingChanges",
  Completed: "Completed",
  PendingUserInput: "PendingUserInput",
  Cancelled: "Cancelled",
} as const;
export type ConfigChangeStatus = (typeof ConfigChangeStatus)[keyof typeof ConfigChangeStatus] | (string & {});

export const configChangeStatusSchema: EnumSchema<ConfigChangeStatus> =
  s.enumOf<ConfigChangeStatus>(ConfigChangeStatus);

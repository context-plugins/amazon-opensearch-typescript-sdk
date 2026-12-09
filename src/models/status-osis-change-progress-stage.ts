import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the stage that the change is in. */
export const StatusOsisChangeProgressStage = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusOsisChangeProgressStage =
  | (typeof StatusOsisChangeProgressStage)[keyof typeof StatusOsisChangeProgressStage]
  | (string & {});

export const statusOsisChangeProgressStageSchema: EnumSchema<StatusOsisChangeProgressStage> =
  s.enumOf<StatusOsisChangeProgressStage>(StatusOsisChangeProgressStage);

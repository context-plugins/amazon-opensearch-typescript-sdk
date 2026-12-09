import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configChangeStatusSchema, type ConfigChangeStatus } from "./config-change-status.js";
import { initiatedBySchema, type InitiatedBy } from "./initiated-by.js";

export type ChangeProgressDetails = {
  /** The ID of the configuration change. */
  changeId?: string;
  /** A message corresponding to the status of the configuration change. */
  message?: string;
  /** The current status of the configuration change. */
  configChangeStatus?: ConfigChangeStatus;
  /** The IAM principal who initiated the configuration change. */
  initiatedBy?: InitiatedBy;
  /** The time that the configuration change was initiated, in Universal Coordinated Time (UTC). */
  startTime?: Date;
  /** The last time that the configuration change was updated. */
  lastUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeProgressDetailsSchema: Schema<ChangeProgressDetails> = s.object<ChangeProgressDetails>(
  {
    changeId: s.optional(s.string()),
    message: s.optional(s.string()),
    configChangeStatus: s.optional(s.lazy(() => configChangeStatusSchema)),
    initiatedBy: s.optional(s.lazy(() => initiatedBySchema)),
    startTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.optional(s.dateTime()),
    _keysMap: {
      changeId: "ChangeId",
      message: "Message",
      configChangeStatus: "ConfigChangeStatus",
      initiatedBy: "InitiatedBy",
      startTime: "StartTime",
      lastUpdatedTime: "LastUpdatedTime",
    },
  },
  { additionalProperties: s.json() },
);

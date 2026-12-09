import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configChangeStatusSchema, type ConfigChangeStatus } from "./config-change-status.js";
import { initiatedBySchema, type InitiatedBy } from "./initiated-by.js";

export type EsChangeProgressDetails = {
  /** The unique change identifier associated with a specific domain configuration change. */
  changeId?: string;
  /** Contains an optional message associated with the domain configuration change. */
  message?: string;
  /** The current status of the configuration change. */
  configChangeStatus?: ConfigChangeStatus;
  /** The time that the configuration change was initiated, in Universal Coordinated Time (UTC). */
  startTime?: Date;
  /** The last time that the configuration change was updated. */
  lastUpdatedTime?: Date;
  /** The IAM principal who initiated the configuration change. */
  initiatedBy?: InitiatedBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esChangeProgressDetailsSchema: Schema<EsChangeProgressDetails> =
  s.object<EsChangeProgressDetails>(
    {
      changeId: s.optional(s.string()),
      message: s.optional(s.string()),
      configChangeStatus: s.optional(s.lazy(() => configChangeStatusSchema)),
      startTime: s.optional(s.dateTime()),
      lastUpdatedTime: s.optional(s.dateTime()),
      initiatedBy: s.optional(s.lazy(() => initiatedBySchema)),
      _keysMap: {
        changeId: "ChangeId",
        message: "Message",
        configChangeStatus: "ConfigChangeStatus",
        startTime: "StartTime",
        lastUpdatedTime: "LastUpdatedTime",
        initiatedBy: "InitiatedBy",
      },
    },
    { additionalProperties: s.json() },
  );

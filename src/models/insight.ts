import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prioritySchema, type Priority } from "./priority.js";
import { statusInsightSchema, type StatusInsight } from "./status-insight.js";
import { typeInsightSchema, type TypeInsight } from "./type-insight.js";

export type Insight = {
  /** The unique identifier of the insight. */
  insightId?: string;
  /** The display name of the insight. */
  displayName?: string;
  /** The type of the insight. Possible values are EVENT and RECOMMENDATION. */
  type?: TypeInsight;
  /** The priority level of the insight. Possible values are CRITICAL, HIGH, MEDIUM, and LOW. */
  priority?: Priority;
  /** The current status of the insight. Possible values are ACTIVE, RESOLVED, and DISMISSED. */
  status?: StatusInsight;
  /** The timestamp when the insight was created, in epoch milliseconds. */
  creationTime?: Date;
  /** The timestamp when the insight was last updated, in epoch milliseconds. */
  updateTime?: Date;
  /** Indicates whether the insight is experimental. */
  isExperimental?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightSchema: Schema<Insight> = s.object<Insight>(
  {
    insightId: s.optional(s.string()),
    displayName: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeInsightSchema)),
    priority: s.optional(s.lazy(() => prioritySchema)),
    status: s.optional(s.lazy(() => statusInsightSchema)),
    creationTime: s.optional(s.dateTime()),
    updateTime: s.optional(s.dateTime()),
    isExperimental: s.optional(s.boolean()),
    _keysMap: {
      insightId: "InsightId",
      displayName: "DisplayName",
      type: "Type",
      priority: "Priority",
      status: "Status",
      creationTime: "CreationTime",
      updateTime: "UpdateTime",
      isExperimental: "IsExperimental",
    },
  },
  { additionalProperties: s.json() },
);

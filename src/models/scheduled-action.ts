import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledBySchema, type ScheduledBy } from "./scheduled-by.js";
import { severityScheduledActionSchema, type SeverityScheduledAction } from "./severity-scheduled-action.js";
import { statusScheduledActionSchema, type StatusScheduledAction } from "./status-scheduled-action.js";
import { typeScheduledActionSchema, type TypeScheduledAction } from "./type-scheduled-action.js";

export type ScheduledAction = {
  /** The unique identifier of the scheduled action. */
  id: string;
  /** The type of action that will be taken on the domain. */
  type: TypeScheduledAction;
  /** The severity of the action. */
  severity: SeverityScheduledAction;
  /** The time when the change is scheduled to happen. */
  scheduledTime: number;
  /** A description of the action to be taken. */
  description?: string;
  /**
   * Whether the action was scheduled manually (CUSTOMER, or by OpenSearch Service automatically
   * (SYSTEM).
   */
  scheduledBy?: ScheduledBy;
  /** The current status of the scheduled action. */
  status?: StatusScheduledAction;
  /** Whether the action is required or optional. */
  mandatory?: boolean;
  /** Whether or not the scheduled action is cancellable. */
  cancellable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledActionSchema: Schema<ScheduledAction> = s.object<ScheduledAction>(
  {
    id: s.string(),
    type: typeScheduledActionSchema,
    severity: severityScheduledActionSchema,
    scheduledTime: s.int(),
    description: s.optional(s.string()),
    scheduledBy: s.optional(s.lazy(() => scheduledBySchema)),
    status: s.optional(s.lazy(() => statusScheduledActionSchema)),
    mandatory: s.optional(s.boolean()),
    cancellable: s.optional(s.boolean()),
    _keysMap: {
      id: "Id",
      type: "Type",
      severity: "Severity",
      scheduledTime: "ScheduledTime",
      description: "Description",
      scheduledBy: "ScheduledBy",
      status: "Status",
      mandatory: "Mandatory",
      cancellable: "Cancellable",
    },
  },
  { additionalProperties: s.json() },
);

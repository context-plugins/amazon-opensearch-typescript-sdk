import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";
import {
  severityAmazonOpenSearchServiceEsApiSchema,
  type SeverityAmazonOpenSearchServiceEsApi,
} from "./severity-amazon-open-search-service-es-api.js";

export type ScheduledAutoTuneDetails = {
  /** The date and time when the Auto-Tune action is scheduled for the domain. */
  date?: Date;
  /** The type of Auto-Tune action. */
  actionType?: ActionType;
  /** A description of the Auto-Tune action. */
  action?: string;
  /** The severity of the Auto-Tune action. Valid values are LOW, MEDIUM, and HIGH. */
  severity?: SeverityAmazonOpenSearchServiceEsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledAutoTuneDetailsSchema: Schema<ScheduledAutoTuneDetails> =
  s.object<ScheduledAutoTuneDetails>(
    {
      date: s.optional(s.dateTime()),
      actionType: s.optional(s.lazy(() => actionTypeSchema)),
      action: s.optional(s.string()),
      severity: s.optional(s.lazy(() => severityAmazonOpenSearchServiceEsApiSchema)),
      _keysMap: {
        date: "Date",
        actionType: "ActionType",
        action: "Action",
        severity: "Severity",
      },
    },
    { additionalProperties: s.json() },
  );

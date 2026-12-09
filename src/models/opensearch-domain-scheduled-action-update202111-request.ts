import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionTypeAmazonOpenSearchServiceOperationsApiSchema,
  type ActionTypeAmazonOpenSearchServiceOperationsApi,
} from "./action-type-amazon-open-search-service-operations-api.js";
import {
  scheduleAtAmazonOpenSearchServiceOperationsApiSchema,
  type ScheduleAtAmazonOpenSearchServiceOperationsApi,
} from "./schedule-at-amazon-open-search-service-operations-api.js";

export type OpensearchDomainScheduledActionUpdate202111Request = {
  /**
   * The unique identifier of the action to reschedule. To retrieve this ID, send a
   * ListScheduledActions request.
   */
  actionId: string;
  /**
   * The type of action to reschedule. Can be one of SERVICE_SOFTWARE_UPDATE, JVM_HEAP_SIZE_TUNING,
   * or JVM_YOUNG_GEN_TUNING. To retrieve this value, send a ListScheduledActions request.
   */
  actionType: ActionTypeAmazonOpenSearchServiceOperationsApi;
  /**
   * When to schedule the action. NOW - Immediately schedules the update to happen in the current
   * hour if there's capacity available. TIMESTAMP - Lets you specify a custom date and time to
   * apply the update. If you specify this value, you must also provide a value for
   * DesiredStartTime. OFF_PEAK_WINDOW - Marks the action to be picked up during an upcoming
   * off-peak window. There's no guarantee that the change will be implemented during the next
   * immediate window. Depending on capacity, it might happen in subsequent days.
   */
  scheduleAt: ScheduleAtAmazonOpenSearchServiceOperationsApi;
  /**
   * The time to implement the change, in Coordinated Universal Time (UTC). Only specify this
   * parameter if you set ScheduleAt to TIMESTAMP.
   */
  desiredStartTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainScheduledActionUpdate202111RequestSchema: Schema<OpensearchDomainScheduledActionUpdate202111Request> =
  s.object<OpensearchDomainScheduledActionUpdate202111Request>(
    {
      actionId: s.string(),
      actionType: actionTypeAmazonOpenSearchServiceOperationsApiSchema,
      scheduleAt: scheduleAtAmazonOpenSearchServiceOperationsApiSchema,
      desiredStartTime: s.optional(s.int()),
      _keysMap: {
        actionId: "ActionID",
        actionType: "ActionType",
        scheduleAt: "ScheduleAt",
        desiredStartTime: "DesiredStartTime",
      },
    },
    { additionalProperties: s.json() },
  );

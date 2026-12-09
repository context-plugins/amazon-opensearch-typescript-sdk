import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleAtSchema, type ScheduleAt } from "./schedule-at.js";

export type OpensearchServiceSoftwareUpdateStart202111Request = {
  /** The name of the domain that you want to update to the latest service software. */
  domainName: string;
  /**
   * When to start the service software update. NOW - Immediately schedules the update to happen in
   * the current hour if there's capacity available. TIMESTAMP - Lets you specify a custom date and
   * time to apply the update. If you specify this value, you must also provide a value for
   * DesiredStartTime. OFF_PEAK_WINDOW - Marks the update to be picked up during an upcoming
   * off-peak window. There's no guarantee that the update will happen during the next immediate
   * window. Depending on capacity, it might happen in subsequent days. Default: NOW if you don't
   * specify a value for DesiredStartTime, and TIMESTAM
   */
  scheduleAt?: ScheduleAt;
  /**
   * The Epoch timestamp when you want the service software update to start. You only need to
   * specify this parameter if you set ScheduleAt to TIMESTAMP.
   */
  desiredStartTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchServiceSoftwareUpdateStart202111RequestSchema: Schema<OpensearchServiceSoftwareUpdateStart202111Request> =
  s.object<OpensearchServiceSoftwareUpdateStart202111Request>(
    {
      domainName: s.string(),
      scheduleAt: s.optional(s.lazy(() => scheduleAtSchema)),
      desiredStartTime: s.optional(s.int()),
      _keysMap: {
        domainName: "DomainName",
        scheduleAt: "ScheduleAt",
        desiredStartTime: "DesiredStartTime",
      },
    },
    { additionalProperties: s.json() },
  );

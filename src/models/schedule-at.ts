import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When to start the service software update. NOW - Immediately schedules the update to happen in
 * the current hour if there's capacity available. TIMESTAMP - Lets you specify a custom date and
 * time to apply the update. If you specify this value, you must also provide a value for
 * DesiredStartTime. OFF_PEAK_WINDOW - Marks the update to be picked up during an upcoming off-peak
 * window. There's no guarantee that the update will happen during the next immediate window.
 * Depending on capacity, it might happen in subsequent days. Default: NOW if you don't specify a
 * value for DesiredStartTime, and TIMESTAM
 */
export const ScheduleAt = {
  Now: "NOW",
  Timestamp: "TIMESTAMP",
  OffPeakWindow: "OFF_PEAK_WINDOW",
} as const;
export type ScheduleAt = (typeof ScheduleAt)[keyof typeof ScheduleAt] | (string & {});

export const scheduleAtSchema: EnumSchema<ScheduleAt> = s.enumOf<ScheduleAt>(ScheduleAt);

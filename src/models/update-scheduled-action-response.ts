import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledActionSchema, type ScheduledAction } from "./scheduled-action.js";

export type UpdateScheduledActionResponse = {
  scheduledAction?: ScheduledAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduledActionResponseSchema: Schema<UpdateScheduledActionResponse> =
  s.object<UpdateScheduledActionResponse>(
    {
      scheduledAction: s.optional(s.lazy(() => scheduledActionSchema)),
      _keysMap: {
        scheduledAction: "ScheduledAction",
      },
    },
    { additionalProperties: s.json() },
  );

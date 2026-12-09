import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type ClonedBlueGreenScheduledAction = {
  /** The action that the service takes. */
  action?: Action;
  /** The time at which the service takes the action. */
  scheduledTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clonedBlueGreenScheduledActionSchema: Schema<ClonedBlueGreenScheduledAction> =
  s.object<ClonedBlueGreenScheduledAction>(
    {
      action: s.optional(s.lazy(() => actionSchema)),
      scheduledTime: s.optional(s.dateTime()),
      _keysMap: {
        action: "Action",
        scheduledTime: "ScheduledTime",
      },
    },
    { additionalProperties: s.json() },
  );

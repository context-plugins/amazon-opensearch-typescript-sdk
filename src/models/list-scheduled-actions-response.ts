import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledActionSchema, type ScheduledAction } from "./scheduled-action.js";

export type ListScheduledActionsResponse = {
  /** A list of actions that are scheduled for the domain. */
  scheduledActions?: ScheduledAction[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScheduledActionsResponseSchema: Schema<ListScheduledActionsResponse> =
  s.object<ListScheduledActionsResponse>(
    {
      scheduledActions: s.optional(s.array(s.lazy(() => scheduledActionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        scheduledActions: "ScheduledActions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

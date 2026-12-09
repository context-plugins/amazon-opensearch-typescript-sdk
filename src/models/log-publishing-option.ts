import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogPublishingOption = {
  /** The Amazon Resource Name (ARN) of the CloudWatch Logs group to publish logs to. */
  cloudWatchLogsLogGroupArn?: string;
  /** Whether the log should be published. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logPublishingOptionSchema: Schema<LogPublishingOption> = s.object<LogPublishingOption>(
  {
    cloudWatchLogsLogGroupArn: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    _keysMap: {
      cloudWatchLogsLogGroupArn: "CloudWatchLogsLogGroupArn",
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);

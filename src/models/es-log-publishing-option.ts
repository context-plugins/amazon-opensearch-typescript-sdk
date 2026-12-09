import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsLogPublishingOption = {
  cloudWatchLogsLogGroupArn?: string;
  /** Specifies whether given log publishing option is enabled or not. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esLogPublishingOptionSchema: Schema<EsLogPublishingOption> = s.object<EsLogPublishingOption>(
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

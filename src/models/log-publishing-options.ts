import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLogDestinationSchema,
  type CloudWatchLogDestination,
} from "./cloud-watch-log-destination.js";

export type LogPublishingOptions = {
  /** Whether logs should be published. */
  isLoggingEnabled?: boolean;
  cloudWatchLogDestination?: CloudWatchLogDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logPublishingOptionsSchema: Schema<LogPublishingOptions> = s.object<LogPublishingOptions>(
  {
    isLoggingEnabled: s.optional(s.boolean()),
    cloudWatchLogDestination: s.optional(s.lazy(() => cloudWatchLogDestinationSchema)),
    _keysMap: {
      isLoggingEnabled: "IsLoggingEnabled",
      cloudWatchLogDestination: "CloudWatchLogDestination",
    },
  },
  { additionalProperties: s.json() },
);

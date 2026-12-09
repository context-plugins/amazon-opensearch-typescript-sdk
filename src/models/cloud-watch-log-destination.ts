import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLogDestination = {
  /**
   * The name of the CloudWatch Logs group to send pipeline logs to. You can specify an existing log
   * group or create a new one. For example, /aws/vendedlogs/OpenSearchService/pipelines.
   */
  logGroup: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogDestinationSchema: Schema<CloudWatchLogDestination> =
  s.object<CloudWatchLogDestination>(
    {
      logGroup: s.string(),
      _keysMap: {
        logGroup: "LogGroup",
      },
    },
    { additionalProperties: s.json() },
  );

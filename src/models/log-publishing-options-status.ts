import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logPublishingOptionSchema, type LogPublishingOption } from "./log-publishing-option.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type LogPublishingOptionsStatus = {
  /** The log publishing options configured for the domain. */
  options?: Record<string, LogPublishingOption>;
  status?: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logPublishingOptionsStatusSchema: Schema<LogPublishingOptionsStatus> =
  s.object<LogPublishingOptionsStatus>(
    {
      options: s.optional(
        s.record(
          s.string(),
          s.lazy(() => logPublishingOptionSchema),
        ),
      ),
      status: s.optional(s.lazy(() => optionStatusSchema)),
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

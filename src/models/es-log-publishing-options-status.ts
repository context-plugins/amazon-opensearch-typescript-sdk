import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esLogPublishingOptionSchema, type EsLogPublishingOption } from "./es-log-publishing-option.js";
import { esOptionStatusSchema, type EsOptionStatus } from "./es-option-status.js";

export type EsLogPublishingOptionsStatus = {
  /** The log publishing options configured for the Elasticsearch domain. */
  options?: Record<string, EsLogPublishingOption>;
  status?: EsOptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esLogPublishingOptionsStatusSchema: Schema<EsLogPublishingOptionsStatus> =
  s.object<EsLogPublishingOptionsStatus>(
    {
      options: s.optional(
        s.record(
          s.string(),
          s.lazy(() => esLogPublishingOptionSchema),
        ),
      ),
      status: s.optional(s.lazy(() => esOptionStatusSchema)),
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

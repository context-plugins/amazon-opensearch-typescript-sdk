import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cutoverRequestOptionsSchema, type CutoverRequestOptions } from "./cutover-request-options.js";
import { retentionOptionsSchema, type RetentionOptions } from "./retention-options.js";
import {
  trafficSplitRequestOptionsSchema,
  type TrafficSplitRequestOptions,
} from "./traffic-split-request-options.js";

export type EsDomainClone201511Request = {
  trafficSplitOptions?: TrafficSplitRequestOptions;
  cutoverOptions?: CutoverRequestOptions;
  /** Exactly one member is set. */
  retentionOptions?: RetentionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainClone201511RequestSchema: Schema<EsDomainClone201511Request> =
  s.object<EsDomainClone201511Request>(
    {
      trafficSplitOptions: s.optional(s.lazy(() => trafficSplitRequestOptionsSchema)),
      cutoverOptions: s.optional(s.lazy(() => cutoverRequestOptionsSchema)),
      retentionOptions: s.optional(s.lazy(() => retentionOptionsSchema)),
      _keysMap: {
        trafficSplitOptions: "TrafficSplitOptions",
        cutoverOptions: "CutoverOptions",
        retentionOptions: "RetentionOptions",
      },
    },
    { additionalProperties: s.json() },
  );

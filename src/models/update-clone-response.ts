import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cutoverOptionsSchema, type CutoverOptions } from "./cutover-options.js";
import { retentionOptionsSchema, type RetentionOptions } from "./retention-options.js";
import { trafficSplitOptionsSchema, type TrafficSplitOptions } from "./traffic-split-options.js";

export type UpdateCloneResponse = {
  /** The name of the domain. */
  domainName: string;
  /**
   * The unique identifier of the configuration change. Use it with DescribeDomainChangeProgress to
   * track the change.
   */
  changeId: string;
  cutoverOptions?: CutoverOptions;
  trafficSplitOptions?: TrafficSplitOptions;
  /** Exactly one member is set. */
  retentionOptions?: RetentionOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCloneResponseSchema: Schema<UpdateCloneResponse> = s.object<UpdateCloneResponse>(
  {
    domainName: s.string(),
    changeId: s.string(),
    cutoverOptions: s.optional(s.lazy(() => cutoverOptionsSchema)),
    trafficSplitOptions: s.optional(s.lazy(() => trafficSplitOptionsSchema)),
    retentionOptions: s.optional(s.lazy(() => retentionOptionsSchema)),
    _keysMap: {
      domainName: "DomainName",
      changeId: "ChangeId",
      cutoverOptions: "CutoverOptions",
      trafficSplitOptions: "TrafficSplitOptions",
      retentionOptions: "RetentionOptions",
    },
  },
  { additionalProperties: s.json() },
);

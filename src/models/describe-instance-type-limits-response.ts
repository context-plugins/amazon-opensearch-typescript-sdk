import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitsSchema, type Limits } from "./limits.js";

export type DescribeInstanceTypeLimitsResponse = {
  /**
   * Map that contains all applicable instance type limits.data refers to data nodes.master refers
   * to dedicated master nodes.
   */
  limitsByRole?: Record<string, Limits>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceTypeLimitsResponseSchema: Schema<DescribeInstanceTypeLimitsResponse> =
  s.object<DescribeInstanceTypeLimitsResponse>(
    {
      limitsByRole: s.optional(
        s.record(
          s.string(),
          s.lazy(() => limitsSchema),
        ),
      ),
      _keysMap: {
        limitsByRole: "LimitsByRole",
      },
    },
    { additionalProperties: s.json() },
  );

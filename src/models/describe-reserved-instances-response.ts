import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservedInstanceSchema, type ReservedInstance } from "./reserved-instance.js";

export type DescribeReservedInstancesResponse = {
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** List of Reserved Instances in the current Region. */
  reservedInstances?: ReservedInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedInstancesResponseSchema: Schema<DescribeReservedInstancesResponse> =
  s.object<DescribeReservedInstancesResponse>(
    {
      nextToken: s.optional(s.string()),
      reservedInstances: s.optional(s.array(s.lazy(() => reservedInstanceSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservedInstances: "ReservedInstances",
      },
    },
    { additionalProperties: s.json() },
  );

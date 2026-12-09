import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstanceOfferingSchema,
  type ReservedInstanceOffering,
} from "./reserved-instance-offering.js";

export type DescribeReservedInstanceOfferingsResponse = {
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** List of Reserved Instance offerings. */
  reservedInstanceOfferings?: ReservedInstanceOffering[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedInstanceOfferingsResponseSchema: Schema<DescribeReservedInstanceOfferingsResponse> =
  s.object<DescribeReservedInstanceOfferingsResponse>(
    {
      nextToken: s.optional(s.string()),
      reservedInstanceOfferings: s.optional(s.array(s.lazy(() => reservedInstanceOfferingSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservedInstanceOfferings: "ReservedInstanceOfferings",
      },
    },
    { additionalProperties: s.json() },
  );

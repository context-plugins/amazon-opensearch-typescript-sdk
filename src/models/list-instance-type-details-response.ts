import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTypeDetailsSchema, type InstanceTypeDetails } from "./instance-type-details.js";

export type ListInstanceTypeDetailsResponse = {
  /**
   * Lists all supported instance types and features for the given OpenSearch or Elasticsearch
   * version.
   */
  instanceTypeDetails?: InstanceTypeDetails[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceTypeDetailsResponseSchema: Schema<ListInstanceTypeDetailsResponse> =
  s.object<ListInstanceTypeDetailsResponse>(
    {
      instanceTypeDetails: s.optional(s.array(s.lazy(() => instanceTypeDetailsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceTypeDetails: "InstanceTypeDetails",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

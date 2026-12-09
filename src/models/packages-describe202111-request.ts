import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { describePackagesFilterSchema, type DescribePackagesFilter } from "./describe-packages-filter.js";

export type PackagesDescribe202111Request = {
  /** Only returns packages that match the DescribePackagesFilterList values. */
  filters?: DescribePackagesFilter[];
  /**
   * An optional parameter that specifies the maximum number of results to return. You can use
   * nextToken to get the next page of results.
   */
  maxResults?: number;
  /**
   * If your initial DescribePackageFilters operation returns a nextToken, you can include the
   * returned nextToken in subsequent DescribePackageFilters operations, which returns results in
   * the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesDescribe202111RequestSchema: Schema<PackagesDescribe202111Request> =
  s.object<PackagesDescribe202111Request>(
    {
      filters: s.optional(s.array(s.lazy(() => describePackagesFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

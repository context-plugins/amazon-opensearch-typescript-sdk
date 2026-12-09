import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  esDescribePackagesFilterSchema,
  type EsDescribePackagesFilter,
} from "./es-describe-packages-filter.js";

export type PackagesDescribe201511Request = {
  /** Only returns packages that match the DescribePackagesFilterList values. */
  filters?: EsDescribePackagesFilter[];
  /** Limits results to a maximum number of packages. */
  maxResults?: number;
  /**
   * Used for pagination. Only necessary if a previous API call includes a non-null NextToken value.
   * If provided, returns results for the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesDescribe201511RequestSchema: Schema<PackagesDescribe201511Request> =
  s.object<PackagesDescribe201511Request>(
    {
      filters: s.optional(s.array(s.lazy(() => esDescribePackagesFilterSchema))),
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

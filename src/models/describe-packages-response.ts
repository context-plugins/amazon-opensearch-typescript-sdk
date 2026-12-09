import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageDetailsSchema, type PackageDetails } from "./package-details.js";

export type DescribePackagesResponse = {
  /** Basic information about a package. */
  packageDetailsList?: PackageDetails[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePackagesResponseSchema: Schema<DescribePackagesResponse> =
  s.object<DescribePackagesResponse>(
    {
      packageDetailsList: s.optional(s.array(s.lazy(() => packageDetailsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        packageDetailsList: "PackageDetailsList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

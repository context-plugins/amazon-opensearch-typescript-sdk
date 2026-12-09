import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esPackageDetailsSchema, type EsPackageDetails } from "./es-package-details.js";

export type EsDescribePackagesResponse = {
  /** List of PackageDetails objects. */
  packageDetailsList?: EsPackageDetails[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDescribePackagesResponseSchema: Schema<EsDescribePackagesResponse> =
  s.object<EsDescribePackagesResponse>(
    {
      packageDetailsList: s.optional(s.array(s.lazy(() => esPackageDetailsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        packageDetailsList: "PackageDetailsList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

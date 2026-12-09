import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageDetailsSchema, type PackageDetails } from "./package-details.js";

export type DeletePackageResponse = {
  packageDetails?: PackageDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePackageResponseSchema: Schema<DeletePackageResponse> = s.object<DeletePackageResponse>(
  {
    packageDetails: s.optional(s.lazy(() => packageDetailsSchema)),
    _keysMap: {
      packageDetails: "PackageDetails",
    },
  },
  { additionalProperties: s.json() },
);

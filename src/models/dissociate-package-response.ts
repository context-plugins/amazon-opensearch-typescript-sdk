import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainPackageDetailsSchema, type DomainPackageDetails } from "./domain-package-details.js";

export type DissociatePackageResponse = {
  domainPackageDetails?: DomainPackageDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dissociatePackageResponseSchema: Schema<DissociatePackageResponse> =
  s.object<DissociatePackageResponse>(
    {
      domainPackageDetails: s.optional(s.lazy(() => domainPackageDetailsSchema)),
      _keysMap: {
        domainPackageDetails: "DomainPackageDetails",
      },
    },
    { additionalProperties: s.json() },
  );

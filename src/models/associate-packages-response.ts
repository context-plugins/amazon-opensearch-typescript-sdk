import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainPackageDetailsSchema, type DomainPackageDetails } from "./domain-package-details.js";

export type AssociatePackagesResponse = {
  /** List of information about packages that are associated with a domain. */
  domainPackageDetailsList?: DomainPackageDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatePackagesResponseSchema: Schema<AssociatePackagesResponse> =
  s.object<AssociatePackagesResponse>(
    {
      domainPackageDetailsList: s.optional(s.array(s.lazy(() => domainPackageDetailsSchema))),
      _keysMap: {
        domainPackageDetailsList: "DomainPackageDetailsList",
      },
    },
    { additionalProperties: s.json() },
  );

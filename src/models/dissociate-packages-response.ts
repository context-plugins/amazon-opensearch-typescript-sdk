import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainPackageDetailsSchema, type DomainPackageDetails } from "./domain-package-details.js";

export type DissociatePackagesResponse = {
  /** A list of package details for the packages that were dissociated from the domain. */
  domainPackageDetailsList?: DomainPackageDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dissociatePackagesResponseSchema: Schema<DissociatePackagesResponse> =
  s.object<DissociatePackagesResponse>(
    {
      domainPackageDetailsList: s.optional(s.array(s.lazy(() => domainPackageDetailsSchema))),
      _keysMap: {
        domainPackageDetailsList: "DomainPackageDetailsList",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esDomainPackageDetailsSchema, type EsDomainPackageDetails } from "./es-domain-package-details.js";

export type EsListPackagesForDomainResponse = {
  /** List of DomainPackageDetails objects. */
  domainPackageDetailsList?: EsDomainPackageDetails[];
  /**
   * Pagination token that needs to be supplied to the next call to get the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esListPackagesForDomainResponseSchema: Schema<EsListPackagesForDomainResponse> =
  s.object<EsListPackagesForDomainResponse>(
    {
      domainPackageDetailsList: s.optional(s.array(s.lazy(() => esDomainPackageDetailsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        domainPackageDetailsList: "DomainPackageDetailsList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

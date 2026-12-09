import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esDomainPackageDetailsSchema, type EsDomainPackageDetails } from "./es-domain-package-details.js";

export type EsListDomainsForPackageResponse = {
  /** List of DomainPackageDetails objects. */
  domainPackageDetailsList?: EsDomainPackageDetails[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esListDomainsForPackageResponseSchema: Schema<EsListDomainsForPackageResponse> =
  s.object<EsListDomainsForPackageResponse>(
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

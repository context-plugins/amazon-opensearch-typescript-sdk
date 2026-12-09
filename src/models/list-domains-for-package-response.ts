import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainPackageDetailsSchema, type DomainPackageDetails } from "./domain-package-details.js";

export type ListDomainsForPackageResponse = {
  /** Information about all domains associated with a package. */
  domainPackageDetailsList?: DomainPackageDetails[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainsForPackageResponseSchema: Schema<ListDomainsForPackageResponse> =
  s.object<ListDomainsForPackageResponse>(
    {
      domainPackageDetailsList: s.optional(s.array(s.lazy(() => domainPackageDetailsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        domainPackageDetailsList: "DomainPackageDetailsList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

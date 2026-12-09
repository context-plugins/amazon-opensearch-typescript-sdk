import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainMaintenanceDetailsSchema,
  type DomainMaintenanceDetails,
} from "./domain-maintenance-details.js";

export type ListDomainMaintenancesResponse = {
  /** A list of the submitted maintenance actions. */
  domainMaintenances?: DomainMaintenanceDetails[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainMaintenancesResponseSchema: Schema<ListDomainMaintenancesResponse> =
  s.object<ListDomainMaintenancesResponse>(
    {
      domainMaintenances: s.optional(s.array(s.lazy(() => domainMaintenanceDetailsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        domainMaintenances: "DomainMaintenances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

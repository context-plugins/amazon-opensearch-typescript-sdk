import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esFilterSchema, type EsFilter } from "./es-filter.js";

export type EsCcsOutboundConnectionSearch201511Request = {
  /**
   * A list of filters used to match properties for outbound cross-cluster search connection.
   * Available Filter names for this operation are: cross-cluster-search-connection-id
   * destination-domain-info.domain-name destination-domain-info.owner-id
   * destination-domain-info.region source-domain-info.domain-name
   */
  filters?: EsFilter[];
  /** Set this value to limit the number of results returned. If not specified, defaults to 100. */
  maxResults?: number;
  /**
   * NextToken is sent in case the earlier API call results contain the NextToken. It is used for
   * pagination.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esCcsOutboundConnectionSearch201511RequestSchema: Schema<EsCcsOutboundConnectionSearch201511Request> =
  s.object<EsCcsOutboundConnectionSearch201511Request>(
    {
      filters: s.optional(s.array(s.lazy(() => esFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outboundCrossClusterSearchConnectionSchema,
  type OutboundCrossClusterSearchConnection,
} from "./outbound-cross-cluster-search-connection.js";

export type DescribeOutboundCrossClusterSearchConnectionsResponse = {
  /**
   * Consists of list of OutboundCrossClusterSearchConnection matching the specified filter
   * criteria.
   */
  crossClusterSearchConnections?: OutboundCrossClusterSearchConnection[];
  /**
   * If more results are available and NextToken is present, make the next request to the same API
   * with the received NextToken to paginate the remaining results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOutboundCrossClusterSearchConnectionsResponseSchema: Schema<DescribeOutboundCrossClusterSearchConnectionsResponse> =
  s.object<DescribeOutboundCrossClusterSearchConnectionsResponse>(
    {
      crossClusterSearchConnections: s.optional(
        s.array(s.lazy(() => outboundCrossClusterSearchConnectionSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        crossClusterSearchConnections: "CrossClusterSearchConnections",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inboundCrossClusterSearchConnectionSchema,
  type InboundCrossClusterSearchConnection,
} from "./inbound-cross-cluster-search-connection.js";

export type DescribeInboundCrossClusterSearchConnectionsResponse = {
  /**
   * Consists of list of InboundCrossClusterSearchConnection matching the specified filter criteria.
   */
  crossClusterSearchConnections?: InboundCrossClusterSearchConnection[];
  /**
   * If more results are available and NextToken is present, make the next request to the same API
   * with the received NextToken to paginate the remaining results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInboundCrossClusterSearchConnectionsResponseSchema: Schema<DescribeInboundCrossClusterSearchConnectionsResponse> =
  s.object<DescribeInboundCrossClusterSearchConnectionsResponse>(
    {
      crossClusterSearchConnections: s.optional(
        s.array(s.lazy(() => inboundCrossClusterSearchConnectionSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        crossClusterSearchConnections: "CrossClusterSearchConnections",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outboundConnectionSchema, type OutboundConnection } from "./outbound-connection.js";

export type DescribeOutboundConnectionsResponse = {
  /** List of outbound connections that match the filter criteria. */
  connections?: OutboundConnection[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOutboundConnectionsResponseSchema: Schema<DescribeOutboundConnectionsResponse> =
  s.object<DescribeOutboundConnectionsResponse>(
    {
      connections: s.optional(s.array(s.lazy(() => outboundConnectionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        connections: "Connections",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

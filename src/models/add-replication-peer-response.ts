import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonOpenSearchServiceReplicationApiSchema,
  type StatusAmazonOpenSearchServiceReplicationApi,
} from "./status-amazon-open-search-service-replication-api.js";

export type AddReplicationPeerResponse = {
  /** The Amazon Resource Name (ARN) of the domain that is now replicating to the peer. */
  domainArn?: string;
  /**
   * The state of the replication relationship. This is PENDING_SETUP immediately after the request
   * is accepted.
   */
  status?: StatusAmazonOpenSearchServiceReplicationApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addReplicationPeerResponseSchema: Schema<AddReplicationPeerResponse> =
  s.object<AddReplicationPeerResponse>(
    {
      domainArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonOpenSearchServiceReplicationApiSchema)),
      _keysMap: {
        domainArn: "DomainArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

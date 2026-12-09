import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRemoveReplicationPeerResponseSchema,
  type StatusRemoveReplicationPeerResponse,
} from "./status-remove-replication-peer-response.js";

export type RemoveReplicationPeerResponse = {
  /** The Amazon Resource Name (ARN) of the domain that is no longer replicating. */
  domainArn?: string;
  /**
   * The state of the replication relationship. This is PENDING_REMOVAL while replication is being
   * stopped.
   */
  status?: StatusRemoveReplicationPeerResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeReplicationPeerResponseSchema: Schema<RemoveReplicationPeerResponse> =
  s.object<RemoveReplicationPeerResponse>(
    {
      domainArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusRemoveReplicationPeerResponseSchema)),
      _keysMap: {
        domainArn: "DomainArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

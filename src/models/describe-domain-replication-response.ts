import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationPeerSchema, type ReplicationPeer } from "./replication-peer.js";
import { roleSchema, type Role } from "./role.js";

export type DescribeDomainReplicationResponse = {
  /** The Amazon Resource Name (ARN) of the domain described. */
  domainArn?: string;
  /**
   * The domain's role in the arrangement, either PRIMARY or SECONDARY. Absent when the domain is
   * not replicating.
   */
  role?: Role;
  /**
   * The domains that this domain replicates with. Each entry carries the state of that one
   * relationship. Empty when the domain is not replicating.
   */
  peers?: ReplicationPeer[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainReplicationResponseSchema: Schema<DescribeDomainReplicationResponse> =
  s.object<DescribeDomainReplicationResponse>(
    {
      domainArn: s.optional(s.string()),
      role: s.optional(s.lazy(() => roleSchema)),
      peers: s.optional(s.array(s.lazy(() => replicationPeerSchema))),
      _keysMap: {
        domainArn: "DomainArn",
        role: "Role",
        peers: "Peers",
      },
    },
    { additionalProperties: s.json() },
  );

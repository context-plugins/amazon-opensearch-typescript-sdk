import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainReplicationRemovePeer202111Request = {
  /**
   * The Amazon Resource Name (ARN) of the peer to stop replicating with. Both domains are named so
   * that the request identifies exactly one replication relationship.
   */
  peerDomainArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainReplicationRemovePeer202111RequestSchema: Schema<OpensearchDomainReplicationRemovePeer202111Request> =
  s.object<OpensearchDomainReplicationRemovePeer202111Request>(
    {
      peerDomainArn: s.string(),
      _keysMap: {
        peerDomainArn: "PeerDomainArn",
      },
    },
    { additionalProperties: s.json() },
  );

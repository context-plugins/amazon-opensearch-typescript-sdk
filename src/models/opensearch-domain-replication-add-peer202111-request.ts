import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainReplicationAddPeer202111Request = {
  /**
   * The Amazon Resource Name (ARN) of the domain to replicate to. The peer must be in a different
   * Region from the domain you are calling, and in the same AWS account.
   */
  peerDomainArn: string;
  /**
   * When true, validates the request and reports whether replication could be established, without
   * changing either domain.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainReplicationAddPeer202111RequestSchema: Schema<OpensearchDomainReplicationAddPeer202111Request> =
  s.object<OpensearchDomainReplicationAddPeer202111Request>(
    {
      peerDomainArn: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        peerDomainArn: "PeerDomainArn",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );

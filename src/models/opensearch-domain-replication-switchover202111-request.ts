import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainReplicationSwitchover202111Request = {
  /**
   * The Amazon Resource Name (ARN) of the relationship's current primary. The request is rejected
   * if this domain is no longer the peer of the domain you are calling.
   */
  peerDomainArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainReplicationSwitchover202111RequestSchema: Schema<OpensearchDomainReplicationSwitchover202111Request> =
  s.object<OpensearchDomainReplicationSwitchover202111Request>(
    {
      peerDomainArn: s.string(),
      _keysMap: {
        peerDomainArn: "PeerDomainArn",
      },
    },
    { additionalProperties: s.json() },
  );

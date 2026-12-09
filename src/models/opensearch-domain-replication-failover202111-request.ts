import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainReplicationFailover202111Request = {
  /**
   * The Amazon Resource Name (ARN) of the relationship's current primary. The request is rejected
   * if this domain is no longer the peer of the domain you are calling.
   */
  peerDomainArn: string;
  /**
   * Acknowledges that writes which had not yet replicated are lost. You must set this to true; the
   * request is rejected otherwise.
   */
  allowDataLoss: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainReplicationFailover202111RequestSchema: Schema<OpensearchDomainReplicationFailover202111Request> =
  s.object<OpensearchDomainReplicationFailover202111Request>(
    {
      peerDomainArn: s.string(),
      allowDataLoss: s.boolean(),
      _keysMap: {
        peerDomainArn: "PeerDomainArn",
        allowDataLoss: "AllowDataLoss",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusSwitchoverReplicationResponseSchema,
  type StatusSwitchoverReplicationResponse,
} from "./status-switchover-replication-response.js";

export type SwitchoverReplicationResponse = {
  /** The Amazon Resource Name (ARN) of the domain being promoted. */
  domainArn?: string;
  /**
   * The state of the replication relationship. This is SWITCHING_OVER while the promotion is in
   * progress.
   */
  status?: StatusSwitchoverReplicationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const switchoverReplicationResponseSchema: Schema<SwitchoverReplicationResponse> =
  s.object<SwitchoverReplicationResponse>(
    {
      domainArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusSwitchoverReplicationResponseSchema)),
      _keysMap: {
        domainArn: "DomainArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

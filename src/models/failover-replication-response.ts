import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusFailoverReplicationResponseSchema,
  type StatusFailoverReplicationResponse,
} from "./status-failover-replication-response.js";

export type FailoverReplicationResponse = {
  /** The Amazon Resource Name (ARN) of the domain being promoted. */
  domainArn?: string;
  /**
   * The state of the replication relationship. This is FAILING_OVER while the promotion is in
   * progress.
   */
  status?: StatusFailoverReplicationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverReplicationResponseSchema: Schema<FailoverReplicationResponse> =
  s.object<FailoverReplicationResponse>(
    {
      domainArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusFailoverReplicationResponseSchema)),
      _keysMap: {
        domainArn: "DomainArn",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addReplicationPeerResponseSchema,
  type AddReplicationPeerResponse,
} from "../models/add-replication-peer-response.js";
import {
  describeDomainReplicationResponseSchema,
  type DescribeDomainReplicationResponse,
} from "../models/describe-domain-replication-response.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  failoverReplicationResponseSchema,
  type FailoverReplicationResponse,
} from "../models/failover-replication-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  opensearchDomainReplicationAddPeer202111RequestSchema,
  type OpensearchDomainReplicationAddPeer202111Request,
} from "../models/opensearch-domain-replication-add-peer202111-request.js";
import {
  opensearchDomainReplicationFailover202111RequestSchema,
  type OpensearchDomainReplicationFailover202111Request,
} from "../models/opensearch-domain-replication-failover202111-request.js";
import {
  opensearchDomainReplicationRemovePeer202111RequestSchema,
  type OpensearchDomainReplicationRemovePeer202111Request,
} from "../models/opensearch-domain-replication-remove-peer202111-request.js";
import {
  opensearchDomainReplicationSwitchover202111RequestSchema,
  type OpensearchDomainReplicationSwitchover202111Request,
} from "../models/opensearch-domain-replication-switchover202111-request.js";
import {
  removeReplicationPeerResponseSchema,
  type RemoveReplicationPeerResponse,
} from "../models/remove-replication-peer-response.js";
import {
  switchoverReplicationResponseSchema,
  type SwitchoverReplicationResponse,
} from "../models/switchover-replication-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Replication {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Replication Peer
   *
   * @remarks
   * Starts replicating a domain to a peer domain in another AWS Region. A domain can have one peer.
   * The domain you call becomes the primary and the peer becomes the secondary, which receives a
   * copy of the primary's indexes and serves read requests. Replication is established
   * asynchronously. Use the DescribeDomainReplication operation to check whether the relationship
   * has reached the ACTIVE state.
   *
   * @returns Success
   *
   * @throws {@link Replication.AddReplicationPeerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addReplicationPeer(
    request: Replication.AddReplicationPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<AddReplicationPeerResponse, Replication.AddReplicationPeerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/replication/addPeer",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainReplicationAddPeer202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addReplicationPeerResponseSchema },
        errorFactory: Replication.AddReplicationPeerError,
      },
      options,
    );
  }

  /**
   * Describe Domain Replication
   *
   * @remarks
   * Describes the replication arrangement that a domain participates in, including the domain's
   * role and the state of its relationship with each peer. A domain that is not replicating is
   * returned with an empty Peers list and no Role. Returns ResourceNotFoundException if the domain
   * does not exist.
   *
   * @returns Success
   *
   * @throws {@link Replication.DescribeDomainReplicationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainReplication(
    request: Replication.DescribeDomainReplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainReplicationResponse, Replication.DescribeDomainReplicationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/replication",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainReplicationResponseSchema },
        errorFactory: Replication.DescribeDomainReplicationError,
      },
      options,
    );
  }

  /**
   * Failover Replication
   *
   * @remarks
   * Promotes a secondary domain to primary without coordinating with the current primary. Use this
   * operation when the primary is unreachable and you cannot wait for it to recover. Writes that
   * had not yet replicated when the primary became unreachable are lost. You must set AllowDataLoss
   * to acknowledge this. To promote a domain without losing writes, use the SwitchoverReplication
   * operation instead. Call this operation in the Region of the domain you want to promote.
   *
   * @returns Success
   *
   * @throws {@link Replication.FailoverReplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  failoverReplication(
    request: Replication.FailoverReplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<FailoverReplicationResponse, Replication.FailoverReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/replication/failover",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainReplicationFailover202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: failoverReplicationResponseSchema },
        errorFactory: Replication.FailoverReplicationError,
      },
      options,
    );
  }

  /**
   * Remove Replication Peer
   *
   * @remarks
   * Stops replicating a domain to its peer. Replication ends for both domains, and each domain
   * keeps the data it holds at that point. Neither domain is deleted.
   *
   * @returns Success
   *
   * @throws {@link Replication.RemoveReplicationPeerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeReplicationPeer(
    request: Replication.RemoveReplicationPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<RemoveReplicationPeerResponse, Replication.RemoveReplicationPeerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/replication/removePeer",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainReplicationRemovePeer202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: removeReplicationPeerResponseSchema },
        errorFactory: Replication.RemoveReplicationPeerError,
      },
      options,
    );
  }

  /**
   * Switchover Replication
   *
   * @remarks
   * Promotes a secondary domain to primary, coordinating with the current primary so that no writes
   * are lost. Use this operation for planned role changes, such as testing your recovery procedure
   * or moving write traffic to another Region. Call this operation in the Region of the domain you
   * want to promote. If the current primary is unreachable, use the FailoverReplication operation
   * instead.
   *
   * @returns Success
   *
   * @throws {@link Replication.SwitchoverReplicationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  switchoverReplication(
    request: Replication.SwitchoverReplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<SwitchoverReplicationResponse, Replication.SwitchoverReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/replication/switchover",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainReplicationSwitchover202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: switchoverReplicationResponseSchema },
        errorFactory: Replication.SwitchoverReplicationError,
      },
      options,
    );
  }
}

export namespace Replication {
  export type AddReplicationPeerRequest = {
    domainName: string;
    body?: OpensearchDomainReplicationAddPeer202111Request;
  };

  export class AddReplicationPeerError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddReplicationPeerError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeDomainReplicationRequest = {
    domainName: string;
  };

  export class DescribeDomainReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainReplicationError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type FailoverReplicationRequest = {
    domainName: string;
    body?: OpensearchDomainReplicationFailover202111Request;
  };

  export class FailoverReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<FailoverReplicationError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RemoveReplicationPeerRequest = {
    domainName: string;
    body?: OpensearchDomainReplicationRemovePeer202111Request;
  };

  export class RemoveReplicationPeerError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveReplicationPeerError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type SwitchoverReplicationRequest = {
    domainName: string;
    body?: OpensearchDomainReplicationSwitchover202111Request;
  };

  export class SwitchoverReplicationError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SwitchoverReplicationError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}

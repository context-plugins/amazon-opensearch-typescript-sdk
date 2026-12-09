import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonOpenSearchServiceIngestionStreamApiSchema,
  type XAmzTargetAmazonOpenSearchServiceIngestionStreamApi,
} from "../models/xamz-target-amazon-open-search-service-ingestion-stream-api.js";
import {
  xAmzTargetDeleteIngestionStreamSchema,
  type XAmzTargetDeleteIngestionStream,
} from "../models/xamz-target-delete-ingestion-stream.js";
import {
  xAmzTargetGetIngestionStreamSchema,
  type XAmzTargetGetIngestionStream,
} from "../models/xamz-target-get-ingestion-stream.js";
import {
  xAmzTargetListIngestionStreamsSchema,
  type XAmzTargetListIngestionStreams,
} from "../models/xamz-target-list-ingestion-streams.js";
import type { Servers } from "../servers.js";

export class IngestionStream {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ingestion Stream
   *
   * @remarks
   * Creates an ingestion stream that continuously ingests data from an Amazon S3 bucket into an
   * index in an OpenSearch Serverless collection. An ingestion stream processes Amazon S3 event
   * notifications delivered to an Amazon SQS queue and ingests new objects as they arrive. The
   * stream continues to ingest data until you delete it. To perform a one-time bulk ingestion
   * instead, use CreateIngestionJob.
   *
   * @returns Success
   *
   * @throws {@link IngestionStream.CreateIngestionStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIngestionStream(
    request: IngestionStream.CreateIngestionStreamRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionStream.CreateIngestionStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateIngestionStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceIngestionStreamApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionStream.CreateIngestionStreamError,
      },
      options,
    );
  }

  /**
   * Delete Ingestion Stream
   *
   * @remarks
   * Deletes an ingestion stream. Documents that were already indexed by the stream remain in the
   * index.
   *
   * @returns Success
   *
   * @throws {@link IngestionStream.DeleteIngestionStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIngestionStream(
    request: IngestionStream.DeleteIngestionStreamRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionStream.DeleteIngestionStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteIngestionStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteIngestionStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionStream.DeleteIngestionStreamError,
      },
      options,
    );
  }

  /**
   * Get Ingestion Stream
   *
   * @remarks
   * Returns information about an ingestion stream, including its configuration, status, and
   * processing state.
   *
   * @returns Success
   *
   * @throws {@link IngestionStream.GetIngestionStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIngestionStream(
    request: IngestionStream.GetIngestionStreamRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionStream.GetIngestionStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetIngestionStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetIngestionStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionStream.GetIngestionStreamError,
      },
      options,
    );
  }

  /**
   * List Ingestion Streams
   *
   * @remarks
   * Returns a list of ingestion streams in a collection.
   *
   * @returns Success
   *
   * @throws {@link IngestionStream.ListIngestionStreamsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIngestionStreams(
    request: IngestionStream.ListIngestionStreamsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionStream.ListIngestionStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListIngestionStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIngestionStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionStream.ListIngestionStreamsError,
      },
      options,
    );
  }
}

export namespace IngestionStream {
  export type CreateIngestionStreamRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIngestionStreamApi;
  };

  export class CreateIngestionStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIngestionStreamError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteIngestionStreamRequestParams = {
    xAmzTarget: XAmzTargetDeleteIngestionStream;
  };

  export class DeleteIngestionStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIngestionStreamError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetIngestionStreamRequestParams = {
    xAmzTarget: XAmzTargetGetIngestionStream;
  };

  export class GetIngestionStreamError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIngestionStreamError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListIngestionStreamsRequestParams = {
    xAmzTarget: XAmzTargetListIngestionStreams;
  };

  export class ListIngestionStreamsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIngestionStreamsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

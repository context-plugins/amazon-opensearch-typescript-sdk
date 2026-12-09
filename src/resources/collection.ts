import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonOpenSearchServiceCollectionApiSchema,
  type XAmzTargetAmazonOpenSearchServiceCollectionApi,
} from "../models/xamz-target-amazon-open-search-service-collection-api.js";
import {
  xAmzTargetCreateCollectionSchema,
  type XAmzTargetCreateCollection,
} from "../models/xamz-target-create-collection.js";
import {
  xAmzTargetDeleteCollectionSchema,
  type XAmzTargetDeleteCollection,
} from "../models/xamz-target-delete-collection.js";
import {
  xAmzTargetListCollectionsSchema,
  type XAmzTargetListCollections,
} from "../models/xamz-target-list-collections.js";
import {
  xAmzTargetUpdateCollectionSchema,
  type XAmzTargetUpdateCollection,
} from "../models/xamz-target-update-collection.js";
import type { Servers } from "../servers.js";

export class Collection {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Collection
   *
   * @remarks
   * Returns attributes for one or more collections, including the collection endpoint, the
   * OpenSearch Dashboards endpoint, and FIPS-compliant endpoints. For more information, see
   * Creating and managing Amazon OpenSearch Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link Collection.BatchGetCollectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetCollection(
    request: Collection.BatchGetCollectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Collection.BatchGetCollectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetCollection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceCollectionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Collection.BatchGetCollectionError,
      },
      options,
    );
  }

  /**
   * Create Collection
   *
   * @remarks
   * Creates a new OpenSearch Serverless collection. For more information, see Creating and managing
   * Amazon OpenSearch Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link Collection.CreateCollectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCollection(
    request: Collection.CreateCollectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Collection.CreateCollectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCollection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCollectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Collection.CreateCollectionError,
      },
      options,
    );
  }

  /**
   * Delete Collection
   *
   * @remarks
   * Deletes an OpenSearch Serverless collection. For more information, see Creating and managing
   * Amazon OpenSearch Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link Collection.DeleteCollectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCollection(
    request: Collection.DeleteCollectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Collection.DeleteCollectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCollection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCollectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Collection.DeleteCollectionError,
      },
      options,
    );
  }

  /**
   * List Collections
   *
   * @remarks
   * Lists all OpenSearch Serverless collections. For more information, see Creating and managing
   * Amazon OpenSearch Serverless collections. Make sure to include an empty request body {} if you
   * don't include any collection filters in the request.
   *
   * @returns Success
   *
   * @throws {@link Collection.ListCollectionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollections(
    request: Collection.ListCollectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Collection.ListCollectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCollections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListCollectionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Collection.ListCollectionsError,
      },
      options,
    );
  }

  /**
   * Update Collection
   *
   * @remarks
   * Updates an OpenSearch Serverless collection.
   *
   * @returns Success
   *
   * @throws {@link Collection.UpdateCollectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCollection(
    request: Collection.UpdateCollectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Collection.UpdateCollectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCollection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateCollectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Collection.UpdateCollectionError,
      },
      options,
    );
  }
}

export namespace Collection {
  export type BatchGetCollectionRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceCollectionApi;
  };

  export class BatchGetCollectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetCollectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateCollectionRequestParams = {
    xAmzTarget: XAmzTargetCreateCollection;
  };

  export class CreateCollectionError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCollectionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCollectionRequestParams = {
    xAmzTarget: XAmzTargetDeleteCollection;
  };

  export class DeleteCollectionError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCollectionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCollectionsRequestParams = {
    xAmzTarget: XAmzTargetListCollections;
  };

  export class ListCollectionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCollectionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCollectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateCollection;
  };

  export class UpdateCollectionError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCollectionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { createIndexResponseSchema, type CreateIndexResponse } from "../models/create-index-response.js";
import { deleteIndexResponseSchema, type DeleteIndexResponse } from "../models/delete-index-response.js";
import {
  dependencyFailureExceptionSchema,
  type DependencyFailureException,
} from "../models/dependency-failure-exception.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import { getIndexResponseSchema, type GetIndexResponse } from "../models/get-index-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  opensearchDomainIndex202111RequestUpdateIndexSchema,
  type OpensearchDomainIndex202111RequestUpdateIndex,
} from "../models/opensearch-domain-index202111-request-update-index.js";
import {
  opensearchDomainIndex202111RequestSchema,
  type OpensearchDomainIndex202111Request,
} from "../models/opensearch-domain-index202111-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateIndexResponseSchema, type UpdateIndexResponse } from "../models/update-index-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetAmazonOpenSearchServiceIndexApiSchema,
  type XAmzTargetAmazonOpenSearchServiceIndexApi,
} from "../models/xamz-target-amazon-open-search-service-index-api.js";
import {
  xAmzTargetDeleteIndexSchema,
  type XAmzTargetDeleteIndex,
} from "../models/xamz-target-delete-index.js";
import { xAmzTargetGetIndexSchema, type XAmzTargetGetIndex } from "../models/xamz-target-get-index.js";
import {
  xAmzTargetUpdateIndexSchema,
  type XAmzTargetUpdateIndex,
} from "../models/xamz-target-update-index.js";
import type { Servers } from "../servers.js";

export class Index {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Index
   *
   * @remarks
   * Creates an OpenSearch index with optional automatic semantic enrichment for specified text
   * fields. Automatic semantic enrichment enables semantic search capabilities without requiring
   * machine learning expertise, improving search relevance by up to 20% by understanding search
   * intent and contextual meaning beyond keyword matching. The semantic enrichment process has zero
   * impact on search latency as sparse encodings are stored directly within the index during
   * indexing. For more information, see Automatic semantic enrichment.
   *
   * @returns Success
   *
   * @throws {@link Index.CreateIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIndex(
    request: Index.CreateIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<CreateIndexResponse, Index.CreateIndexError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/index",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainIndex202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIndexResponseSchema },
        errorFactory: Index.CreateIndexError,
      },
      options,
    );
  }

  /**
   * Create Index
   *
   * @remarks
   * Creates an index within an OpenSearch Serverless collection. Unlike other OpenSearch indexes,
   * indexes created by this API are automatically configured to conduct automatic semantic
   * enrichment ingestion and search. For more information, see About automatic semantic enrichment
   * in the OpenSearch User Guide.
   *
   * @returns Success
   *
   * @throws {@link Index.CreateIndexAmazonOpenSearchServiceIndexApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIndexAmazonOpenSearchServiceIndexApi(
    request: Index.CreateIndexAmazonOpenSearchServiceIndexApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Index.CreateIndexAmazonOpenSearchServiceIndexApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceIndexApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Index.CreateIndexAmazonOpenSearchServiceIndexApiError,
      },
      options,
    );
  }

  /**
   * Delete Index
   *
   * @remarks
   * Deletes an OpenSearch index. This operation permanently removes the index and cannot be undone.
   *
   * @returns Success
   *
   * @throws {@link Index.DeleteIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIndex(
    request: Index.DeleteIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<DeleteIndexResponse, Index.DeleteIndexError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/index/{IndexName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "IndexName", value: request.indexName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteIndexResponseSchema },
        errorFactory: Index.DeleteIndexError,
      },
      options,
    );
  }

  /**
   * Delete Index
   *
   * @remarks
   * Deletes an index from an OpenSearch Serverless collection. Be aware that the index might be
   * configured to conduct automatic semantic enrichment ingestion and search. For more information,
   * see About automatic semantic enrichment.
   *
   * @returns Success
   *
   * @throws {@link Index.DeleteIndexAmazonOpenSearchServiceIndexApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIndexAmazonOpenSearchServiceIndexApi(
    request: Index.DeleteIndexAmazonOpenSearchServiceIndexApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Index.DeleteIndexAmazonOpenSearchServiceIndexApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteIndexSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Index.DeleteIndexAmazonOpenSearchServiceIndexApiError,
      },
      options,
    );
  }

  /**
   * Get Index
   *
   * @remarks
   * Retrieves information about an OpenSearch index including its schema and semantic enrichment
   * configuration. Use this operation to view the current index structure and semantic search
   * settings.
   *
   * @returns Success
   *
   * @throws {@link Index.GetIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIndex(
    request: Index.GetIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<GetIndexResponse, Index.GetIndexError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/index/{IndexName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "IndexName", value: request.indexName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIndexResponseSchema },
        errorFactory: Index.GetIndexError,
      },
      options,
    );
  }

  /**
   * Get Index
   *
   * @remarks
   * Retrieves information about an index in an OpenSearch Serverless collection, including its
   * schema definition. The index might be configured to conduct automatic semantic enrichment
   * ingestion and search. For more information, see About automatic semantic enrichment.
   *
   * @returns Success
   *
   * @throws {@link Index.GetIndexAmazonOpenSearchServiceIndexApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIndexAmazonOpenSearchServiceIndexApi(
    request: Index.GetIndexAmazonOpenSearchServiceIndexApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Index.GetIndexAmazonOpenSearchServiceIndexApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetIndexSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Index.GetIndexAmazonOpenSearchServiceIndexApiError,
      },
      options,
    );
  }

  /**
   * Update Index
   *
   * @remarks
   * Updates an existing OpenSearch index schema and semantic enrichment configuration. This
   * operation allows modification of field mappings and semantic search settings for text fields.
   * Changes to semantic enrichment configuration will apply to newly ingested documents.
   *
   * @returns Success
   *
   * @throws {@link Index.UpdateIndexError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIndex(
    request: Index.UpdateIndexRequestParams,
    options?: RequestOptions,
  ): ApiPromise<UpdateIndexResponse, Index.UpdateIndexError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/index/{IndexName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "IndexName", value: request.indexName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainIndex202111RequestUpdateIndexSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIndexResponseSchema },
        errorFactory: Index.UpdateIndexError,
      },
      options,
    );
  }

  /**
   * Update Index
   *
   * @remarks
   * Updates an existing index in an OpenSearch Serverless collection. This operation allows you to
   * modify the index schema, including adding new fields or changing field mappings. You can also
   * enable automatic semantic enrichment ingestion and search. For more information, see About
   * automatic semantic enrichment.
   *
   * @returns Success
   *
   * @throws {@link Index.UpdateIndexAmazonOpenSearchServiceIndexApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIndexAmazonOpenSearchServiceIndexApi(
    request: Index.UpdateIndexAmazonOpenSearchServiceIndexApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Index.UpdateIndexAmazonOpenSearchServiceIndexApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateIndex"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateIndexSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Index.UpdateIndexAmazonOpenSearchServiceIndexApiError,
      },
      options,
    );
  }
}

export namespace Index {
  export type CreateIndexRequestParams = {
    domainName: string;
    body?: OpensearchDomainIndex202111Request;
  };

  export class CreateIndexError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIndexError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 424,
        kind: "dependencyFailureException",
        decode: { kind: "json", schema: dependencyFailureExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateIndexAmazonOpenSearchServiceIndexApiRequest = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIndexApi;
  };

  export class CreateIndexAmazonOpenSearchServiceIndexApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIndexAmazonOpenSearchServiceIndexApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteIndexRequestParams = {
    domainName: string;
    /** The name of the index to delete. */
    indexName: string;
  };

  export class DeleteIndexError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIndexError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 424,
        kind: "dependencyFailureException",
        decode: { kind: "json", schema: dependencyFailureExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteIndexAmazonOpenSearchServiceIndexApiRequest = {
    xAmzTarget: XAmzTargetDeleteIndex;
  };

  export class DeleteIndexAmazonOpenSearchServiceIndexApiError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIndexAmazonOpenSearchServiceIndexApiError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetIndexRequestParams = {
    domainName: string;
    /** The name of the index to retrieve information about. */
    indexName: string;
  };

  export class GetIndexError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIndexError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 424,
        kind: "dependencyFailureException",
        decode: { kind: "json", schema: dependencyFailureExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetIndexAmazonOpenSearchServiceIndexApiRequest = {
    xAmzTarget: XAmzTargetGetIndex;
  };

  export class GetIndexAmazonOpenSearchServiceIndexApiError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIndexAmazonOpenSearchServiceIndexApiError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateIndexRequestParams = {
    domainName: string;
    /** The name of the index to update. */
    indexName: string;
    body?: OpensearchDomainIndex202111RequestUpdateIndex;
  };

  export class UpdateIndexError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIndexError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 424,
        kind: "dependencyFailureException",
        decode: { kind: "json", schema: dependencyFailureExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateIndexAmazonOpenSearchServiceIndexApiRequest = {
    xAmzTarget: XAmzTargetUpdateIndex;
  };

  export class UpdateIndexAmazonOpenSearchServiceIndexApiError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIndexAmazonOpenSearchServiceIndexApiError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

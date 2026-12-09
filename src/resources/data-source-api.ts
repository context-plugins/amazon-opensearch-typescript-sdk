import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addDataSourceResponseSchema,
  type AddDataSourceResponse,
} from "../models/add-data-source-response.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import {
  deleteDataSourceResponseSchema,
  type DeleteDataSourceResponse,
} from "../models/delete-data-source-response.js";
import {
  dependencyFailureExceptionSchema,
  type DependencyFailureException,
} from "../models/dependency-failure-exception.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  getDataSourceResponseSchema,
  type GetDataSourceResponse,
} from "../models/get-data-source-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  listDataSourcesResponseSchema,
  type ListDataSourcesResponse,
} from "../models/list-data-sources-response.js";
import {
  opensearchDomainDataSource202111RequestUpdateDataSourceSchema,
  type OpensearchDomainDataSource202111RequestUpdateDataSource,
} from "../models/opensearch-domain-data-source202111-request-update-data-source.js";
import {
  opensearchDomainDataSource202111RequestSchema,
  type OpensearchDomainDataSource202111Request,
} from "../models/opensearch-domain-data-source202111-request.js";
import {
  updateDataSourceResponseSchema,
  type UpdateDataSourceResponse,
} from "../models/update-data-source-response.js";
import type { Servers } from "../servers.js";

export class DataSourceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Data Source
   *
   * @remarks
   * Creates a new direct-query data source to the specified domain. For more information, see
   * Creating Amazon OpenSearch Service data source integrations with Amazon S3.
   *
   * @returns Success
   *
   * @throws {@link DataSourceApi.AddDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addDataSource(
    request: DataSourceApi.AddDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<AddDataSourceResponse, DataSourceApi.AddDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/dataSource",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainDataSource202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addDataSourceResponseSchema },
        errorFactory: DataSourceApi.AddDataSourceError,
      },
      options,
    );
  }

  /**
   * Delete Data Source
   *
   * @remarks
   * Deletes a direct-query data source. For more information, see Deleting an Amazon OpenSearch
   * Service data source with Amazon S3.
   *
   * @returns Success
   *
   * @throws {@link DataSourceApi.DeleteDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDataSource(
    request: DataSourceApi.DeleteDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDataSourceResponse, DataSourceApi.DeleteDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/dataSource/{Name}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "Name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDataSourceResponseSchema },
        errorFactory: DataSourceApi.DeleteDataSourceError,
      },
      options,
    );
  }

  /**
   * Get Data Source
   *
   * @remarks
   * Retrieves information about a direct query data source.
   *
   * @returns Success
   *
   * @throws {@link DataSourceApi.GetDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDataSource(
    request: DataSourceApi.GetDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSourceResponse, DataSourceApi.GetDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/dataSource/{Name}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "Name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataSourceResponseSchema },
        errorFactory: DataSourceApi.GetDataSourceError,
      },
      options,
    );
  }

  /**
   * List Data Sources
   *
   * @remarks
   * Lists direct-query data sources for a specific domain. For more information, see For more
   * information, see Working with Amazon OpenSearch Service direct queries with Amazon S3.
   *
   * @returns Success
   *
   * @throws {@link DataSourceApi.ListDataSourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDataSources(
    request: DataSourceApi.ListDataSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSourcesResponse, DataSourceApi.ListDataSourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/dataSource",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSourcesResponseSchema },
        errorFactory: DataSourceApi.ListDataSourcesError,
      },
      options,
    );
  }

  /**
   * Update Data Source
   *
   * @remarks
   * Updates a direct-query data source. For more information, see Working with Amazon OpenSearch
   * Service data source integrations with Amazon S3.
   *
   * @returns Success
   *
   * @throws {@link DataSourceApi.UpdateDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDataSource(
    request: DataSourceApi.UpdateDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDataSourceResponse, DataSourceApi.UpdateDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/dataSource/{Name}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "Name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainDataSource202111RequestUpdateDataSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataSourceResponseSchema },
        errorFactory: DataSourceApi.UpdateDataSourceError,
      },
      options,
    );
  }
}

export namespace DataSourceApi {
  export type AddDataSourceRequest = {
    /** The name of the domain to add the data source to. */
    domainName: string;
    body?: OpensearchDomainDataSource202111Request;
  };

  export class AddDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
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
    ];
  }

  export type DeleteDataSourceRequest = {
    /** The name of the domain. */
    domainName: string;
    /** The name of the data source to delete. */
    name: string;
  };

  export class DeleteDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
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
    ];
  }

  export type GetDataSourceRequest = {
    /** The name of the domain. */
    domainName: string;
    /** The name of the data source to get information about. */
    name: string;
  };

  export class GetDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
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
    ];
  }

  export type ListDataSourcesRequest = {
    /** The name of the domain. */
    domainName: string;
  };

  export class ListDataSourcesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSourcesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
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
    ];
  }

  export type UpdateDataSourceRequest = {
    /** The name of the domain. */
    domainName: string;
    /** The name of the data source to modify. */
    name: string;
    body?: OpensearchDomainDataSource202111RequestUpdateDataSource;
  };

  export class UpdateDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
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
    ];
  }
}

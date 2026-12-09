import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import { esListTagsResponseSchema, type EsListTagsResponse } from "../models/es-list-tags-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { listTagsResponseSchema, type ListTagsResponse } from "../models/list-tags-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { tags201511RequestSchema, type Tags201511Request } from "../models/tags201511-request.js";
import { tags202111RequestSchema, type Tags202111Request } from "../models/tags202111-request.js";
import {
  xAmzTargetAmazonOpenSearchServiceTagsApiSchema,
  type XAmzTargetAmazonOpenSearchServiceTagsApi,
} from "../models/xamz-target-amazon-open-search-service-tags-api.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Tags
   *
   * @remarks
   * Attaches tags to an existing Amazon OpenSearch Service domain, data source, or application.
   * Tags are a set of case-sensitive key-value pairs. A domain, data source, or application can
   * have up to 10 tags. For more information, see Tagging Amazon OpenSearch Service resources.
   *
   * @returns Success
   *
   * @throws {@link Tags.AddTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addTags(
    request: Tags.AddTagsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, Tags.AddTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2021-01-01/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tags202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Tags.AddTagsError,
      },
      options,
    );
  }

  /**
   * Add Tags
   *
   * @remarks
   * Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value
   * pairs. An Elasticsearch domain may have up to 10 tags. See Tagging Amazon Elasticsearch Service
   * Domains for more information.
   *
   * @returns Success
   *
   * @throws {@link Tags.AddTags1Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addTags1(
    request: Tags.AddTags1Request = {},
    options?: RequestOptions,
  ): ApiPromise<string, Tags.AddTags1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tags201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Tags.AddTags1Error,
      },
      options,
    );
  }

  /**
   * List Tags
   *
   * @remarks
   * Returns all resource tags for an Amazon OpenSearch Service domain, data source, or application.
   * For more information, see Tagging Amazon OpenSearch Service resources.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTags(
    request: Tags.ListTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsResponse, Tags.ListTagsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2021-01-01/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arn", value: request.arn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsResponseSchema },
        errorFactory: Tags.ListTagsError,
      },
      options,
    );
  }

  /**
   * List Tags
   *
   * @remarks
   * Returns all tags for the given Elasticsearch domain.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTags1Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTags1(
    request: Tags.ListTags1Request,
    options?: RequestOptions,
  ): ApiPromise<EsListTagsResponse, Tags.ListTags1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/tags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arn", value: request.arn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esListTagsResponseSchema },
        errorFactory: Tags.ListTags1Error,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Returns the tags for an OpenSearch Serverless resource. For more information, see Tagging
   * Amazon OpenSearch Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource2(
    request: Tags.ListTagsForResource2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.ListTagsForResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceTagsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.ListTagsForResource2Error,
      },
      options,
    );
  }
}

export namespace Tags {
  export type AddTagsRequest = {
    body?: Tags202111Request;
  };

  export class AddTagsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
    ];
  }

  export type AddTags1Request = {
    body?: Tags201511Request;
  };

  export class AddTags1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddTags1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
    ];
  }

  export type ListTagsRequest = {
    /** Amazon Resource Name (ARN) for the domain, data source, or application to view tags for. */
    arn: string;
  };

  export class ListTagsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListTags1Request = {
    /**
     * Specify the ARN for the Elasticsearch domain to which the tags are attached that you want to
     * view.
     */
    arn: string;
  };

  export class ListTags1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTags1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListTagsForResource2Request = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceTagsApi;
  };

  export class ListTagsForResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

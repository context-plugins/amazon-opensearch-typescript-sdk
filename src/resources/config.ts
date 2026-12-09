import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import {
  cancelDomainConfigChangeResponseSchema,
  type CancelDomainConfigChangeResponse,
} from "../models/cancel-domain-config-change-response.js";
import {
  describeDomainConfigResponseSchema,
  type DescribeDomainConfigResponse,
} from "../models/describe-domain-config-response.js";
import {
  describeElasticsearchDomainConfigResponseSchema,
  type DescribeElasticsearchDomainConfigResponse,
} from "../models/describe-elasticsearch-domain-config-response.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  esDomainConfigCancel201511RequestSchema,
  type EsDomainConfigCancel201511Request,
} from "../models/es-domain-config-cancel201511-request.js";
import {
  esDomainConfig201511RequestSchema,
  type EsDomainConfig201511Request,
} from "../models/es-domain-config201511-request.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import { invalidTypeExceptionSchema, type InvalidTypeException } from "../models/invalid-type-exception.js";
import {
  opensearchDomainConfigCancel202111RequestSchema,
  type OpensearchDomainConfigCancel202111Request,
} from "../models/opensearch-domain-config-cancel202111-request.js";
import {
  opensearchDomainConfig202111RequestSchema,
  type OpensearchDomainConfig202111Request,
} from "../models/opensearch-domain-config202111-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updateDomainConfigResponseSchema,
  type UpdateDomainConfigResponse,
} from "../models/update-domain-config-response.js";
import {
  updateElasticsearchDomainConfigResponseSchema,
  type UpdateElasticsearchDomainConfigResponse,
} from "../models/update-elasticsearch-domain-config-response.js";
import type { Servers } from "../servers.js";

export class Config {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Domain Config Change
   *
   * @remarks
   * Cancels a pending configuration change on an Amazon OpenSearch Service domain.
   *
   * @returns Success
   *
   * @throws {@link Config.CancelDomainConfigChangeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelDomainConfigChange(
    request: Config.CancelDomainConfigChangeRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelDomainConfigChangeResponse, Config.CancelDomainConfigChangeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/config/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainConfigCancel202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelDomainConfigChangeResponseSchema },
        errorFactory: Config.CancelDomainConfigChangeError,
      },
      options,
    );
  }

  /**
   * Cancel Domain Config Change
   *
   * @remarks
   * Cancels a pending configuration change on an Amazon OpenSearch Service domain.
   *
   * @returns Success
   *
   * @throws {@link Config.CancelDomainConfigChange1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelDomainConfigChange1(
    request: Config.CancelDomainConfigChange1Request,
    options?: RequestOptions,
  ): ApiPromise<CancelDomainConfigChangeResponse, Config.CancelDomainConfigChange1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/config/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomainConfigCancel201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelDomainConfigChangeResponseSchema },
        errorFactory: Config.CancelDomainConfigChange1Error,
      },
      options,
    );
  }

  /**
   * Describe Domain Config
   *
   * @remarks
   * Returns the configuration of an Amazon OpenSearch Service domain.
   *
   * @returns Success
   *
   * @throws {@link Config.DescribeDomainConfigError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainConfig(
    request: Config.DescribeDomainConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainConfigResponse, Config.DescribeDomainConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainConfigResponseSchema },
        errorFactory: Config.DescribeDomainConfigError,
      },
      options,
    );
  }

  /**
   * Describe Elasticsearch Domain Config
   *
   * @remarks
   * Provides cluster configuration information about the specified Elasticsearch domain, such as
   * the state, creation date, update version, and update date for cluster options.
   *
   * @returns Success
   *
   * @throws {@link Config.DescribeElasticsearchDomainConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeElasticsearchDomainConfig(
    request: Config.DescribeElasticsearchDomainConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeElasticsearchDomainConfigResponse, Config.DescribeElasticsearchDomainConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeElasticsearchDomainConfigResponseSchema },
        errorFactory: Config.DescribeElasticsearchDomainConfigError,
      },
      options,
    );
  }

  /**
   * Update Domain Config
   *
   * @remarks
   * Modifies the cluster configuration of the specified Amazon OpenSearch Service domain.
   *
   * @returns Success
   *
   * @throws {@link Config.UpdateDomainConfigError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDomainConfig(
    request: Config.UpdateDomainConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainConfigResponse, Config.UpdateDomainConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainConfig202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainConfigResponseSchema },
        errorFactory: Config.UpdateDomainConfigError,
      },
      options,
    );
  }

  /**
   * Update Elasticsearch Domain Config
   *
   * @remarks
   * Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting
   * the instance type and the number of instances.
   *
   * @returns Success
   *
   * @throws {@link Config.UpdateElasticsearchDomainConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateElasticsearchDomainConfig(
    request: Config.UpdateElasticsearchDomainConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateElasticsearchDomainConfigResponse, Config.UpdateElasticsearchDomainConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomainConfig201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateElasticsearchDomainConfigResponseSchema },
        errorFactory: Config.UpdateElasticsearchDomainConfigError,
      },
      options,
    );
  }
}

export namespace Config {
  export type CancelDomainConfigChangeRequest = {
    domainName: string;
    body?: OpensearchDomainConfigCancel202111Request;
  };

  export class CancelDomainConfigChangeError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelDomainConfigChangeError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CancelDomainConfigChange1Request = {
    /** Name of the OpenSearch Service domain configuration request to cancel. */
    domainName: string;
    body?: EsDomainConfigCancel201511Request;
  };

  export class CancelDomainConfigChange1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelDomainConfigChange1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeDomainConfigRequest = {
    /** Name of the OpenSearch Service domain configuration that you want to describe. */
    domainName: string;
  };

  export class DescribeDomainConfigError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainConfigError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeElasticsearchDomainConfigRequest = {
    /** The Elasticsearch domain that you want to get information about. */
    domainName: string;
  };

  export class DescribeElasticsearchDomainConfigError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeElasticsearchDomainConfigError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateDomainConfigRequest = {
    /** The name of the domain that you're updating. */
    domainName: string;
    body?: OpensearchDomainConfig202111Request;
  };

  export class UpdateDomainConfigError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidTypeException", InvalidTypeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainConfigError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 409, kind: "invalidTypeException", decode: { kind: "json", schema: invalidTypeExceptionSchema } },
    ];
  }

  export type UpdateElasticsearchDomainConfigRequest = {
    /** The name of the Elasticsearch domain that you are updating. */
    domainName: string;
    body?: EsDomainConfig201511Request;
  };

  export class UpdateElasticsearchDomainConfigError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidTypeException", InvalidTypeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateElasticsearchDomainConfigError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 409, kind: "invalidTypeException", decode: { kind: "json", schema: invalidTypeExceptionSchema } },
    ];
  }
}

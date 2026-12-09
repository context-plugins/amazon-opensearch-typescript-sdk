import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonOpenSearchServiceSecurityConfigApiSchema,
  type XAmzTargetAmazonOpenSearchServiceSecurityConfigApi,
} from "../models/xamz-target-amazon-open-search-service-security-config-api.js";
import {
  xAmzTargetDeleteSecurityConfigSchema,
  type XAmzTargetDeleteSecurityConfig,
} from "../models/xamz-target-delete-security-config.js";
import {
  xAmzTargetGetSecurityConfigSchema,
  type XAmzTargetGetSecurityConfig,
} from "../models/xamz-target-get-security-config.js";
import {
  xAmzTargetListSecurityConfigsSchema,
  type XAmzTargetListSecurityConfigs,
} from "../models/xamz-target-list-security-configs.js";
import {
  xAmzTargetUpdateSecurityConfigSchema,
  type XAmzTargetUpdateSecurityConfig,
} from "../models/xamz-target-update-security-config.js";
import type { Servers } from "../servers.js";

export class SecurityConfig {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Security Config
   *
   * @remarks
   * Specifies a security configuration for OpenSearch Serverless. For more information, see SAML
   * authentication for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfig.CreateSecurityConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSecurityConfig(
    request: SecurityConfig.CreateSecurityConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfig.CreateSecurityConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateSecurityConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceSecurityConfigApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfig.CreateSecurityConfigError,
      },
      options,
    );
  }

  /**
   * Delete Security Config
   *
   * @remarks
   * Deletes a security configuration for OpenSearch Serverless. For more information, see SAML
   * authentication for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfig.DeleteSecurityConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSecurityConfig(
    request: SecurityConfig.DeleteSecurityConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfig.DeleteSecurityConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSecurityConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteSecurityConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfig.DeleteSecurityConfigError,
      },
      options,
    );
  }

  /**
   * Get Security Config
   *
   * @remarks
   * Returns information about an OpenSearch Serverless security configuration. For more
   * information, see SAML authentication for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfig.GetSecurityConfigError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSecurityConfig(
    request: SecurityConfig.GetSecurityConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfig.GetSecurityConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSecurityConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSecurityConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfig.GetSecurityConfigError,
      },
      options,
    );
  }

  /**
   * List Security Configs
   *
   * @remarks
   * Returns information about configured OpenSearch Serverless security configurations. For more
   * information, see SAML authentication for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfig.ListSecurityConfigsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSecurityConfigs(
    request: SecurityConfig.ListSecurityConfigsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfig.ListSecurityConfigsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSecurityConfigs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSecurityConfigsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfig.ListSecurityConfigsError,
      },
      options,
    );
  }

  /**
   * Update Security Config
   *
   * @remarks
   * Updates a security configuration for OpenSearch Serverless. For more information, see SAML
   * authentication for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfig.UpdateSecurityConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSecurityConfig(
    request: SecurityConfig.UpdateSecurityConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfig.UpdateSecurityConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateSecurityConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateSecurityConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfig.UpdateSecurityConfigError,
      },
      options,
    );
  }
}

export namespace SecurityConfig {
  export type CreateSecurityConfigRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceSecurityConfigApi;
  };

  export class CreateSecurityConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSecurityConfigError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSecurityConfigRequestParams = {
    xAmzTarget: XAmzTargetDeleteSecurityConfig;
  };

  export class DeleteSecurityConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSecurityConfigError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSecurityConfigRequestParams = {
    xAmzTarget: XAmzTargetGetSecurityConfig;
  };

  export class GetSecurityConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSecurityConfigError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSecurityConfigsRequestParams = {
    xAmzTarget: XAmzTargetListSecurityConfigs;
  };

  export class ListSecurityConfigsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityConfigsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSecurityConfigRequestParams = {
    xAmzTarget: XAmzTargetUpdateSecurityConfig;
  };

  export class UpdateSecurityConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSecurityConfigError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

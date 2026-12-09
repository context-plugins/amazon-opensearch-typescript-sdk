import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonOpenSearchServiceSecurityPolicyApiSchema,
  type XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi,
} from "../models/xamz-target-amazon-open-search-service-security-policy-api.js";
import {
  xAmzTargetDeleteSecurityPolicySchema,
  type XAmzTargetDeleteSecurityPolicy,
} from "../models/xamz-target-delete-security-policy.js";
import {
  xAmzTargetGetSecurityPolicySchema,
  type XAmzTargetGetSecurityPolicy,
} from "../models/xamz-target-get-security-policy.js";
import {
  xAmzTargetListSecurityPoliciesSchema,
  type XAmzTargetListSecurityPolicies,
} from "../models/xamz-target-list-security-policies.js";
import {
  xAmzTargetUpdateSecurityPolicySchema,
  type XAmzTargetUpdateSecurityPolicy,
} from "../models/xamz-target-update-security-policy.js";
import type { Servers } from "../servers.js";

export class SecurityPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Security Policy
   *
   * @remarks
   * Creates a security policy to be used by one or more OpenSearch Serverless collections. Security
   * policies provide access to a collection and its OpenSearch Dashboards endpoint from public
   * networks or specific VPC endpoints. They also allow you to secure a collection with a KMS
   * encryption key. For more information, see Network access for Amazon OpenSearch Serverless and
   * Encryption at rest for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityPolicy.CreateSecurityPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSecurityPolicy(
    request: SecurityPolicy.CreateSecurityPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityPolicy.CreateSecurityPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateSecurityPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceSecurityPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityPolicy.CreateSecurityPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Security Policy
   *
   * @remarks
   * Deletes an OpenSearch Serverless security policy.
   *
   * @returns Success
   *
   * @throws {@link SecurityPolicy.DeleteSecurityPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSecurityPolicy(
    request: SecurityPolicy.DeleteSecurityPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityPolicy.DeleteSecurityPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSecurityPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteSecurityPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityPolicy.DeleteSecurityPolicyError,
      },
      options,
    );
  }

  /**
   * Get Security Policy
   *
   * @remarks
   * Returns information about a configured OpenSearch Serverless security policy. For more
   * information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for
   * Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityPolicy.GetSecurityPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSecurityPolicy(
    request: SecurityPolicy.GetSecurityPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityPolicy.GetSecurityPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSecurityPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSecurityPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityPolicy.GetSecurityPolicyError,
      },
      options,
    );
  }

  /**
   * List Security Policies
   *
   * @remarks
   * Returns information about configured OpenSearch Serverless security policies.
   *
   * @returns Success
   *
   * @throws {@link SecurityPolicy.ListSecurityPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSecurityPolicies(
    request: SecurityPolicy.ListSecurityPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityPolicy.ListSecurityPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSecurityPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSecurityPoliciesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityPolicy.ListSecurityPoliciesError,
      },
      options,
    );
  }

  /**
   * Update Security Policy
   *
   * @remarks
   * Updates an OpenSearch Serverless security policy. For more information, see Network access for
   * Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link SecurityPolicy.UpdateSecurityPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSecurityPolicy(
    request: SecurityPolicy.UpdateSecurityPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityPolicy.UpdateSecurityPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateSecurityPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateSecurityPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityPolicy.UpdateSecurityPolicyError,
      },
      options,
    );
  }
}

export namespace SecurityPolicy {
  export type CreateSecurityPolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi;
  };

  export class CreateSecurityPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSecurityPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSecurityPolicyRequestParams = {
    xAmzTarget: XAmzTargetDeleteSecurityPolicy;
  };

  export class DeleteSecurityPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSecurityPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSecurityPolicyRequestParams = {
    xAmzTarget: XAmzTargetGetSecurityPolicy;
  };

  export class GetSecurityPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSecurityPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSecurityPoliciesRequestParams = {
    xAmzTarget: XAmzTargetListSecurityPolicies;
  };

  export class ListSecurityPoliciesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityPoliciesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSecurityPolicyRequestParams = {
    xAmzTarget: XAmzTargetUpdateSecurityPolicy;
  };

  export class UpdateSecurityPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSecurityPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

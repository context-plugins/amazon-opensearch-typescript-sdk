import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteAccessPolicySchema,
  type XAmzTargetDeleteAccessPolicy,
} from "../models/xamz-target-delete-access-policy.js";
import {
  xAmzTargetGetAccessPolicySchema,
  type XAmzTargetGetAccessPolicy,
} from "../models/xamz-target-get-access-policy.js";
import {
  xAmzTargetListAccessPoliciesSchema,
  type XAmzTargetListAccessPolicies,
} from "../models/xamz-target-list-access-policies.js";
import {
  xAmzTargetUpdateAccessPolicySchema,
  type XAmzTargetUpdateAccessPolicy,
} from "../models/xamz-target-update-access-policy.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AccessPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Access Policy
   *
   * @remarks
   * Creates a data access policy for OpenSearch Serverless. Access policies limit access to
   * collections and the resources within them, and allow a user to access that data irrespective of
   * the access mechanism or network source. For more information, see Data access control for
   * Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicy.CreateAccessPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAccessPolicy(
    request: AccessPolicy.CreateAccessPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicy.CreateAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAccessPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicy.CreateAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Access Policy
   *
   * @remarks
   * Deletes an OpenSearch Serverless access policy. For more information, see Data access control
   * for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicy.DeleteAccessPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAccessPolicy(
    request: AccessPolicy.DeleteAccessPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicy.DeleteAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAccessPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteAccessPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicy.DeleteAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Get Access Policy
   *
   * @remarks
   * Returns an OpenSearch Serverless access policy. For more information, see Data access control
   * for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicy.GetAccessPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAccessPolicy(
    request: AccessPolicy.GetAccessPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicy.GetAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAccessPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAccessPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicy.GetAccessPolicyError,
      },
      options,
    );
  }

  /**
   * List Access Policies
   *
   * @remarks
   * Returns information about a list of OpenSearch Serverless access policies.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicy.ListAccessPoliciesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccessPolicies(
    request: AccessPolicy.ListAccessPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicy.ListAccessPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccessPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAccessPoliciesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicy.ListAccessPoliciesError,
      },
      options,
    );
  }

  /**
   * Update Access Policy
   *
   * @remarks
   * Updates an OpenSearch Serverless access policy. For more information, see Data access control
   * for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicy.UpdateAccessPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAccessPolicy(
    request: AccessPolicy.UpdateAccessPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessPolicy.UpdateAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAccessPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateAccessPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessPolicy.UpdateAccessPolicyError,
      },
      options,
    );
  }
}

export namespace AccessPolicy {
  export type CreateAccessPolicyRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAccessPolicyRequestParams = {
    xAmzTarget: XAmzTargetDeleteAccessPolicy;
  };

  export class DeleteAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAccessPolicyRequestParams = {
    xAmzTarget: XAmzTargetGetAccessPolicy;
  };

  export class GetAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccessPoliciesRequestParams = {
    xAmzTarget: XAmzTargetListAccessPolicies;
  };

  export class ListAccessPoliciesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAccessPoliciesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAccessPolicyRequestParams = {
    xAmzTarget: XAmzTargetUpdateAccessPolicy;
  };

  export class UpdateAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccessPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

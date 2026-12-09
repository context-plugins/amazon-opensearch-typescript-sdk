import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonOpenSearchServiceLifecyclePolicyApiSchema,
  type XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi,
} from "../models/xamz-target-amazon-open-search-service-lifecycle-policy-api.js";
import {
  xAmzTargetCreateLifecyclePolicySchema,
  type XAmzTargetCreateLifecyclePolicy,
} from "../models/xamz-target-create-lifecycle-policy.js";
import {
  xAmzTargetDeleteLifecyclePolicySchema,
  type XAmzTargetDeleteLifecyclePolicy,
} from "../models/xamz-target-delete-lifecycle-policy.js";
import {
  xAmzTargetListLifecyclePoliciesSchema,
  type XAmzTargetListLifecyclePolicies,
} from "../models/xamz-target-list-lifecycle-policies.js";
import {
  xAmzTargetUpdateLifecyclePolicySchema,
  type XAmzTargetUpdateLifecyclePolicy,
} from "../models/xamz-target-update-lifecycle-policy.js";
import type { Servers } from "../servers.js";

export class LifecyclePolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Lifecycle Policy
   *
   * @remarks
   * Returns one or more configured OpenSearch Serverless lifecycle policies. For more information,
   * see Viewing data lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.BatchGetLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetLifecyclePolicy(
    request: LifecyclePolicy.BatchGetLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.BatchGetLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceLifecyclePolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.BatchGetLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Create Lifecycle Policy
   *
   * @remarks
   * Creates a lifecyle policy to be applied to OpenSearch Serverless indexes. Lifecycle policies
   * define the number of days or hours to retain the data on an OpenSearch Serverless index. For
   * more information, see Creating data lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.CreateLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLifecyclePolicy(
    request: LifecyclePolicy.CreateLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.CreateLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateLifecyclePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.CreateLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Lifecycle Policy
   *
   * @remarks
   * Deletes an OpenSearch Serverless lifecycle policy. For more information, see Deleting data
   * lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.DeleteLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLifecyclePolicy(
    request: LifecyclePolicy.DeleteLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.DeleteLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLifecyclePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.DeleteLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * List Lifecycle Policies
   *
   * @remarks
   * Returns a list of OpenSearch Serverless lifecycle policies. For more information, see Viewing
   * data lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.ListLifecyclePoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLifecyclePolicies(
    request: LifecyclePolicy.ListLifecyclePoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.ListLifecyclePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLifecyclePolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLifecyclePoliciesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.ListLifecyclePoliciesError,
      },
      options,
    );
  }

  /**
   * Update Lifecycle Policy
   *
   * @remarks
   * Updates an OpenSearch Serverless access policy. For more information, see Updating data
   * lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.UpdateLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLifecyclePolicy(
    request: LifecyclePolicy.UpdateLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.UpdateLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateLifecyclePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.UpdateLifecyclePolicyError,
      },
      options,
    );
  }
}

export namespace LifecyclePolicy {
  export type BatchGetLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi;
  };

  export class BatchGetLifecyclePolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetLifecyclePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetCreateLifecyclePolicy;
  };

  export class CreateLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLifecyclePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetDeleteLifecyclePolicy;
  };

  export class DeleteLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLifecyclePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListLifecyclePoliciesRequestParams = {
    xAmzTarget: XAmzTargetListLifecyclePolicies;
  };

  export class ListLifecyclePoliciesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListLifecyclePoliciesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetUpdateLifecyclePolicy;
  };

  export class UpdateLifecyclePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLifecyclePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

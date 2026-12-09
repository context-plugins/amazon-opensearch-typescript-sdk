import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonOpenSearchServiceCollectionGroupApiSchema,
  type XAmzTargetAmazonOpenSearchServiceCollectionGroupApi,
} from "../models/xamz-target-amazon-open-search-service-collection-group-api.js";
import {
  xAmzTargetCreateCollectionGroupSchema,
  type XAmzTargetCreateCollectionGroup,
} from "../models/xamz-target-create-collection-group.js";
import {
  xAmzTargetDeleteCollectionGroupSchema,
  type XAmzTargetDeleteCollectionGroup,
} from "../models/xamz-target-delete-collection-group.js";
import {
  xAmzTargetListCollectionGroupsSchema,
  type XAmzTargetListCollectionGroups,
} from "../models/xamz-target-list-collection-groups.js";
import {
  xAmzTargetUpdateCollectionGroupSchema,
  type XAmzTargetUpdateCollectionGroup,
} from "../models/xamz-target-update-collection-group.js";
import type { Servers } from "../servers.js";

export class CollectionGroup {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Collection Group
   *
   * @remarks
   * Returns attributes for one or more collection groups, including capacity limits and the number
   * of collections in each group. For more information, see Creating and managing Amazon OpenSearch
   * Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link CollectionGroup.BatchGetCollectionGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetCollectionGroup(
    request: CollectionGroup.BatchGetCollectionGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CollectionGroup.BatchGetCollectionGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetCollectionGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceCollectionGroupApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CollectionGroup.BatchGetCollectionGroupError,
      },
      options,
    );
  }

  /**
   * Create Collection Group
   *
   * @remarks
   * Creates a collection group within OpenSearch Serverless. Collection groups let you manage
   * OpenSearch Compute Units (OCUs) at a group level, with multiple collections sharing the group's
   * capacity limits. For more information, see Managing collection groups.
   *
   * @returns Success
   *
   * @throws {@link CollectionGroup.CreateCollectionGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCollectionGroup(
    request: CollectionGroup.CreateCollectionGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CollectionGroup.CreateCollectionGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCollectionGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCollectionGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CollectionGroup.CreateCollectionGroupError,
      },
      options,
    );
  }

  /**
   * Delete Collection Group
   *
   * @remarks
   * Deletes a collection group. You can only delete empty collection groups that contain no
   * collections. For more information, see Creating and managing Amazon OpenSearch Serverless
   * collections.
   *
   * @returns Success
   *
   * @throws {@link CollectionGroup.DeleteCollectionGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCollectionGroup(
    request: CollectionGroup.DeleteCollectionGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CollectionGroup.DeleteCollectionGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCollectionGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCollectionGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CollectionGroup.DeleteCollectionGroupError,
      },
      options,
    );
  }

  /**
   * List Collection Groups
   *
   * @remarks
   * Returns a list of collection groups. For more information, see Creating and managing Amazon
   * OpenSearch Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link CollectionGroup.ListCollectionGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollectionGroups(
    request: CollectionGroup.ListCollectionGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CollectionGroup.ListCollectionGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCollectionGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListCollectionGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CollectionGroup.ListCollectionGroupsError,
      },
      options,
    );
  }

  /**
   * Update Collection Group
   *
   * @remarks
   * Updates the description and capacity limits of a collection group.
   *
   * @returns Success
   *
   * @throws {@link CollectionGroup.UpdateCollectionGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCollectionGroup(
    request: CollectionGroup.UpdateCollectionGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CollectionGroup.UpdateCollectionGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCollectionGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateCollectionGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CollectionGroup.UpdateCollectionGroupError,
      },
      options,
    );
  }
}

export namespace CollectionGroup {
  export type BatchGetCollectionGroupRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceCollectionGroupApi;
  };

  export class BatchGetCollectionGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetCollectionGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateCollectionGroupRequestParams = {
    xAmzTarget: XAmzTargetCreateCollectionGroup;
  };

  export class CreateCollectionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCollectionGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCollectionGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteCollectionGroup;
  };

  export class DeleteCollectionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCollectionGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCollectionGroupsRequestParams = {
    xAmzTarget: XAmzTargetListCollectionGroups;
  };

  export class ListCollectionGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCollectionGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCollectionGroupRequestParams = {
    xAmzTarget: XAmzTargetUpdateCollectionGroup;
  };

  export class UpdateCollectionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCollectionGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

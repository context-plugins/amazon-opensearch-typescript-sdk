import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  tagsRemoval201511RequestSchema,
  type TagsRemoval201511Request,
} from "../models/tags-removal201511-request.js";
import {
  tagsRemoval202111RequestSchema,
  type TagsRemoval202111Request,
} from "../models/tags-removal202111-request.js";
import type { Servers } from "../servers.js";

export class TagsRemoval {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Remove Tags
   *
   * @remarks
   * Removes the specified set of tags from an Amazon OpenSearch Service domain, data source, or
   * application. For more information, see Tagging Amazon OpenSearch Service resources.
   *
   * @returns Success
   *
   * @throws {@link TagsRemoval.RemoveTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeTags(
    request: TagsRemoval.RemoveTagsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, TagsRemoval.RemoveTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2021-01-01/tags-removal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagsRemoval202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: TagsRemoval.RemoveTagsError,
      },
      options,
    );
  }

  /**
   * Remove Tags
   *
   * @remarks
   * Removes the specified set of tags from the specified Elasticsearch domain.
   *
   * @returns Success
   *
   * @throws {@link TagsRemoval.RemoveTags1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeTags1(
    request: TagsRemoval.RemoveTags1Request = {},
    options?: RequestOptions,
  ): ApiPromise<string, TagsRemoval.RemoveTags1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/tags-removal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagsRemoval201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: TagsRemoval.RemoveTags1Error,
      },
      options,
    );
  }
}

export namespace TagsRemoval {
  export type RemoveTagsRequest = {
    body?: TagsRemoval202111Request;
  };

  export class RemoveTagsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type RemoveTags1Request = {
    body?: TagsRemoval201511Request;
  };

  export class RemoveTags1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTags1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonOpenSearchServiceIngestionJobApiSchema,
  type XAmzTargetAmazonOpenSearchServiceIngestionJobApi,
} from "../models/xamz-target-amazon-open-search-service-ingestion-job-api.js";
import {
  xAmzTargetCreateIngestionJobSchema,
  type XAmzTargetCreateIngestionJob,
} from "../models/xamz-target-create-ingestion-job.js";
import {
  xAmzTargetGetIngestionJobSchema,
  type XAmzTargetGetIngestionJob,
} from "../models/xamz-target-get-ingestion-job.js";
import {
  xAmzTargetListIngestionJobsSchema,
  type XAmzTargetListIngestionJobs,
} from "../models/xamz-target-list-ingestion-jobs.js";
import type { Servers } from "../servers.js";

export class IngestionJob {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Ingestion Job
   *
   * @remarks
   * Cancels an in-progress ingestion job. Documents that were already indexed before the
   * cancellation remain in the index.
   *
   * @returns Success
   *
   * @throws {@link IngestionJob.CancelIngestionJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelIngestionJob(
    request: IngestionJob.CancelIngestionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionJob.CancelIngestionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelIngestionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceIngestionJobApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionJob.CancelIngestionJobError,
      },
      options,
    );
  }

  /**
   * Create Ingestion Job
   *
   * @remarks
   * Creates an ingestion job that performs a one-time bulk ingestion of data from an Amazon S3
   * bucket into an index in an OpenSearch Serverless collection. An ingestion job scans the source
   * bucket, indexes the documents it finds, and then completes. To continuously ingest new data as
   * it arrives, use CreateIngestionStream instead.
   *
   * @returns Success
   *
   * @throws {@link IngestionJob.CreateIngestionJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIngestionJob(
    request: IngestionJob.CreateIngestionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionJob.CreateIngestionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateIngestionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateIngestionJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionJob.CreateIngestionJobError,
      },
      options,
    );
  }

  /**
   * Get Ingestion Job
   *
   * @remarks
   * Returns information about an ingestion job, including its configuration, status, and processing
   * state.
   *
   * @returns Success
   *
   * @throws {@link IngestionJob.GetIngestionJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIngestionJob(
    request: IngestionJob.GetIngestionJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionJob.GetIngestionJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetIngestionJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetIngestionJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionJob.GetIngestionJobError,
      },
      options,
    );
  }

  /**
   * List Ingestion Jobs
   *
   * @remarks
   * Returns a list of ingestion jobs in a collection.
   *
   * @returns Success
   *
   * @throws {@link IngestionJob.ListIngestionJobsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIngestionJobs(
    request: IngestionJob.ListIngestionJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, IngestionJob.ListIngestionJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListIngestionJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIngestionJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: IngestionJob.ListIngestionJobsError,
      },
      options,
    );
  }
}

export namespace IngestionJob {
  export type CancelIngestionJobRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIngestionJobApi;
  };

  export class CancelIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelIngestionJobError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateIngestionJobRequestParams = {
    xAmzTarget: XAmzTargetCreateIngestionJob;
  };

  export class CreateIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIngestionJobError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetIngestionJobRequestParams = {
    xAmzTarget: XAmzTargetGetIngestionJob;
  };

  export class GetIngestionJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIngestionJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListIngestionJobsRequestParams = {
    xAmzTarget: XAmzTargetListIngestionJobs;
  };

  export class ListIngestionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIngestionJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

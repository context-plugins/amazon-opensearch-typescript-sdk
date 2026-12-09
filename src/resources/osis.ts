import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createPipelineEndpointResponseSchema,
  type CreatePipelineEndpointResponse,
} from "../models/create-pipeline-endpoint-response.js";
import {
  createPipelineResponseSchema,
  type CreatePipelineResponse,
} from "../models/create-pipeline-response.js";
import {
  getPipelineBlueprintResponseSchema,
  type GetPipelineBlueprintResponse,
} from "../models/get-pipeline-blueprint-response.js";
import {
  getPipelineChangeProgressResponseSchema,
  type GetPipelineChangeProgressResponse,
} from "../models/get-pipeline-change-progress-response.js";
import { getPipelineResponseSchema, type GetPipelineResponse } from "../models/get-pipeline-response.js";
import {
  getResourcePolicyResponseSchema,
  type GetResourcePolicyResponse,
} from "../models/get-resource-policy-response.js";
import {
  listPipelineBlueprintsResponseSchema,
  type ListPipelineBlueprintsResponse,
} from "../models/list-pipeline-blueprints-response.js";
import {
  listPipelineEndpointConnectionsResponseSchema,
  type ListPipelineEndpointConnectionsResponse,
} from "../models/list-pipeline-endpoint-connections-response.js";
import {
  listPipelineEndpointsResponseSchema,
  type ListPipelineEndpointsResponse,
} from "../models/list-pipeline-endpoints-response.js";
import {
  listPipelinesResponseSchema,
  type ListPipelinesResponse,
} from "../models/list-pipelines-response.js";
import {
  osisAccessDeniedExceptionSchema,
  type OsisAccessDeniedException,
} from "../models/osis-access-denied-exception.js";
import {
  osisConflictExceptionSchema,
  type OsisConflictException,
} from "../models/osis-conflict-exception.js";
import {
  osisCreatePipelineEndpoint202211RequestSchema,
  type OsisCreatePipelineEndpoint202211Request,
} from "../models/osis-create-pipeline-endpoint202211-request.js";
import {
  osisCreatePipeline202211RequestSchema,
  type OsisCreatePipeline202211Request,
} from "../models/osis-create-pipeline202211-request.js";
import {
  osisDisabledOperationExceptionSchema,
  type OsisDisabledOperationException,
} from "../models/osis-disabled-operation-exception.js";
import {
  osisInternalExceptionSchema,
  type OsisInternalException,
} from "../models/osis-internal-exception.js";
import {
  osisInvalidPaginationTokenExceptionSchema,
  type OsisInvalidPaginationTokenException,
} from "../models/osis-invalid-pagination-token-exception.js";
import {
  osisListTagsForResourceResponseSchema,
  type OsisListTagsForResourceResponse,
} from "../models/osis-list-tags-for-resource-response.js";
import {
  osisResourceNotFoundExceptionSchema,
  type OsisResourceNotFoundException,
} from "../models/osis-resource-not-found-exception.js";
import {
  osisResourcePolicy202211RequestSchema,
  type OsisResourcePolicy202211Request,
} from "../models/osis-resource-policy202211-request.js";
import {
  osisRevokePipelineEndpointConnections202211RequestSchema,
  type OsisRevokePipelineEndpointConnections202211Request,
} from "../models/osis-revoke-pipeline-endpoint-connections202211-request.js";
import {
  osisTagResource202211RequestSchema,
  type OsisTagResource202211Request,
} from "../models/osis-tag-resource202211-request.js";
import {
  osisUntagResource202211RequestSchema,
  type OsisUntagResource202211Request,
} from "../models/osis-untag-resource202211-request.js";
import {
  osisUpdatePipeline202211RequestSchema,
  type OsisUpdatePipeline202211Request,
} from "../models/osis-update-pipeline202211-request.js";
import {
  osisValidatePipeline202211RequestSchema,
  type OsisValidatePipeline202211Request,
} from "../models/osis-validate-pipeline202211-request.js";
import {
  osisValidationExceptionSchema,
  type OsisValidationException,
} from "../models/osis-validation-exception.js";
import {
  putResourcePolicyResponseSchema,
  type PutResourcePolicyResponse,
} from "../models/put-resource-policy-response.js";
import {
  revokePipelineEndpointConnectionsResponseSchema,
  type RevokePipelineEndpointConnectionsResponse,
} from "../models/revoke-pipeline-endpoint-connections-response.js";
import {
  startPipelineResponseSchema,
  type StartPipelineResponse,
} from "../models/start-pipeline-response.js";
import { stopPipelineResponseSchema, type StopPipelineResponse } from "../models/stop-pipeline-response.js";
import {
  updatePipelineResponseSchema,
  type UpdatePipelineResponse,
} from "../models/update-pipeline-response.js";
import {
  validatePipelineResponseSchema,
  type ValidatePipelineResponse,
} from "../models/validate-pipeline-response.js";
import type { Servers } from "../servers.js";

export class Osis {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Pipeline
   *
   * @remarks
   * Creates an OpenSearch Ingestion pipeline. For more information, see Creating Amazon OpenSearch
   * Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.CreatePipelineError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPipeline(
    request: Osis.CreatePipelineRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePipelineResponse, Osis.CreatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/createPipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisCreatePipeline202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPipelineResponseSchema },
        errorFactory: Osis.CreatePipelineError,
      },
      options,
    );
  }

  /**
   * Create Pipeline Endpoint
   *
   * @remarks
   * Creates a VPC endpoint for an OpenSearch Ingestion pipeline. Pipeline endpoints allow you to
   * ingest data from your VPC into pipelines that you have access to.
   *
   * @returns Success
   *
   * @throws {@link Osis.CreatePipelineEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPipelineEndpoint(
    request: Osis.CreatePipelineEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePipelineEndpointResponse, Osis.CreatePipelineEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/createPipelineEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisCreatePipelineEndpoint202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPipelineEndpointResponseSchema },
        errorFactory: Osis.CreatePipelineEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Pipeline
   *
   * @remarks
   * Deletes an OpenSearch Ingestion pipeline. For more information, see Deleting Amazon OpenSearch
   * Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.DeletePipelineError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePipeline(
    request: Osis.DeletePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Osis.DeletePipelineError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/deletePipeline/{PipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PipelineName", value: request.pipelineName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Osis.DeletePipelineError,
      },
      options,
    );
  }

  /**
   * Delete Pipeline Endpoint
   *
   * @remarks
   * Deletes a VPC endpoint for an OpenSearch Ingestion pipeline.
   *
   * @returns Success
   *
   * @throws {@link Osis.DeletePipelineEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePipelineEndpoint(
    request: Osis.DeletePipelineEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Osis.DeletePipelineEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/deletePipelineEndpoint/{EndpointId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "EndpointId", value: request.endpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Osis.DeletePipelineEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes a resource-based policy from an OpenSearch Ingestion resource.
   *
   * @returns Success
   *
   * @throws {@link Osis.DeleteResourcePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourcePolicy(
    request: Osis.DeleteResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Osis.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/resourcePolicy/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Osis.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Pipeline
   *
   * @remarks
   * Retrieves information about an OpenSearch Ingestion pipeline.
   *
   * @returns Success
   *
   * @throws {@link Osis.GetPipelineError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipeline(
    request: Osis.GetPipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPipelineResponse, Osis.GetPipelineError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/getPipeline/{PipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PipelineName", value: request.pipelineName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPipelineResponseSchema },
        errorFactory: Osis.GetPipelineError,
      },
      options,
    );
  }

  /**
   * Get Pipeline Blueprint
   *
   * @remarks
   * Retrieves information about a specific blueprint for OpenSearch Ingestion. Blueprints are
   * templates for the configuration needed for a CreatePipeline request. For more information, see
   * Using blueprints to create a pipeline.
   *
   * @returns Success
   *
   * @throws {@link Osis.GetPipelineBlueprintError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipelineBlueprint(
    request: Osis.GetPipelineBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPipelineBlueprintResponse, Osis.GetPipelineBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/getPipelineBlueprint/{BlueprintName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BlueprintName", value: request.blueprintName, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPipelineBlueprintResponseSchema },
        errorFactory: Osis.GetPipelineBlueprintError,
      },
      options,
    );
  }

  /**
   * Get Pipeline Change Progress
   *
   * @remarks
   * Returns progress information for the current change happening on an OpenSearch Ingestion
   * pipeline. Currently, this operation only returns information when a pipeline is being created.
   * For more information, see Tracking the status of pipeline creation.
   *
   * @returns Success
   *
   * @throws {@link Osis.GetPipelineChangeProgressError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipelineChangeProgress(
    request: Osis.GetPipelineChangeProgressRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPipelineChangeProgressResponse, Osis.GetPipelineChangeProgressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/getPipelineChangeProgress/{PipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PipelineName", value: request.pipelineName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPipelineChangeProgressResponseSchema },
        errorFactory: Osis.GetPipelineChangeProgressError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Retrieves the resource-based policy attached to an OpenSearch Ingestion resource.
   *
   * @returns Success
   *
   * @throws {@link Osis.GetResourcePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getResourcePolicy(
    request: Osis.GetResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourcePolicyResponse, Osis.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/resourcePolicy/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourcePolicyResponseSchema },
        errorFactory: Osis.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * List Pipeline Blueprints
   *
   * @remarks
   * Retrieves a list of all available blueprints for Data Prepper. For more information, see Using
   * blueprints to create a pipeline.
   *
   * @returns Success
   *
   * @throws {@link Osis.ListPipelineBlueprintsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelineBlueprints(
    options?: RequestOptions,
  ): ApiPromise<ListPipelineBlueprintsResponse, Osis.ListPipelineBlueprintsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/listPipelineBlueprints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPipelineBlueprintsResponseSchema },
        errorFactory: Osis.ListPipelineBlueprintsError,
      },
      options,
    );
  }

  /**
   * List Pipeline Endpoint Connections
   *
   * @remarks
   * Lists the pipeline endpoints connected to pipelines in your account.
   *
   * @returns Success
   *
   * @throws {@link Osis.ListPipelineEndpointConnectionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelineEndpointConnections(
    request: Osis.ListPipelineEndpointConnectionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPipelineEndpointConnectionsResponse, Osis.ListPipelineEndpointConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/listPipelineEndpointConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPipelineEndpointConnectionsResponseSchema },
        errorFactory: Osis.ListPipelineEndpointConnectionsError,
      },
      options,
    );
  }

  /**
   * List Pipeline Endpoints
   *
   * @remarks
   * Lists all pipeline endpoints in your account.
   *
   * @returns Success
   *
   * @throws {@link Osis.ListPipelineEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelineEndpoints(
    request: Osis.ListPipelineEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPipelineEndpointsResponse, Osis.ListPipelineEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/listPipelineEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPipelineEndpointsResponseSchema },
        errorFactory: Osis.ListPipelineEndpointsError,
      },
      options,
    );
  }

  /**
   * List Pipelines
   *
   * @remarks
   * Lists all OpenSearch Ingestion pipelines in the current Amazon Web Services account and Region.
   * For more information, see Viewing Amazon OpenSearch Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.ListPipelinesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelines(
    request: Osis.ListPipelinesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPipelinesResponse, Osis.ListPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/listPipelines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPipelinesResponseSchema },
        errorFactory: Osis.ListPipelinesError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all resource tags associated with an OpenSearch Ingestion pipeline. For more information,
   * see Tagging Amazon OpenSearch Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Osis.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<OsisListTagsForResourceResponse, Osis.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/listTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arn", value: request.arn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: osisListTagsForResourceResponseSchema },
        errorFactory: Osis.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Attaches a resource-based policy to an OpenSearch Ingestion resource. Resource-based policies
   * grant permissions to principals to perform actions on the resource.
   *
   * @returns Success
   *
   * @throws {@link Osis.PutResourcePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putResourcePolicy(
    request: Osis.PutResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<PutResourcePolicyResponse, Osis.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/resourcePolicy/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisResourcePolicy202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putResourcePolicyResponseSchema },
        errorFactory: Osis.PutResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Revoke Pipeline Endpoint Connections
   *
   * @remarks
   * Revokes pipeline endpoints from specified endpoint IDs.
   *
   * @returns Success
   *
   * @throws {@link Osis.RevokePipelineEndpointConnectionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  revokePipelineEndpointConnections(
    request: Osis.RevokePipelineEndpointConnectionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RevokePipelineEndpointConnectionsResponse, Osis.RevokePipelineEndpointConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/revokePipelineEndpointConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisRevokePipelineEndpointConnections202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: revokePipelineEndpointConnectionsResponseSchema },
        errorFactory: Osis.RevokePipelineEndpointConnectionsError,
      },
      options,
    );
  }

  /**
   * Start Pipeline
   *
   * @remarks
   * Starts an OpenSearch Ingestion pipeline. For more information, see Starting an OpenSearch
   * Ingestion pipeline.
   *
   * @returns Success
   *
   * @throws {@link Osis.StartPipelineError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startPipeline(
    request: Osis.StartPipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<StartPipelineResponse, Osis.StartPipelineError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/startPipeline/{PipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PipelineName", value: request.pipelineName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startPipelineResponseSchema },
        errorFactory: Osis.StartPipelineError,
      },
      options,
    );
  }

  /**
   * Stop Pipeline
   *
   * @remarks
   * Stops an OpenSearch Ingestion pipeline. For more information, see Stopping an OpenSearch
   * Ingestion pipeline.
   *
   * @returns Success
   *
   * @throws {@link Osis.StopPipelineError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopPipeline(
    request: Osis.StopPipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<StopPipelineResponse, Osis.StopPipelineError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/stopPipeline/{PipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PipelineName", value: request.pipelineName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopPipelineResponseSchema },
        errorFactory: Osis.StopPipelineError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Tags an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch
   * Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.TagResource2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource2(
    request: Osis.TagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Osis.TagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/tagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arn", value: request.arn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisTagResource202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Osis.TagResource2Error,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from an OpenSearch Ingestion pipeline. For more information, see
   * Tagging Amazon OpenSearch Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.UntagResource2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource2(
    request: Osis.UntagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Osis.UntagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/untagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arn", value: request.arn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisUntagResource202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Osis.UntagResource2Error,
      },
      options,
    );
  }

  /**
   * Update Pipeline
   *
   * @remarks
   * Updates an OpenSearch Ingestion pipeline. For more information, see Updating Amazon OpenSearch
   * Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.UpdatePipelineError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePipeline(
    request: Osis.UpdatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePipelineResponse, Osis.UpdatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/updatePipeline/{PipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PipelineName", value: request.pipelineName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisUpdatePipeline202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePipelineResponseSchema },
        errorFactory: Osis.UpdatePipelineError,
      },
      options,
    );
  }

  /**
   * Validate Pipeline
   *
   * @remarks
   * Checks whether an OpenSearch Ingestion pipeline configuration is valid prior to creation. For
   * more information, see Creating Amazon OpenSearch Ingestion pipelines.
   *
   * @returns Success
   *
   * @throws {@link Osis.ValidatePipelineError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  validatePipeline(
    request: Osis.ValidatePipelineRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ValidatePipelineResponse, Osis.ValidatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/2022-01-01/osis/validatePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => osisValidatePipeline202211RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: validatePipelineResponseSchema },
        errorFactory: Osis.ValidatePipelineError,
      },
      options,
    );
  }
}

export namespace Osis {
  export type CreatePipelineRequest = {
    body?: OsisCreatePipeline202211Request;
  };

  export class CreatePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePipelineError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type CreatePipelineEndpointRequest = {
    body?: OsisCreatePipelineEndpoint202211Request;
  };

  export class CreatePipelineEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePipelineEndpointError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type DeletePipelineRequest = {
    /** The name of the pipeline to delete. */
    pipelineName: string;
  };

  export class DeletePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisConflictException", OsisConflictException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePipelineError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisConflictException",
        decode: { kind: "json", schema: osisConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type DeletePipelineEndpointRequest = {
    /** The unique identifier of the pipeline endpoint to delete. */
    endpointId: string;
  };

  export class DeletePipelineEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePipelineEndpointError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type DeleteResourcePolicyRequest = {
    /** The Amazon Resource Name (ARN) of the resource from which to delete the policy. */
    resourceArn: string;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type GetPipelineRequest = {
    /** The name of the pipeline. */
    pipelineName: string;
  };

  export class GetPipelineError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type GetPipelineBlueprintRequest = {
    /** The name of the blueprint to retrieve. */
    blueprintName: string;
    /** The format format of the blueprint to retrieve. */
    format?: string;
  };

  export class GetPipelineBlueprintError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineBlueprintError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type GetPipelineChangeProgressRequest = {
    /** The name of the pipeline. */
    pipelineName: string;
  };

  export class GetPipelineChangeProgressError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineChangeProgressError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type GetResourcePolicyRequest = {
    /** The Amazon Resource Name (ARN) of the resource for which to retrieve the policy. */
    resourceArn: string;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export class ListPipelineBlueprintsError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisInvalidPaginationTokenException", OsisInvalidPaginationTokenException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelineBlueprintsError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 400,
        kind: "osisInvalidPaginationTokenException",
        decode: { kind: "json", schema: osisInvalidPaginationTokenExceptionSchema },
      },
    ];
  }

  export type ListPipelineEndpointConnectionsRequest = {
    /** The maximum number of pipeline endpoint connections to return in the response. */
    maxResults?: number;
    /**
     * If your initial ListPipelineEndpointConnections operation returns a nextToken, you can
     * include the returned nextToken in subsequent ListPipelineEndpointConnections operations,
     * which returns results in the next page.
     */
    nextToken?: string;
  };

  export class ListPipelineEndpointConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelineEndpointConnectionsError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type ListPipelineEndpointsRequest = {
    /** The maximum number of pipeline endpoints to return in the response. */
    maxResults?: number;
    /**
     * If your initial ListPipelineEndpoints operation returns a NextToken, you can include the
     * returned NextToken in subsequent ListPipelineEndpoints operations, which returns results in
     * the next page.
     */
    nextToken?: string;
  };

  export class ListPipelineEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelineEndpointsError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type ListPipelinesRequest = {
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListPipelines operation returns a nextToken, you can include the returned
     * nextToken in subsequent ListPipelines operations, which returns results in the next page.
     */
    nextToken?: string;
  };

  export class ListPipelinesError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisInvalidPaginationTokenException", OsisInvalidPaginationTokenException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelinesError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 400,
        kind: "osisInvalidPaginationTokenException",
        decode: { kind: "json", schema: osisInvalidPaginationTokenExceptionSchema },
      },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    /** The Amazon Resource Name (ARN) of the pipeline to retrieve tags for. */
    arn: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type PutResourcePolicyRequest = {
    /** The Amazon Resource Name (ARN) of the resource to attach the policy to. */
    resourceArn: string;
    body?: OsisResourcePolicy202211Request;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type RevokePipelineEndpointConnectionsRequest = {
    body?: OsisRevokePipelineEndpointConnections202211Request;
  };

  export class RevokePipelineEndpointConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokePipelineEndpointConnectionsError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type StartPipelineRequest = {
    /** The name of the pipeline to start. */
    pipelineName: string;
  };

  export class StartPipelineError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisConflictException", OsisConflictException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartPipelineError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisConflictException",
        decode: { kind: "json", schema: osisConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type StopPipelineRequest = {
    /** The name of the pipeline to stop. */
    pipelineName: string;
  };

  export class StopPipelineError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisConflictException", OsisConflictException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopPipelineError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisConflictException",
        decode: { kind: "json", schema: osisConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type TagResource2Request = {
    /** The Amazon Resource Name (ARN) of the pipeline to tag. */
    arn: string;
    body?: OsisTagResource202211Request;
  };

  export class TagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource2Error> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type UntagResource2Request = {
    /** The Amazon Resource Name (ARN) of the pipeline to remove tags from. */
    arn: string;
    body?: OsisUntagResource202211Request;
  };

  export class UntagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource2Error> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type UpdatePipelineRequest = {
    /** The name of the pipeline to update. */
    pipelineName: string;
    body?: OsisUpdatePipeline202211Request;
  };

  export class UpdatePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisConflictException", OsisConflictException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePipelineError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisConflictException",
        decode: { kind: "json", schema: osisConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 404,
        kind: "osisResourceNotFoundException",
        decode: { kind: "json", schema: osisResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }

  export type ValidatePipelineRequest = {
    body?: OsisValidatePipeline202211Request;
  };

  export class ValidatePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidatePipelineError> = [
      {
        on: 403,
        kind: "osisAccessDeniedException",
        decode: { kind: "json", schema: osisAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "osisDisabledOperationException",
        decode: { kind: "json", schema: osisDisabledOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "osisInternalException",
        decode: { kind: "json", schema: osisInternalExceptionSchema },
      },
      {
        on: 400,
        kind: "osisValidationException",
        decode: { kind: "json", schema: osisValidationExceptionSchema },
      },
    ];
  }
}

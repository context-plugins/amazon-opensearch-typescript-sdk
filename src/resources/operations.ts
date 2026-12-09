import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  acceptInboundConnectionResponseSchema,
  type AcceptInboundConnectionResponse,
} from "../models/accept-inbound-connection-response.js";
import {
  acceptInboundCrossClusterSearchConnectionResponseSchema,
  type AcceptInboundCrossClusterSearchConnectionResponse,
} from "../models/accept-inbound-cross-cluster-search-connection-response.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  actionListDomainMaintenancesSchema,
  type ActionListDomainMaintenances,
} from "../models/action-list-domain-maintenances.js";
import {
  attachDataSourceResponseSchema,
  type AttachDataSourceResponse,
} from "../models/attach-data-source-response.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  dependencyFailureExceptionSchema,
  type DependencyFailureException,
} from "../models/dependency-failure-exception.js";
import {
  describeDataSourceAttachmentResponseSchema,
  type DescribeDataSourceAttachmentResponse,
} from "../models/describe-data-source-attachment-response.js";
import {
  describeDomainHealthResponseSchema,
  type DescribeDomainHealthResponse,
} from "../models/describe-domain-health-response.js";
import {
  describeDomainNodesResponseSchema,
  type DescribeDomainNodesResponse,
} from "../models/describe-domain-nodes-response.js";
import {
  describeDryRunProgressResponseSchema,
  type DescribeDryRunProgressResponse,
} from "../models/describe-dry-run-progress-response.js";
import {
  detachDataSourceResponseSchema,
  type DetachDataSourceResponse,
} from "../models/detach-data-source-response.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  esDomainClone201511RequestSchema,
  type EsDomainClone201511Request,
} from "../models/es-domain-clone201511-request.js";
import {
  esGetPackageVersionHistoryResponseSchema,
  type EsGetPackageVersionHistoryResponse,
} from "../models/es-get-package-version-history-response.js";
import {
  getDomainMaintenanceStatusResponseSchema,
  type GetDomainMaintenanceStatusResponse,
} from "../models/get-domain-maintenance-status-response.js";
import {
  getPackageVersionHistoryResponseSchema,
  type GetPackageVersionHistoryResponse,
} from "../models/get-package-version-history-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  listDataSourceAttachmentsResponseSchema,
  type ListDataSourceAttachmentsResponse,
} from "../models/list-data-source-attachments-response.js";
import {
  listDomainMaintenancesResponseSchema,
  type ListDomainMaintenancesResponse,
} from "../models/list-domain-maintenances-response.js";
import {
  listScheduledActionsResponseSchema,
  type ListScheduledActionsResponse,
} from "../models/list-scheduled-actions-response.js";
import {
  opensearchApplicationAttachDataSource202111RequestSchema,
  type OpensearchApplicationAttachDataSource202111Request,
} from "../models/opensearch-application-attach-data-source202111-request.js";
import {
  opensearchApplicationDescribeDataSourceAttachment202111RequestSchema,
  type OpensearchApplicationDescribeDataSourceAttachment202111Request,
} from "../models/opensearch-application-describe-data-source-attachment202111-request.js";
import {
  opensearchApplicationDetachDataSource202111RequestSchema,
  type OpensearchApplicationDetachDataSource202111Request,
} from "../models/opensearch-application-detach-data-source202111-request.js";
import {
  opensearchApplicationListDataSourceAttachments202111RequestSchema,
  type OpensearchApplicationListDataSourceAttachments202111Request,
} from "../models/opensearch-application-list-data-source-attachments202111-request.js";
import {
  opensearchDomainClone202111RequestSchema,
  type OpensearchDomainClone202111Request,
} from "../models/opensearch-domain-clone202111-request.js";
import {
  opensearchDomainDomainMaintenance202111RequestSchema,
  type OpensearchDomainDomainMaintenance202111Request,
} from "../models/opensearch-domain-domain-maintenance202111-request.js";
import {
  opensearchDomainScheduledActionUpdate202111RequestSchema,
  type OpensearchDomainScheduledActionUpdate202111Request,
} from "../models/opensearch-domain-scheduled-action-update202111-request.js";
import {
  osisAccessDeniedExceptionSchema,
  type OsisAccessDeniedException,
} from "../models/osis-access-denied-exception.js";
import {
  osisDisabledOperationExceptionSchema,
  type OsisDisabledOperationException,
} from "../models/osis-disabled-operation-exception.js";
import {
  osisInternalExceptionSchema,
  type OsisInternalException,
} from "../models/osis-internal-exception.js";
import {
  osisResourceNotFoundExceptionSchema,
  type OsisResourceNotFoundException,
} from "../models/osis-resource-not-found-exception.js";
import {
  osisTagResource202211RequestSchema,
  type OsisTagResource202211Request,
} from "../models/osis-tag-resource202211-request.js";
import {
  osisUntagResource202211RequestSchema,
  type OsisUntagResource202211Request,
} from "../models/osis-untag-resource202211-request.js";
import {
  osisValidationExceptionSchema,
  type OsisValidationException,
} from "../models/osis-validation-exception.js";
import {
  rejectInboundConnectionResponseSchema,
  type RejectInboundConnectionResponse,
} from "../models/reject-inbound-connection-response.js";
import {
  rejectInboundCrossClusterSearchConnectionResponseSchema,
  type RejectInboundCrossClusterSearchConnectionResponse,
} from "../models/reject-inbound-cross-cluster-search-connection-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startDomainMaintenanceResponseSchema,
  type StartDomainMaintenanceResponse,
} from "../models/start-domain-maintenance-response.js";
import {
  statusListDomainMaintenancesSchema,
  type StatusListDomainMaintenances,
} from "../models/status-list-domain-maintenances.js";
import { updateCloneResponseSchema, type UpdateCloneResponse } from "../models/update-clone-response.js";
import {
  updateScheduledActionResponseSchema,
  type UpdateScheduledActionResponse,
} from "../models/update-scheduled-action-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetAmazonOpenSearchServiceOperationsApiSchema,
  type XAmzTargetAmazonOpenSearchServiceOperationsApi,
} from "../models/xamz-target-amazon-open-search-service-operations-api.js";
import {
  xAmzTargetBatchGetVpcEndpointSchema,
  type XAmzTargetBatchGetVpcEndpoint,
} from "../models/xamz-target-batch-get-vpc-endpoint.js";
import {
  xAmzTargetGetAccountSettingsSchema,
  type XAmzTargetGetAccountSettings,
} from "../models/xamz-target-get-account-settings.js";
import {
  xAmzTargetGetPoliciesStatsSchema,
  type XAmzTargetGetPoliciesStats,
} from "../models/xamz-target-get-policies-stats.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateAccountSettingsSchema,
  type XAmzTargetUpdateAccountSettings,
} from "../models/xamz-target-update-account-settings.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Inbound Connection
   *
   * @remarks
   * Allows the destination Amazon OpenSearch Service domain owner to accept an inbound
   * cross-cluster search connection request. For more information, see Cross-cluster search for
   * Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcceptInboundConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptInboundConnection(
    request: Operations.AcceptInboundConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<AcceptInboundConnectionResponse, Operations.AcceptInboundConnectionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/cc/inboundConnection/{ConnectionId}/accept",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: acceptInboundConnectionResponseSchema },
        errorFactory: Operations.AcceptInboundConnectionError,
      },
      options,
    );
  }

  /**
   * Accept Inbound Cross Cluster Search Connection
   *
   * @remarks
   * Allows the destination domain owner to accept an inbound cross-cluster search connection
   * request.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcceptInboundCrossClusterSearchConnection2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptInboundCrossClusterSearchConnection2(
    request: Operations.AcceptInboundCrossClusterSearchConnection2Request,
    options?: RequestOptions,
  ): ApiPromise<
    AcceptInboundCrossClusterSearchConnectionResponse,
    Operations.AcceptInboundCrossClusterSearchConnection2Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}/accept",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "CrossClusterSearchConnectionId",
            value: request.crossClusterSearchConnectionId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: acceptInboundCrossClusterSearchConnectionResponseSchema },
        errorFactory: Operations.AcceptInboundCrossClusterSearchConnection2Error,
      },
      options,
    );
  }

  /**
   * Attach Data Source
   *
   * @remarks
   * Attaches a data source to an OpenSearch application. The data source must be an Amazon
   * OpenSearch Service domain. If both the application and the data source are active, the
   * attachment completes immediately with a status of ATTACHED. Otherwise, the operation returns
   * PENDING and completes the attachment automatically once both become active. If the attachment
   * cannot be completed, its status becomes FAILED. This operation is idempotent: If the data
   * source is already attached or pending, the operation returns the existing attachment.
   *
   * @returns Success
   *
   * @throws {@link Operations.AttachDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachDataSource(
    request: Operations.AttachDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<AttachDataSourceResponse, Operations.AttachDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{id}/attachDataSource",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchApplicationAttachDataSource202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: attachDataSourceResponseSchema },
        errorFactory: Operations.AttachDataSourceError,
      },
      options,
    );
  }

  /**
   * Batch Get Effective Lifecycle Policy
   *
   * @remarks
   * Returns a list of successful and failed retrievals for the OpenSearch Serverless indexes. For
   * more information, see Viewing data lifecycle policies.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetEffectiveLifecyclePolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetEffectiveLifecyclePolicy(
    request: Operations.BatchGetEffectiveLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchGetEffectiveLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetEffectiveLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonOpenSearchServiceOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchGetEffectiveLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Batch Get Vpc Endpoint
   *
   * @remarks
   * Returns attributes for one or more VPC endpoints associated with the current account. For more
   * information, see Access Amazon OpenSearch Serverless using an interface endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetVpcEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetVpcEndpoint(
    request: Operations.BatchGetVpcEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchGetVpcEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetVpcEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchGetVpcEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchGetVpcEndpointError,
      },
      options,
    );
  }

  /**
   * Describe Data Source Attachment
   *
   * @remarks
   * Returns the current status and details of a specific data source attachment for an OpenSearch
   * application. Throws a ResourceNotFoundException if no attachment record exists for the
   * specified application and data source combination.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDataSourceAttachmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDataSourceAttachment(
    request: Operations.DescribeDataSourceAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDataSourceAttachmentResponse, Operations.DescribeDataSourceAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{id}/describeDataSourceAttachment",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => opensearchApplicationDescribeDataSourceAttachment202111RequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: describeDataSourceAttachmentResponseSchema },
        errorFactory: Operations.DescribeDataSourceAttachmentError,
      },
      options,
    );
  }

  /**
   * Describe Domain Health
   *
   * @remarks
   * Returns information about domain and node health, the standby Availability Zone, number of
   * nodes per Availability Zone, and shard count per node.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDomainHealthError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainHealth(
    request: Operations.DescribeDomainHealthRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainHealthResponse, Operations.DescribeDomainHealthError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/health",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainHealthResponseSchema },
        errorFactory: Operations.DescribeDomainHealthError,
      },
      options,
    );
  }

  /**
   * Describe Domain Nodes
   *
   * @remarks
   * Returns information about domain and nodes, including data nodes, master nodes, ultrawarm
   * nodes, Availability Zone(s), standby nodes, node configurations, and node states.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDomainNodesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainNodes(
    request: Operations.DescribeDomainNodesRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainNodesResponse, Operations.DescribeDomainNodesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/nodes",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainNodesResponseSchema },
        errorFactory: Operations.DescribeDomainNodesError,
      },
      options,
    );
  }

  /**
   * Describe Dry Run Progress
   *
   * @remarks
   * Describes the progress of a pre-update dry run analysis on an Amazon OpenSearch Service domain.
   * For more information, see Determining whether a change will cause a blue/green deployment.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDryRunProgressError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDryRunProgress(
    request: Operations.DescribeDryRunProgressRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDryRunProgressResponse, Operations.DescribeDryRunProgressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/dryRun",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "dryRunId", value: request.dryRunId, schema: s.optional(s.string()) },
          { name: "loadDryRunConfig", value: request.loadDryRunConfig, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDryRunProgressResponseSchema },
        errorFactory: Operations.DescribeDryRunProgressError,
      },
      options,
    );
  }

  /**
   * Detach Data Source
   *
   * @remarks
   * Removes a data source from an OpenSearch application. The application must be in the ACTIVE
   * state. This operation removes the data source saved object from the application and deletes the
   * attachment record. Throws a ConflictException if the specified data source has a PENDING
   * attachment, and a ResourceNotFoundException if the data source is not currently attached to the
   * application.
   *
   * @returns Success
   *
   * @throws {@link Operations.DetachDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachDataSource(
    request: Operations.DetachDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DetachDataSourceResponse, Operations.DetachDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{id}/detachDataSource",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchApplicationDetachDataSource202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: detachDataSourceResponseSchema },
        errorFactory: Operations.DetachDataSourceError,
      },
      options,
    );
  }

  /**
   * Get Account Settings
   *
   * @remarks
   * Returns account-level settings related to OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAccountSettings(
    request: Operations.GetAccountSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccountSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAccountSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAccountSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccountSettingsError,
      },
      options,
    );
  }

  /**
   * Get Domain Maintenance Status
   *
   * @remarks
   * The status of the maintenance action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDomainMaintenanceStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDomainMaintenanceStatus(
    request: Operations.GetDomainMaintenanceStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainMaintenanceStatusResponse, Operations.GetDomainMaintenanceStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/domainMaintenance",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "maintenanceId", value: request.maintenanceId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDomainMaintenanceStatusResponseSchema },
        errorFactory: Operations.GetDomainMaintenanceStatusError,
      },
      options,
    );
  }

  /**
   * Get Package Version History
   *
   * @remarks
   * Returns a list of Amazon OpenSearch Service package versions, along with their creation time,
   * commit message, and plugin properties (if the package is a zip plugin package). For more
   * information, see Custom packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPackageVersionHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPackageVersionHistory(
    request: Operations.GetPackageVersionHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPackageVersionHistoryResponse, Operations.GetPackageVersionHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/{PackageID}/history",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPackageVersionHistoryResponseSchema },
        errorFactory: Operations.GetPackageVersionHistoryError,
      },
      options,
    );
  }

  /**
   * Get Package Version History
   *
   * @remarks
   * Returns a list of versions of the package, along with their creation time and commit message.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPackageVersionHistory1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPackageVersionHistory1(
    request: Operations.GetPackageVersionHistory1Request,
    options?: RequestOptions,
  ): ApiPromise<EsGetPackageVersionHistoryResponse, Operations.GetPackageVersionHistory1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/packages/{PackageID}/history",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esGetPackageVersionHistoryResponseSchema },
        errorFactory: Operations.GetPackageVersionHistory1Error,
      },
      options,
    );
  }

  /**
   * Get Policies Stats
   *
   * @remarks
   * Returns statistical information about your OpenSearch Serverless access policies, security
   * configurations, and security policies.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPoliciesStatsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPoliciesStats(
    request: Operations.GetPoliciesStatsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPoliciesStatsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPoliciesStats"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPoliciesStatsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPoliciesStatsError,
      },
      options,
    );
  }

  /**
   * List Data Source Attachments
   *
   * @remarks
   * Returns a paginated list of all data source attachments for an OpenSearch application,
   * including attachments in all states (PENDING, ATTACHED, and FAILED).
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDataSourceAttachmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDataSourceAttachments(
    request: Operations.ListDataSourceAttachmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSourceAttachmentsResponse, Operations.ListDataSourceAttachmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{id}/listDataSourceAttachments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchApplicationListDataSourceAttachments202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataSourceAttachmentsResponseSchema },
        errorFactory: Operations.ListDataSourceAttachmentsError,
      },
      options,
    );
  }

  /**
   * List Domain Maintenances
   *
   * @remarks
   * A list of maintenance actions for the domain.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDomainMaintenancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainMaintenances(
    request: Operations.ListDomainMaintenancesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDomainMaintenancesResponse, Operations.ListDomainMaintenancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/domainMaintenances",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          {
            name: "action",
            value: request.action,
            schema: s.optional(s.lazy(() => actionListDomainMaintenancesSchema)),
          },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListDomainMaintenancesSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainMaintenancesResponseSchema },
        errorFactory: Operations.ListDomainMaintenancesError,
      },
      options,
    );
  }

  /**
   * List Scheduled Actions
   *
   * @remarks
   * Retrieves a list of configuration changes that are scheduled for a domain. These changes can be
   * service software updates or blue/green Auto-Tune enhancements.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListScheduledActionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listScheduledActions(
    request: Operations.ListScheduledActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListScheduledActionsResponse, Operations.ListScheduledActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/scheduledActions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listScheduledActionsResponseSchema },
        errorFactory: Operations.ListScheduledActionsError,
      },
      options,
    );
  }

  /**
   * Reject Inbound Connection
   *
   * @remarks
   * Allows the remote Amazon OpenSearch Service domain owner to reject an inbound cross-cluster
   * connection request.
   *
   * @returns Success
   *
   * @throws {@link Operations.RejectInboundConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectInboundConnection(
    request: Operations.RejectInboundConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<RejectInboundConnectionResponse, Operations.RejectInboundConnectionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/cc/inboundConnection/{ConnectionId}/reject",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rejectInboundConnectionResponseSchema },
        errorFactory: Operations.RejectInboundConnectionError,
      },
      options,
    );
  }

  /**
   * Reject Inbound Cross Cluster Search Connection
   *
   * @remarks
   * Allows the destination domain owner to reject an inbound cross-cluster search connection
   * request.
   *
   * @returns Success
   *
   * @throws {@link Operations.RejectInboundCrossClusterSearchConnection2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectInboundCrossClusterSearchConnection2(
    request: Operations.RejectInboundCrossClusterSearchConnection2Request,
    options?: RequestOptions,
  ): ApiPromise<
    RejectInboundCrossClusterSearchConnectionResponse,
    Operations.RejectInboundCrossClusterSearchConnection2Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}/reject",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "CrossClusterSearchConnectionId",
            value: request.crossClusterSearchConnectionId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rejectInboundCrossClusterSearchConnectionResponseSchema },
        errorFactory: Operations.RejectInboundCrossClusterSearchConnection2Error,
      },
      options,
    );
  }

  /**
   * Start Domain Maintenance
   *
   * @remarks
   * Starts the node maintenance process on the data node. These processes can include a node
   * reboot, an Opensearch or Elasticsearch process restart, or a Dashboard or Kibana restart.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartDomainMaintenanceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDomainMaintenance(
    request: Operations.StartDomainMaintenanceRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDomainMaintenanceResponse, Operations.StartDomainMaintenanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/domainMaintenance",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainDomainMaintenance202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDomainMaintenanceResponseSchema },
        errorFactory: Operations.StartDomainMaintenanceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates tags with an OpenSearch Serverless resource. For more information, see Tagging
   * Amazon OpenSearch Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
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
   * @throws {@link Operations.TagResourceAmazonOpenSearchServiceOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResourceAmazonOpenSearchServiceOperationsApi(
    request: Operations.TagResourceAmazonOpenSearchServiceOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResourceAmazonOpenSearchServiceOperationsApiError> {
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
        errorFactory: Operations.TagResourceAmazonOpenSearchServiceOperationsApiError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes a tag or set of tags from an OpenSearch Serverless resource. For more information, see
   * Tagging Amazon OpenSearch Serverless collections.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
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
   * @throws {@link Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResourceAmazonOpenSearchServiceOperationsApi(
    request: Operations.UntagResourceAmazonOpenSearchServiceOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError> {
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
        errorFactory: Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError,
      },
      options,
    );
  }

  /**
   * Update Account Settings
   *
   * @remarks
   * Update the OpenSearch Serverless settings for the current Amazon Web Services account. For more
   * information, see Managing capacity limits for Amazon OpenSearch Serverless.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAccountSettingsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAccountSettings(
    request: Operations.UpdateAccountSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateAccountSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAccountSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateAccountSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateAccountSettingsError,
      },
      options,
    );
  }

  /**
   * Update Clone
   *
   * @remarks
   * Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a
   * percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back
   * to the primary cluster, or to change the retention period. Specify exactly one of
   * TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCloneError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateClone(
    request: Operations.UpdateCloneRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCloneResponse, Operations.UpdateCloneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/clone",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainClone202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCloneResponseSchema },
        errorFactory: Operations.UpdateCloneError,
      },
      options,
    );
  }

  /**
   * Update Clone
   *
   * @remarks
   * Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a
   * percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back
   * to the primary cluster, or to change the retention period. Specify exactly one of
   * TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateClone1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateClone1(
    request: Operations.UpdateClone1Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateCloneResponse, Operations.UpdateClone1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/clone",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomainClone201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCloneResponseSchema },
        errorFactory: Operations.UpdateClone1Error,
      },
      options,
    );
  }

  /**
   * Update Scheduled Action
   *
   * @remarks
   * Reschedules a planned domain configuration change for a later time. This change can be a
   * scheduled service software update or a blue/green Auto-Tune enhancement.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateScheduledActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateScheduledAction(
    request: Operations.UpdateScheduledActionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateScheduledActionResponse, Operations.UpdateScheduledActionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/scheduledAction/update",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainScheduledActionUpdate202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateScheduledActionResponseSchema },
        errorFactory: Operations.UpdateScheduledActionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcceptInboundConnectionRequest = {
    /** The ID of the inbound connection to accept. */
    connectionId: string;
  };

  export class AcceptInboundConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<AcceptInboundConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type AcceptInboundCrossClusterSearchConnection2Request = {
    /** The id of the inbound connection that you want to accept. */
    crossClusterSearchConnectionId: string;
  };

  export class AcceptInboundCrossClusterSearchConnection2Error extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<AcceptInboundCrossClusterSearchConnection2Error> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type AttachDataSourceRequest = {
    /**
     * The unique identifier or name of the OpenSearch application to attach the data source to.
     * This is the same identifier used with UpdateApplication, GetApplication, and
     * DeleteApplication.
     */
    id: string;
    body?: OpensearchApplicationAttachDataSource202111Request;
  };

  export class AttachDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachDataSourceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type BatchGetEffectiveLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceOperationsApi;
  };

  export class BatchGetEffectiveLifecyclePolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetEffectiveLifecyclePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetVpcEndpointRequestParams = {
    xAmzTarget: XAmzTargetBatchGetVpcEndpoint;
  };

  export class BatchGetVpcEndpointError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetVpcEndpointError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDataSourceAttachmentRequest = {
    /** The unique identifier or name of the OpenSearch application. */
    id: string;
    body?: OpensearchApplicationDescribeDataSourceAttachment202111Request;
  };

  export class DescribeDataSourceAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDataSourceAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeDomainHealthRequest = {
    /** The name of the domain. */
    domainName: string;
  };

  export class DescribeDomainHealthError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainHealthError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeDomainNodesRequest = {
    /** The name of the domain. */
    domainName: string;
  };

  export class DescribeDomainNodesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"dependencyFailureException", DependencyFailureException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainNodesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 424,
        kind: "dependencyFailureException",
        decode: { kind: "json", schema: dependencyFailureExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeDryRunProgressRequest = {
    /** The name of the domain. */
    domainName: string;
    /** The unique identifier of the dry run. */
    dryRunId?: string;
    /**
     * Whether to include the configuration of the dry run in the response. The configuration
     * specifies the updates that you're planning to make on the domain.
     */
    loadDryRunConfig?: boolean;
  };

  export class DescribeDryRunProgressError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDryRunProgressError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DetachDataSourceRequest = {
    /**
     * The unique identifier or name of the OpenSearch application to detach the data source from.
     */
    id: string;
    body?: OpensearchApplicationDetachDataSource202111Request;
  };

  export class DetachDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachDataSourceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetAccountSettingsRequest = {
    xAmzTarget: XAmzTargetGetAccountSettings;
  };

  export class GetAccountSettingsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountSettingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDomainMaintenanceStatusRequest = {
    /** The name of the domain. */
    domainName: string;
    /** The request ID of the maintenance action. */
    maintenanceId: string;
  };

  export class GetDomainMaintenanceStatusError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainMaintenanceStatusError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetPackageVersionHistoryRequest = {
    /** The unique identifier of the package. */
    packageId: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial GetPackageVersionHistory operation returns a nextToken, you can include the
     * returned nextToken in subsequent GetPackageVersionHistory operations, which returns results
     * in the next page.
     */
    nextToken?: string;
  };

  export class GetPackageVersionHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPackageVersionHistoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetPackageVersionHistory1Request = {
    /** Returns an audit history of versions of the package. */
    packageId: string;
    /** Limits results to a maximum number of versions. */
    maxResults?: number;
    /**
     * Used for pagination. Only necessary if a previous API call includes a non-null NextToken
     * value. If provided, returns results for the next page.
     */
    nextToken?: string;
  };

  export class GetPackageVersionHistory1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPackageVersionHistory1Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetPoliciesStatsRequest = {
    xAmzTarget: XAmzTargetGetPoliciesStats;
  };

  export class GetPoliciesStatsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPoliciesStatsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListDataSourceAttachmentsRequest = {
    /** The unique identifier or name of the OpenSearch application to list attachments for. */
    id: string;
    body?: OpensearchApplicationListDataSourceAttachments202111Request;
  };

  export class ListDataSourceAttachmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSourceAttachmentsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDomainMaintenancesRequest = {
    /** The name of the domain. */
    domainName: string;
    /** The name of the action. */
    action?: ActionListDomainMaintenances;
    /** The status of the action. */
    status?: StatusListDomainMaintenances;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListDomainMaintenances operation returns a nextToken, include the returned
     * nextToken in subsequent ListDomainMaintenances operations, which returns results in the next
     * page.
     */
    nextToken?: string;
  };

  export class ListDomainMaintenancesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainMaintenancesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListScheduledActionsRequest = {
    /** The name of the domain. */
    domainName: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListScheduledActions operation returns a nextToken, you can include the
     * returned nextToken in subsequent ListScheduledActions operations, which returns results in
     * the next page.
     */
    nextToken?: string;
  };

  export class ListScheduledActionsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListScheduledActionsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type RejectInboundConnectionRequest = {
    /** The unique identifier of the inbound connection to reject. */
    connectionId: string;
  };

  export class RejectInboundConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<RejectInboundConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type RejectInboundCrossClusterSearchConnection2Request = {
    /** The id of the inbound connection that you want to reject. */
    crossClusterSearchConnectionId: string;
  };

  export class RejectInboundCrossClusterSearchConnection2Error extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<RejectInboundCrossClusterSearchConnection2Error> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type StartDomainMaintenanceRequest = {
    /** The name of the domain. */
    domainName: string;
    body?: OpensearchDomainDomainMaintenance202111Request;
  };

  export class StartDomainMaintenanceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDomainMaintenanceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceAmazonOpenSearchServiceOperationsApiRequest = {
    /** The Amazon Resource Name (ARN) of the pipeline to tag. */
    arn: string;
    body?: OsisTagResource202211Request;
  };

  export class TagResourceAmazonOpenSearchServiceOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAmazonOpenSearchServiceOperationsApiError> = [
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

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceAmazonOpenSearchServiceOperationsApiRequest = {
    /** The Amazon Resource Name (ARN) of the pipeline to remove tags from. */
    arn: string;
    body?: OsisUntagResource202211Request;
  };

  export class UntagResourceAmazonOpenSearchServiceOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"osisAccessDeniedException", OsisAccessDeniedException>
      | Declared<"osisDisabledOperationException", OsisDisabledOperationException>
      | Declared<"osisInternalException", OsisInternalException>
      | Declared<"osisResourceNotFoundException", OsisResourceNotFoundException>
      | Declared<"osisValidationException", OsisValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAmazonOpenSearchServiceOperationsApiError> = [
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

  export type UpdateAccountSettingsRequestParams = {
    xAmzTarget: XAmzTargetUpdateAccountSettings;
  };

  export class UpdateAccountSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccountSettingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCloneRequest = {
    /** The name of the domain that has a cloned blue/green upgrade in progress. */
    domainName: string;
    body?: OpensearchDomainClone202111Request;
  };

  export class UpdateCloneError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCloneError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type UpdateClone1Request = {
    /** The name of the domain that has a cloned blue/green upgrade in progress. */
    domainName: string;
    body?: EsDomainClone201511Request;
  };

  export class UpdateClone1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateClone1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type UpdateScheduledActionRequest = {
    /** The name of the domain to reschedule an action for. */
    domainName: string;
    body?: OpensearchDomainScheduledActionUpdate202111Request;
  };

  export class UpdateScheduledActionError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScheduledActionError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }
}

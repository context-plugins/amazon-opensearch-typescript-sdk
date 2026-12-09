import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  addDirectQueryDataSourceResponseSchema,
  type AddDirectQueryDataSourceResponse,
} from "../models/add-direct-query-data-source-response.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import {
  cancelServiceSoftwareUpdateResponseSchema,
  type CancelServiceSoftwareUpdateResponse,
} from "../models/cancel-service-software-update-response.js";
import {
  compareDomainConfigurationResponseSchema,
  type CompareDomainConfigurationResponse,
} from "../models/compare-domain-configuration-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createApplicationResponseSchema,
  type CreateApplicationResponse,
} from "../models/create-application-response.js";
import { createDomainResponseSchema, type CreateDomainResponse } from "../models/create-domain-response.js";
import {
  createOutboundConnectionResponseSchema,
  type CreateOutboundConnectionResponse,
} from "../models/create-outbound-connection-response.js";
import {
  createVpcEndpointResponseSchema,
  type CreateVpcEndpointResponse,
} from "../models/create-vpc-endpoint-response.js";
import { deleteDomainResponseSchema, type DeleteDomainResponse } from "../models/delete-domain-response.js";
import {
  deleteInboundConnectionResponseSchema,
  type DeleteInboundConnectionResponse,
} from "../models/delete-inbound-connection-response.js";
import {
  deleteOutboundConnectionResponseSchema,
  type DeleteOutboundConnectionResponse,
} from "../models/delete-outbound-connection-response.js";
import {
  deleteVpcEndpointResponseSchema,
  type DeleteVpcEndpointResponse,
} from "../models/delete-vpc-endpoint-response.js";
import {
  describeDomainResponseSchema,
  type DescribeDomainResponse,
} from "../models/describe-domain-response.js";
import {
  describeDomainsResponseSchema,
  type DescribeDomainsResponse,
} from "../models/describe-domains-response.js";
import {
  describeInboundConnectionsResponseSchema,
  type DescribeInboundConnectionsResponse,
} from "../models/describe-inbound-connections-response.js";
import {
  describeInsightDetailsResponseSchema,
  type DescribeInsightDetailsResponse,
} from "../models/describe-insight-details-response.js";
import {
  describeInstanceTypeLimitsResponseSchema,
  type DescribeInstanceTypeLimitsResponse,
} from "../models/describe-instance-type-limits-response.js";
import {
  describeOutboundConnectionsResponseSchema,
  type DescribeOutboundConnectionsResponse,
} from "../models/describe-outbound-connections-response.js";
import {
  describeReservedInstanceOfferingsResponseSchema,
  type DescribeReservedInstanceOfferingsResponse,
} from "../models/describe-reserved-instance-offerings-response.js";
import {
  describeReservedInstancesResponseSchema,
  type DescribeReservedInstancesResponse,
} from "../models/describe-reserved-instances-response.js";
import {
  describeVpcEndpointsResponseSchema,
  type DescribeVpcEndpointsResponse,
} from "../models/describe-vpc-endpoints-response.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  getApplicationResponseSchema,
  type GetApplicationResponse,
} from "../models/get-application-response.js";
import {
  getCompatibleVersionsResponseSchema,
  type GetCompatibleVersionsResponse,
} from "../models/get-compatible-versions-response.js";
import {
  getDefaultApplicationSettingResponseSchema,
  type GetDefaultApplicationSettingResponse,
} from "../models/get-default-application-setting-response.js";
import {
  getDirectQueryDataSourceResponseSchema,
  type GetDirectQueryDataSourceResponse,
} from "../models/get-direct-query-data-source-response.js";
import { getMigrationResponseSchema, type GetMigrationResponse } from "../models/get-migration-response.js";
import {
  insightFeedbackResponseSchema,
  type InsightFeedbackResponse,
} from "../models/insight-feedback-response.js";
import {
  instanceTypeDescribeInstanceTypeLimitsSchema,
  type InstanceTypeDescribeInstanceTypeLimits,
} from "../models/instance-type-describe-instance-type-limits.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  invalidPaginationTokenExceptionSchema,
  type InvalidPaginationTokenException,
} from "../models/invalid-pagination-token-exception.js";
import { invalidTypeExceptionSchema, type InvalidTypeException } from "../models/invalid-type-exception.js";
import {
  listApplicationsResponseSchema,
  type ListApplicationsResponse,
} from "../models/list-applications-response.js";
import {
  listDirectQueryDataSourcesResponseSchema,
  type ListDirectQueryDataSourcesResponse,
} from "../models/list-direct-query-data-sources-response.js";
import { listInsightsResponseSchema, type ListInsightsResponse } from "../models/list-insights-response.js";
import {
  listInstanceTypeDetailsResponseSchema,
  type ListInstanceTypeDetailsResponse,
} from "../models/list-instance-type-details-response.js";
import {
  listMigrationsResponseSchema,
  type ListMigrationsResponse,
} from "../models/list-migrations-response.js";
import { listVersionsResponseSchema, type ListVersionsResponse } from "../models/list-versions-response.js";
import {
  listVpcEndpointsResponseSchema,
  type ListVpcEndpointsResponse,
} from "../models/list-vpc-endpoints-response.js";
import {
  opensearchAppMigrations202111RequestSchema,
  type OpensearchAppMigrations202111Request,
} from "../models/opensearch-app-migrations202111-request.js";
import {
  opensearchApplication202111RequestUpdateApplicationSchema,
  type OpensearchApplication202111RequestUpdateApplication,
} from "../models/opensearch-application202111-request-update-application.js";
import {
  opensearchApplication202111RequestSchema,
  type OpensearchApplication202111Request,
} from "../models/opensearch-application202111-request.js";
import {
  opensearchCcInboundConnectionSearch202111RequestSchema,
  type OpensearchCcInboundConnectionSearch202111Request,
} from "../models/opensearch-cc-inbound-connection-search202111-request.js";
import {
  opensearchCcOutboundConnectionSearch202111RequestSchema,
  type OpensearchCcOutboundConnectionSearch202111Request,
} from "../models/opensearch-cc-outbound-connection-search202111-request.js";
import {
  opensearchCcOutboundConnection202111RequestSchema,
  type OpensearchCcOutboundConnection202111Request,
} from "../models/opensearch-cc-outbound-connection202111-request.js";
import {
  opensearchCompareDomainConfiguration202111RequestSchema,
  type OpensearchCompareDomainConfiguration202111Request,
} from "../models/opensearch-compare-domain-configuration202111-request.js";
import {
  opensearchDefaultApplicationSetting202111RequestSchema,
  type OpensearchDefaultApplicationSetting202111Request,
} from "../models/opensearch-default-application-setting202111-request.js";
import {
  opensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSourceSchema,
  type OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource,
} from "../models/opensearch-direct-query-data-source202111-request-update-direct-query-data-source.js";
import {
  opensearchDirectQueryDataSource202111RequestSchema,
  type OpensearchDirectQueryDataSource202111Request,
} from "../models/opensearch-direct-query-data-source202111-request.js";
import {
  opensearchDomainInfo202111RequestSchema,
  type OpensearchDomainInfo202111Request,
} from "../models/opensearch-domain-info202111-request.js";
import {
  opensearchDomain202111RequestSchema,
  type OpensearchDomain202111Request,
} from "../models/opensearch-domain202111-request.js";
import {
  opensearchInsightDetails202111RequestSchema,
  type OpensearchInsightDetails202111Request,
} from "../models/opensearch-insight-details202111-request.js";
import {
  opensearchInsightFeedback202111RequestSchema,
  type OpensearchInsightFeedback202111Request,
} from "../models/opensearch-insight-feedback202111-request.js";
import {
  opensearchInsights202111RequestSchema,
  type OpensearchInsights202111Request,
} from "../models/opensearch-insights202111-request.js";
import {
  opensearchPurchaseReservedInstanceOffering202111RequestSchema,
  type OpensearchPurchaseReservedInstanceOffering202111Request,
} from "../models/opensearch-purchase-reserved-instance-offering202111-request.js";
import {
  opensearchServiceSoftwareUpdateCancel202111RequestSchema,
  type OpensearchServiceSoftwareUpdateCancel202111Request,
} from "../models/opensearch-service-software-update-cancel202111-request.js";
import {
  opensearchServiceSoftwareUpdateRollback202111RequestSchema,
  type OpensearchServiceSoftwareUpdateRollback202111Request,
} from "../models/opensearch-service-software-update-rollback202111-request.js";
import {
  opensearchServiceSoftwareUpdateStart202111RequestSchema,
  type OpensearchServiceSoftwareUpdateStart202111Request,
} from "../models/opensearch-service-software-update-start202111-request.js";
import {
  opensearchUpgradeDomain202111RequestSchema,
  type OpensearchUpgradeDomain202111Request,
} from "../models/opensearch-upgrade-domain202111-request.js";
import {
  opensearchVpcEndpointsDescribe202111RequestSchema,
  type OpensearchVpcEndpointsDescribe202111Request,
} from "../models/opensearch-vpc-endpoints-describe202111-request.js";
import {
  opensearchVpcEndpointsUpdate202111RequestSchema,
  type OpensearchVpcEndpointsUpdate202111Request,
} from "../models/opensearch-vpc-endpoints-update202111-request.js";
import {
  opensearchVpcEndpoints202111RequestSchema,
  type OpensearchVpcEndpoints202111Request,
} from "../models/opensearch-vpc-endpoints202111-request.js";
import {
  purchaseReservedInstanceOfferingResponseSchema,
  type PurchaseReservedInstanceOfferingResponse,
} from "../models/purchase-reserved-instance-offering-response.js";
import {
  putDefaultApplicationSettingResponseSchema,
  type PutDefaultApplicationSettingResponse,
} from "../models/put-default-application-setting-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  rollbackServiceSoftwareUpdateResponseSchema,
  type RollbackServiceSoftwareUpdateResponse,
} from "../models/rollback-service-software-update-response.js";
import {
  startMigrationResponseSchema,
  type StartMigrationResponse,
} from "../models/start-migration-response.js";
import {
  startServiceSoftwareUpdateResponseSchema,
  type StartServiceSoftwareUpdateResponse,
} from "../models/start-service-software-update-response.js";
import {
  statusListApplicationsSchema,
  type StatusListApplications,
} from "../models/status-list-applications.js";
import {
  updateApplicationResponseSchema,
  type UpdateApplicationResponse,
} from "../models/update-application-response.js";
import {
  updateDirectQueryDataSourceResponseSchema,
  type UpdateDirectQueryDataSourceResponse,
} from "../models/update-direct-query-data-source-response.js";
import {
  updateVpcEndpointResponseSchema,
  type UpdateVpcEndpointResponse,
} from "../models/update-vpc-endpoint-response.js";
import {
  upgradeDomainResponseSchema,
  type UpgradeDomainResponse,
} from "../models/upgrade-domain-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class OpenSearch {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Direct Query Data Source
   *
   * @remarks
   * Adds a new data source in Amazon OpenSearch Service so that you can perform direct queries on
   * external data.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.AddDirectQueryDataSourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addDirectQueryDataSource(
    request: OpenSearch.AddDirectQueryDataSourceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AddDirectQueryDataSourceResponse, OpenSearch.AddDirectQueryDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/directQueryDataSource",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDirectQueryDataSource202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addDirectQueryDataSourceResponseSchema },
        errorFactory: OpenSearch.AddDirectQueryDataSourceError,
      },
      options,
    );
  }

  /**
   * Cancel Service Software Update
   *
   * @remarks
   * Cancels a scheduled service software update for an Amazon OpenSearch Service domain. You can
   * only perform this operation before the AutomatedUpdateDate and when the domain's UpdateStatus
   * is PENDING_UPDATE. For more information, see Service software updates in Amazon OpenSearch
   * Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.CancelServiceSoftwareUpdateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelServiceSoftwareUpdate(
    request: OpenSearch.CancelServiceSoftwareUpdateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CancelServiceSoftwareUpdateResponse, OpenSearch.CancelServiceSoftwareUpdateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/serviceSoftwareUpdate/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchServiceSoftwareUpdateCancel202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelServiceSoftwareUpdateResponseSchema },
        errorFactory: OpenSearch.CancelServiceSoftwareUpdateError,
      },
      options,
    );
  }

  /**
   * Compare Domain Configuration
   *
   * @remarks
   * Compares the metadata of two domains and reports where they differ. Use this operation to check
   * that a secondary domain is configured consistently with its primary before you rely on it,
   * because replication copies index data but does not copy domain metadata such as index
   * templates, ingest pipelines, or security roles. You choose which categories to compare. The
   * response reports, for each category, how many items match, how many exist on only one domain,
   * and which fields diverge.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.CompareDomainConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  compareDomainConfiguration(
    request: OpenSearch.CompareDomainConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CompareDomainConfigurationResponse, OpenSearch.CompareDomainConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/compareDomainConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchCompareDomainConfiguration202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: compareDomainConfigurationResponseSchema },
        errorFactory: OpenSearch.CompareDomainConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Application
   *
   * @remarks
   * Creates an OpenSearch UI application. For more information, see Using the OpenSearch user
   * interface in Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.CreateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createApplication(
    request: OpenSearch.CreateApplicationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateApplicationResponse, OpenSearch.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchApplication202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createApplicationResponseSchema },
        errorFactory: OpenSearch.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Create Domain
   *
   * @remarks
   * Creates an Amazon OpenSearch Service domain. For more information, see Creating and managing
   * Amazon OpenSearch Service domains.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.CreateDomainError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDomain(
    request: OpenSearch.CreateDomainRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDomainResponse, OpenSearch.CreateDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomain202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDomainResponseSchema },
        errorFactory: OpenSearch.CreateDomainError,
      },
      options,
    );
  }

  /**
   * Create Outbound Connection
   *
   * @remarks
   * Creates a new cross-cluster search connection from a source Amazon OpenSearch Service domain to
   * a destination domain. For more information, see Cross-cluster search for Amazon OpenSearch
   * Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.CreateOutboundConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createOutboundConnection(
    request: OpenSearch.CreateOutboundConnectionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateOutboundConnectionResponse, OpenSearch.CreateOutboundConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/cc/outboundConnection",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchCcOutboundConnection202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createOutboundConnectionResponseSchema },
        errorFactory: OpenSearch.CreateOutboundConnectionError,
      },
      options,
    );
  }

  /**
   * Create Vpc Endpoint
   *
   * @remarks
   * Creates an Amazon OpenSearch Service-managed VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.CreateVpcEndpoint2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createVpcEndpoint2(
    request: OpenSearch.CreateVpcEndpoint2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateVpcEndpointResponse, OpenSearch.CreateVpcEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/vpcEndpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchVpcEndpoints202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVpcEndpointResponseSchema },
        errorFactory: OpenSearch.CreateVpcEndpoint2Error,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Deletes a specified OpenSearch application.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DeleteApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApplication(
    request: OpenSearch.DeleteApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, OpenSearch.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: OpenSearch.DeleteApplicationError,
      },
      options,
    );
  }

  /**
   * Delete Direct Query Data Source
   *
   * @remarks
   * Deletes a previously configured direct query data source from Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DeleteDirectQueryDataSourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDirectQueryDataSource(
    request: OpenSearch.DeleteDirectQueryDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, OpenSearch.DeleteDirectQueryDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/directQueryDataSource/{DataSourceName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSourceName", value: request.dataSourceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: OpenSearch.DeleteDirectQueryDataSourceError,
      },
      options,
    );
  }

  /**
   * Delete Domain
   *
   * @remarks
   * Deletes an Amazon OpenSearch Service domain and all of its data. You can't recover a domain
   * after you delete it.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DeleteDomainError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDomain(
    request: OpenSearch.DeleteDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDomainResponse, OpenSearch.DeleteDomainError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDomainResponseSchema },
        errorFactory: OpenSearch.DeleteDomainError,
      },
      options,
    );
  }

  /**
   * Delete Inbound Connection
   *
   * @remarks
   * Allows the destination Amazon OpenSearch Service domain owner to delete an existing inbound
   * cross-cluster search connection. For more information, see Cross-cluster search for Amazon
   * OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DeleteInboundConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInboundConnection(
    request: OpenSearch.DeleteInboundConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteInboundConnectionResponse, OpenSearch.DeleteInboundConnectionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/cc/inboundConnection/{ConnectionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteInboundConnectionResponseSchema },
        errorFactory: OpenSearch.DeleteInboundConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Outbound Connection
   *
   * @remarks
   * Allows the source Amazon OpenSearch Service domain owner to delete an existing outbound
   * cross-cluster search connection. For more information, see Cross-cluster search for Amazon
   * OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DeleteOutboundConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteOutboundConnection(
    request: OpenSearch.DeleteOutboundConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteOutboundConnectionResponse, OpenSearch.DeleteOutboundConnectionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/cc/outboundConnection/{ConnectionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteOutboundConnectionResponseSchema },
        errorFactory: OpenSearch.DeleteOutboundConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Vpc Endpoint
   *
   * @remarks
   * Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DeleteVpcEndpoint2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVpcEndpoint2(
    request: OpenSearch.DeleteVpcEndpoint2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteVpcEndpointResponse, OpenSearch.DeleteVpcEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/vpcEndpoints/{VpcEndpointId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "VpcEndpointId", value: request.vpcEndpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteVpcEndpointResponseSchema },
        errorFactory: OpenSearch.DeleteVpcEndpoint2Error,
      },
      options,
    );
  }

  /**
   * Describe Domain
   *
   * @remarks
   * Describes the domain configuration for the specified Amazon OpenSearch Service domain,
   * including the domain ID, domain service endpoint, and domain ARN.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomain(
    request: OpenSearch.DescribeDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainResponse, OpenSearch.DescribeDomainError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainResponseSchema },
        errorFactory: OpenSearch.DescribeDomainError,
      },
      options,
    );
  }

  /**
   * Describe Domains
   *
   * @remarks
   * Returns domain configuration information about the specified Amazon OpenSearch Service domains.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeDomainsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomains(
    request: OpenSearch.DescribeDomainsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainsResponse, OpenSearch.DescribeDomainsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain-info",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainInfo202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeDomainsResponseSchema },
        errorFactory: OpenSearch.DescribeDomainsError,
      },
      options,
    );
  }

  /**
   * Describe Inbound Connections
   *
   * @remarks
   * Lists all the inbound cross-cluster search connections for a destination (remote) Amazon
   * OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch
   * Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeInboundConnectionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInboundConnections(
    request: OpenSearch.DescribeInboundConnectionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeInboundConnectionsResponse, OpenSearch.DescribeInboundConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/cc/inboundConnection/search",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchCcInboundConnectionSearch202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeInboundConnectionsResponseSchema },
        errorFactory: OpenSearch.DescribeInboundConnectionsError,
      },
      options,
    );
  }

  /**
   * Describe Insight Details
   *
   * @remarks
   * Describes the details of an existing insight for an Amazon OpenSearch Service domain. Returns
   * detailed fields associated with the specified insight, such as text descriptions and metric
   * data.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeInsightDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInsightDetails(
    request: OpenSearch.DescribeInsightDetailsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeInsightDetailsResponse, OpenSearch.DescribeInsightDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/insight-details",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchInsightDetails202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeInsightDetailsResponseSchema },
        errorFactory: OpenSearch.DescribeInsightDetailsError,
      },
      options,
    );
  }

  /**
   * Describe Instance Type Limits
   *
   * @remarks
   * Describes the instance count, storage, and master node limits for a given OpenSearch or
   * Elasticsearch version and instance type.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeInstanceTypeLimitsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInstanceTypeLimits(
    request: OpenSearch.DescribeInstanceTypeLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInstanceTypeLimitsResponse, OpenSearch.DescribeInstanceTypeLimitsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/instanceTypeLimits/{EngineVersion}/{InstanceType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "InstanceType",
            value: request.instanceType,
            schema: instanceTypeDescribeInstanceTypeLimitsSchema,
          },
          { name: "EngineVersion", value: request.engineVersion, schema: s.string() },
        ],
        query: [{ name: "domainName", value: request.domainName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInstanceTypeLimitsResponseSchema },
        errorFactory: OpenSearch.DescribeInstanceTypeLimitsError,
      },
      options,
    );
  }

  /**
   * Describe Outbound Connections
   *
   * @remarks
   * Lists all the outbound cross-cluster connections for a local (source) Amazon OpenSearch Service
   * domain. For more information, see Cross-cluster search for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeOutboundConnectionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOutboundConnections(
    request: OpenSearch.DescribeOutboundConnectionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeOutboundConnectionsResponse, OpenSearch.DescribeOutboundConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/cc/outboundConnection/search",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchCcOutboundConnectionSearch202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeOutboundConnectionsResponseSchema },
        errorFactory: OpenSearch.DescribeOutboundConnectionsError,
      },
      options,
    );
  }

  /**
   * Describe Reserved Instance Offerings
   *
   * @remarks
   * Describes the available Amazon OpenSearch Service Reserved Instance offerings for a given
   * Region. For more information, see Reserved Instances in Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeReservedInstanceOfferingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeReservedInstanceOfferings(
    request: OpenSearch.DescribeReservedInstanceOfferingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeReservedInstanceOfferingsResponse,
    OpenSearch.DescribeReservedInstanceOfferingsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/reservedInstanceOfferings",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "offeringId", value: request.offeringId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeReservedInstanceOfferingsResponseSchema },
        errorFactory: OpenSearch.DescribeReservedInstanceOfferingsError,
      },
      options,
    );
  }

  /**
   * Describe Reserved Instances
   *
   * @remarks
   * Describes the Amazon OpenSearch Service instances that you have reserved in a given Region. For
   * more information, see Reserved Instances in Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeReservedInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeReservedInstances(
    request: OpenSearch.DescribeReservedInstancesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeReservedInstancesResponse, OpenSearch.DescribeReservedInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/reservedInstances",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "reservationId", value: request.reservationId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeReservedInstancesResponseSchema },
        errorFactory: OpenSearch.DescribeReservedInstancesError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Endpoints
   *
   * @remarks
   * Describes one or more Amazon OpenSearch Service-managed VPC endpoints.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.DescribeVpcEndpoints2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeVpcEndpoints2(
    request: OpenSearch.DescribeVpcEndpoints2Request = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeVpcEndpointsResponse, OpenSearch.DescribeVpcEndpoints2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/vpcEndpoints/describe",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchVpcEndpointsDescribe202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeVpcEndpointsResponseSchema },
        errorFactory: OpenSearch.DescribeVpcEndpoints2Error,
      },
      options,
    );
  }

  /**
   * Get Application
   *
   * @remarks
   * Retrieves the configuration and status of an existing OpenSearch application.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.GetApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApplication(
    request: OpenSearch.GetApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApplicationResponse, OpenSearch.GetApplicationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApplicationResponseSchema },
        errorFactory: OpenSearch.GetApplicationError,
      },
      options,
    );
  }

  /**
   * Get Compatible Versions
   *
   * @remarks
   * Returns a map of OpenSearch or Elasticsearch versions and the versions you can upgrade them to.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.GetCompatibleVersionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCompatibleVersions(
    request: OpenSearch.GetCompatibleVersionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCompatibleVersionsResponse, OpenSearch.GetCompatibleVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/compatibleVersions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "domainName", value: request.domainName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCompatibleVersionsResponseSchema },
        errorFactory: OpenSearch.GetCompatibleVersionsError,
      },
      options,
    );
  }

  /**
   * Get Default Application Setting
   *
   * @remarks
   * Gets the ARN of the current default application. If the default application isn't set, the
   * operation returns a resource not found error.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.GetDefaultApplicationSettingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDefaultApplicationSetting(
    options?: RequestOptions,
  ): ApiPromise<GetDefaultApplicationSettingResponse, OpenSearch.GetDefaultApplicationSettingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/defaultApplicationSetting",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDefaultApplicationSettingResponseSchema },
        errorFactory: OpenSearch.GetDefaultApplicationSettingError,
      },
      options,
    );
  }

  /**
   * Get Direct Query Data Source
   *
   * @remarks
   * Returns detailed configuration information for a specific direct query data source in Amazon
   * OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.GetDirectQueryDataSourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDirectQueryDataSource(
    request: OpenSearch.GetDirectQueryDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDirectQueryDataSourceResponse, OpenSearch.GetDirectQueryDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/directQueryDataSource/{DataSourceName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSourceName", value: request.dataSourceName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDirectQueryDataSourceResponseSchema },
        errorFactory: OpenSearch.GetDirectQueryDataSourceError,
      },
      options,
    );
  }

  /**
   * Get Migration
   *
   * @remarks
   * Retrieves the current status and progress of a migration job, including the number of exported
   * and imported objects and error details if the migration failed.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.GetMigrationError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMigration(
    request: OpenSearch.GetMigrationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMigrationResponse, OpenSearch.GetMigrationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/app-migrations/{migrationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "migrationId", value: request.migrationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMigrationResponseSchema },
        errorFactory: OpenSearch.GetMigrationError,
      },
      options,
    );
  }

  /**
   * Insight Feedback
   *
   * @remarks
   * Submits feedback for an existing insight in an Amazon OpenSearch Service domain. Allows users
   * to provide a thumbs up or thumbs down rating and optional text feedback for a specific insight.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.InsightFeedbackError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  insightFeedback(
    request: OpenSearch.InsightFeedbackRequest = {},
    options?: RequestOptions,
  ): ApiPromise<InsightFeedbackResponse, OpenSearch.InsightFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/insight-feedback",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchInsightFeedback202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: insightFeedbackResponseSchema },
        errorFactory: OpenSearch.InsightFeedbackError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Lists all OpenSearch applications under your account.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.ListApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApplications(
    request: OpenSearch.ListApplicationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListApplicationsResponse, OpenSearch.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/list-applications",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "statuses",
            value: request.statuses,
            schema: s.optional(s.array(s.lazy(() => statusListApplicationsSchema))),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listApplicationsResponseSchema },
        errorFactory: OpenSearch.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * List Direct Query Data Sources
   *
   * @remarks
   * Lists an inventory of all the direct query data sources that you have configured within Amazon
   * OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.ListDirectQueryDataSourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDirectQueryDataSources(
    request: OpenSearch.ListDirectQueryDataSourcesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDirectQueryDataSourcesResponse, OpenSearch.ListDirectQueryDataSourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/directQueryDataSource",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "nexttoken", value: request.nexttoken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDirectQueryDataSourcesResponseSchema },
        errorFactory: OpenSearch.ListDirectQueryDataSourcesError,
      },
      options,
    );
  }

  /**
   * List Insights
   *
   * @remarks
   * Lists insights for an Amazon OpenSearch Service domain or Amazon Web Services account. Returns
   * a paginated list of insights based on the specified entity, filters, time range, and sort
   * order.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.ListInsightsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInsights(
    request: OpenSearch.ListInsightsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInsightsResponse, OpenSearch.ListInsightsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/insights",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchInsights202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listInsightsResponseSchema },
        errorFactory: OpenSearch.ListInsightsError,
      },
      options,
    );
  }

  /**
   * List Instance Type Details
   *
   * @remarks
   * Lists all instance types and available features for a given OpenSearch or Elasticsearch
   * version.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.ListInstanceTypeDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInstanceTypeDetails(
    request: OpenSearch.ListInstanceTypeDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInstanceTypeDetailsResponse, OpenSearch.ListInstanceTypeDetailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/instanceTypeDetails/{EngineVersion}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "EngineVersion", value: request.engineVersion, schema: s.string() }],
        query: [
          { name: "domainName", value: request.domainName, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "retrieveAZs", value: request.retrieveAZs, schema: s.optional(s.boolean()) },
          { name: "instanceType", value: request.instanceType, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInstanceTypeDetailsResponseSchema },
        errorFactory: OpenSearch.ListInstanceTypeDetailsError,
      },
      options,
    );
  }

  /**
   * List Migrations
   *
   * @remarks
   * Lists migration jobs for an Amazon OpenSearch Service application. You can filter results by
   * migration status. Use pagination to ensure that the operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.ListMigrationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMigrations(
    request: OpenSearch.ListMigrationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMigrationsResponse, OpenSearch.ListMigrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/app-migrations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMigrationsResponseSchema },
        errorFactory: OpenSearch.ListMigrationsError,
      },
      options,
    );
  }

  /**
   * List Versions
   *
   * @remarks
   * Lists all versions of OpenSearch and Elasticsearch that Amazon OpenSearch Service supports.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.ListVersionsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVersions(
    request: OpenSearch.ListVersionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListVersionsResponse, OpenSearch.ListVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/versions",
        ),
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
        success: { kind: "json", schema: listVersionsResponseSchema },
        errorFactory: OpenSearch.ListVersionsError,
      },
      options,
    );
  }

  /**
   * List Vpc Endpoints
   *
   * @remarks
   * Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current Amazon Web
   * Services account and Region.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.ListVpcEndpoints2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVpcEndpoints2(
    request: OpenSearch.ListVpcEndpoints2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListVpcEndpointsResponse, OpenSearch.ListVpcEndpoints2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/vpcEndpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listVpcEndpointsResponseSchema },
        errorFactory: OpenSearch.ListVpcEndpoints2Error,
      },
      options,
    );
  }

  /**
   * Purchase Reserved Instance Offering
   *
   * @remarks
   * Allows you to purchase Amazon OpenSearch Service Reserved Instances.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.PurchaseReservedInstanceOfferingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  purchaseReservedInstanceOffering(
    request: OpenSearch.PurchaseReservedInstanceOfferingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PurchaseReservedInstanceOfferingResponse, OpenSearch.PurchaseReservedInstanceOfferingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/purchaseReservedInstanceOffering",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchPurchaseReservedInstanceOffering202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: purchaseReservedInstanceOfferingResponseSchema },
        errorFactory: OpenSearch.PurchaseReservedInstanceOfferingError,
      },
      options,
    );
  }

  /**
   * Put Default Application Setting
   *
   * @remarks
   * Sets the default application to the application with the specified ARN. To remove the default
   * application, use the GetDefaultApplicationSetting operation to get the current default and then
   * call the PutDefaultApplicationSetting with the current applications ARN and the setAsDefault
   * parameter set to false.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.PutDefaultApplicationSettingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDefaultApplicationSetting(
    request: OpenSearch.PutDefaultApplicationSettingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutDefaultApplicationSettingResponse, OpenSearch.PutDefaultApplicationSettingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/defaultApplicationSetting",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDefaultApplicationSetting202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putDefaultApplicationSettingResponseSchema },
        errorFactory: OpenSearch.PutDefaultApplicationSettingError,
      },
      options,
    );
  }

  /**
   * Rollback Service Software Update
   *
   * @remarks
   * Rolls back a service software update for a domain to the previous version. For more
   * information, see Service software updates in Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.RollbackServiceSoftwareUpdateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rollbackServiceSoftwareUpdate(
    request: OpenSearch.RollbackServiceSoftwareUpdateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RollbackServiceSoftwareUpdateResponse, OpenSearch.RollbackServiceSoftwareUpdateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/serviceSoftwareUpdate/rollback",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchServiceSoftwareUpdateRollback202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: rollbackServiceSoftwareUpdateResponseSchema },
        errorFactory: OpenSearch.RollbackServiceSoftwareUpdateError,
      },
      options,
    );
  }

  /**
   * Start Migration
   *
   * @remarks
   * Initiates a migration job to migrate saved objects from a data source to an Amazon OpenSearch
   * Service application workspace. Saved objects include dashboards, visualizations, index
   * patterns, and searches. You can specify export filters to control the scope of the migration
   * and a conflict resolution strategy for handling existing objects in the target workspace.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.StartMigrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMigration(
    request: OpenSearch.StartMigrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartMigrationResponse, OpenSearch.StartMigrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/app-migrations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchAppMigrations202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startMigrationResponseSchema },
        errorFactory: OpenSearch.StartMigrationError,
      },
      options,
    );
  }

  /**
   * Start Service Software Update
   *
   * @remarks
   * Schedules a service software update for an Amazon OpenSearch Service domain. For more
   * information, see Service software updates in Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.StartServiceSoftwareUpdateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startServiceSoftwareUpdate(
    request: OpenSearch.StartServiceSoftwareUpdateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartServiceSoftwareUpdateResponse, OpenSearch.StartServiceSoftwareUpdateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/serviceSoftwareUpdate/start",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchServiceSoftwareUpdateStart202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startServiceSoftwareUpdateResponseSchema },
        errorFactory: OpenSearch.StartServiceSoftwareUpdateError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Updates the configuration and settings of an existing OpenSearch application.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.UpdateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateApplication(
    request: OpenSearch.UpdateApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateApplicationResponse, OpenSearch.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchApplication202111RequestUpdateApplicationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateApplicationResponseSchema },
        errorFactory: OpenSearch.UpdateApplicationError,
      },
      options,
    );
  }

  /**
   * Update Direct Query Data Source
   *
   * @remarks
   * Updates the configuration or properties of an existing direct query data source in Amazon
   * OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.UpdateDirectQueryDataSourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDirectQueryDataSource(
    request: OpenSearch.UpdateDirectQueryDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDirectQueryDataSourceResponse, OpenSearch.UpdateDirectQueryDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/directQueryDataSource/{DataSourceName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DataSourceName", value: request.dataSourceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => opensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSourceSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateDirectQueryDataSourceResponseSchema },
        errorFactory: OpenSearch.UpdateDirectQueryDataSourceError,
      },
      options,
    );
  }

  /**
   * Update Vpc Endpoint
   *
   * @remarks
   * Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.UpdateVpcEndpoint2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateVpcEndpoint2(
    request: OpenSearch.UpdateVpcEndpoint2Request = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateVpcEndpointResponse, OpenSearch.UpdateVpcEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/vpcEndpoints/update",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchVpcEndpointsUpdate202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateVpcEndpointResponseSchema },
        errorFactory: OpenSearch.UpdateVpcEndpoint2Error,
      },
      options,
    );
  }

  /**
   * Upgrade Domain
   *
   * @remarks
   * Allows you to either upgrade your Amazon OpenSearch Service domain or perform an upgrade
   * eligibility check to a compatible version of OpenSearch or Elasticsearch.
   *
   * @returns Success
   *
   * @throws {@link OpenSearch.UpgradeDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  upgradeDomain(
    request: OpenSearch.UpgradeDomainRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpgradeDomainResponse, OpenSearch.UpgradeDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/upgradeDomain",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchUpgradeDomain202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: upgradeDomainResponseSchema },
        errorFactory: OpenSearch.UpgradeDomainError,
      },
      options,
    );
  }
}

export namespace OpenSearch {
  export type AddDirectQueryDataSourceRequest = {
    body?: OpensearchDirectQueryDataSource202111Request;
  };

  export class AddDirectQueryDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddDirectQueryDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CancelServiceSoftwareUpdateRequest = {
    body?: OpensearchServiceSoftwareUpdateCancel202111Request;
  };

  export class CancelServiceSoftwareUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelServiceSoftwareUpdateError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CompareDomainConfigurationRequest = {
    body?: OpensearchCompareDomainConfiguration202111Request;
  };

  export class CompareDomainConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompareDomainConfigurationError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateApplicationRequest = {
    body?: OpensearchApplication202111Request;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CreateDomainRequest = {
    body?: OpensearchDomain202111Request;
  };

  export class CreateDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CreateOutboundConnectionRequest = {
    body?: OpensearchCcOutboundConnection202111Request;
  };

  export class CreateOutboundConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOutboundConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CreateVpcEndpoint2Request = {
    body?: OpensearchVpcEndpoints202111Request;
  };

  export class CreateVpcEndpoint2Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcEndpoint2Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DeleteApplicationRequest = {
    /** The unique identifier of the OpenSearch application to delete. */
    id: string;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DeleteDirectQueryDataSourceRequest = {
    /**
     * A unique, user-defined label to identify the data source within your OpenSearch Service
     * environment.
     */
    dataSourceName: string;
  };

  export class DeleteDirectQueryDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDirectQueryDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DeleteDomainRequest = {
    /** The name of the domain you want to permanently delete. */
    domainName: string;
  };

  export class DeleteDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteInboundConnectionRequest = {
    /** The ID of the inbound connection to permanently delete. */
    connectionId: string;
  };

  export class DeleteInboundConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInboundConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type DeleteOutboundConnectionRequest = {
    /** The ID of the outbound connection you want to permanently delete. */
    connectionId: string;
  };

  export class DeleteOutboundConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOutboundConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type DeleteVpcEndpoint2Request = {
    /** The unique identifier of the endpoint. */
    vpcEndpointId: string;
  };

  export class DeleteVpcEndpoint2Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcEndpoint2Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeDomainRequest = {
    /** The name of the domain that you want information about. */
    domainName: string;
  };

  export class DescribeDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeDomainsRequest = {
    body?: OpensearchDomainInfo202111Request;
  };

  export class DescribeDomainsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeInboundConnectionsRequest = {
    body?: OpensearchCcInboundConnectionSearch202111Request;
  };

  export class DescribeInboundConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"invalidPaginationTokenException", InvalidPaginationTokenException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInboundConnectionsError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidPaginationTokenException",
        decode: { kind: "json", schema: invalidPaginationTokenExceptionSchema },
      },
    ];
  }

  export type DescribeInsightDetailsRequest = {
    body?: OpensearchInsightDetails202111Request;
  };

  export class DescribeInsightDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInsightDetailsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeInstanceTypeLimitsRequest = {
    /** The OpenSearch Service instance type for which you need limit information. */
    instanceType: InstanceTypeDescribeInstanceTypeLimits;
    /**
     * Version of OpenSearch or Elasticsearch, in the format Elasticsearch_X.Y or OpenSearch_X.Y.
     * Defaults to the latest version of OpenSearch.
     */
    engineVersion: string;
    /** The name of the domain. Only specify if you need the limits for an existing domain. */
    domainName?: string;
  };

  export class DescribeInstanceTypeLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidTypeException", InvalidTypeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceTypeLimitsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 409, kind: "invalidTypeException", decode: { kind: "json", schema: invalidTypeExceptionSchema } },
    ];
  }

  export type DescribeOutboundConnectionsRequest = {
    body?: OpensearchCcOutboundConnectionSearch202111Request;
  };

  export class DescribeOutboundConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"invalidPaginationTokenException", InvalidPaginationTokenException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOutboundConnectionsError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidPaginationTokenException",
        decode: { kind: "json", schema: invalidPaginationTokenExceptionSchema },
      },
    ];
  }

  export type DescribeReservedInstanceOfferingsRequest = {
    /**
     * The Reserved Instance identifier filter value. Use this parameter to show only the available
     * instance types that match the specified reservation identifier.
     */
    offeringId?: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial DescribeReservedInstanceOfferings operation returns a nextToken, you can
     * include the returned nextToken in subsequent DescribeReservedInstanceOfferings operations,
     * which returns results in the next page.
     */
    nextToken?: string;
  };

  export class DescribeReservedInstanceOfferingsError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReservedInstanceOfferingsError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeReservedInstancesRequest = {
    /**
     * The reserved instance identifier filter value. Use this parameter to show only the
     * reservation that matches the specified reserved OpenSearch instance ID.
     */
    reservationId?: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial DescribeReservedInstances operation returns a nextToken, you can include the
     * returned nextToken in subsequent DescribeReservedInstances operations, which returns results
     * in the next page.
     */
    nextToken?: string;
  };

  export class DescribeReservedInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReservedInstancesError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeVpcEndpoints2Request = {
    body?: OpensearchVpcEndpointsDescribe202111Request;
  };

  export class DescribeVpcEndpoints2Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVpcEndpoints2Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetApplicationRequest = {
    /** The unique identifier of the OpenSearch application to retrieve. */
    id: string;
  };

  export class GetApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetCompatibleVersionsRequest = {
    /**
     * The name of an existing domain. Provide this parameter to limit the results to a single
     * domain.
     */
    domainName?: string;
  };

  export class GetCompatibleVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompatibleVersionsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export class GetDefaultApplicationSettingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDefaultApplicationSettingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetDirectQueryDataSourceRequest = {
    /**
     * A unique, user-defined label that identifies the data source within your OpenSearch Service
     * environment.
     */
    dataSourceName: string;
  };

  export class GetDirectQueryDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDirectQueryDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetMigrationRequest = {
    /** The unique identifier of the migration job to retrieve. */
    migrationId: string;
  };

  export class GetMigrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMigrationError> = [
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

  export type InsightFeedbackRequest = {
    body?: OpensearchInsightFeedback202111Request;
  };

  export class InsightFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InsightFeedbackError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListApplicationsRequest = {
    nextToken?: string;
    /**
     * Filters the list of OpenSearch applications by status. Possible values: CREATING, UPDATING,
     * DELETING, FAILED, ACTIVE, and DELETED.
     */
    statuses?: StatusListApplications[];
    maxResults?: number;
  };

  export class ListApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListDirectQueryDataSourcesRequest = {
    nexttoken?: string;
  };

  export class ListDirectQueryDataSourcesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDirectQueryDataSourcesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListInsightsRequest = {
    body?: OpensearchInsights202111Request;
  };

  export class ListInsightsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInsightsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListInstanceTypeDetailsRequest = {
    /**
     * The version of OpenSearch or Elasticsearch, in the format Elasticsearch_X.Y or
     * OpenSearch_X.Y. Defaults to the latest version of OpenSearch.
     */
    engineVersion: string;
    /** The name of the domain. */
    domainName?: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListInstanceTypeDetails operation returns a nextToken, you can include the
     * returned nextToken in subsequent ListInstanceTypeDetails operations, which returns results in
     * the next page.
     */
    nextToken?: string;
    /** An optional parameter that specifies the Availability Zones for the domain. */
    retrieveAZs?: boolean;
    /** An optional parameter that lists information for a given instance type. */
    instanceType?: string;
  };

  export class ListInstanceTypeDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceTypeDetailsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListMigrationsRequest = {
    /** The unique identifier of the OpenSearch application to list migrations for. */
    applicationId: string;
    /**
     * Filters the results by migration status. Valid values are PENDING, IN_PROGRESS, SUCCEEDED,
     * and FAILED.
     */
    status?: string;
    /** The maximum number of results to return in a single call. */
    maxResults?: number;
    /** The pagination token from a previous call to retrieve the next set of results. */
    nextToken?: string;
  };

  export class ListMigrationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMigrationsError> = [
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

  export type ListVersionsRequest = {
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListVersions operation returns a nextToken, you can include the returned
     * nextToken in subsequent ListVersions operations, which returns results in the next page.
     */
    nextToken?: string;
  };

  export class ListVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVersionsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListVpcEndpoints2Request = {
    /**
     * If your initial ListVpcEndpoints operation returns a nextToken, you can include the returned
     * nextToken in subsequent ListVpcEndpoints operations, which returns results in the next page.
     */
    nextToken?: string;
  };

  export class ListVpcEndpoints2Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcEndpoints2Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type PurchaseReservedInstanceOfferingRequest = {
    body?: OpensearchPurchaseReservedInstanceOffering202111Request;
  };

  export class PurchaseReservedInstanceOfferingError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PurchaseReservedInstanceOfferingError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutDefaultApplicationSettingRequest = {
    body?: OpensearchDefaultApplicationSetting202111Request;
  };

  export class PutDefaultApplicationSettingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDefaultApplicationSettingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RollbackServiceSoftwareUpdateRequest = {
    body?: OpensearchServiceSoftwareUpdateRollback202111Request;
  };

  export class RollbackServiceSoftwareUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RollbackServiceSoftwareUpdateError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type StartMigrationRequest = {
    body?: OpensearchAppMigrations202111Request;
  };

  export class StartMigrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMigrationError> = [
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

  export type StartServiceSoftwareUpdateRequest = {
    body?: OpensearchServiceSoftwareUpdateStart202111Request;
  };

  export class StartServiceSoftwareUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartServiceSoftwareUpdateError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateApplicationRequest = {
    /** The unique identifier for the OpenSearch application to be updated. */
    id: string;
    body?: OpensearchApplication202111RequestUpdateApplication;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type UpdateDirectQueryDataSourceRequest = {
    /**
     * A unique, user-defined label to identify the data source within your OpenSearch Service
     * environment.
     */
    dataSourceName: string;
    body?: OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource;
  };

  export class UpdateDirectQueryDataSourceError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDirectQueryDataSourceError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type UpdateVpcEndpoint2Request = {
    body?: OpensearchVpcEndpointsUpdate202111Request;
  };

  export class UpdateVpcEndpoint2Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVpcEndpoint2Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type UpgradeDomainRequest = {
    body?: OpensearchUpgradeDomain202111Request;
  };

  export class UpgradeDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpgradeDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  acceptInboundCrossClusterSearchConnectionResponseSchema,
  type AcceptInboundCrossClusterSearchConnectionResponse,
} from "../models/accept-inbound-cross-cluster-search-connection-response.js";
import {
  authorizeVpcEndpointAccessResponseSchema,
  type AuthorizeVpcEndpointAccessResponse,
} from "../models/authorize-vpc-endpoint-access-response.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import {
  cancelElasticsearchServiceSoftwareUpdateResponseSchema,
  type CancelElasticsearchServiceSoftwareUpdateResponse,
} from "../models/cancel-elasticsearch-service-software-update-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createElasticsearchDomainResponseSchema,
  type CreateElasticsearchDomainResponse,
} from "../models/create-elasticsearch-domain-response.js";
import {
  createOutboundCrossClusterSearchConnectionResponseSchema,
  type CreateOutboundCrossClusterSearchConnectionResponse,
} from "../models/create-outbound-cross-cluster-search-connection-response.js";
import {
  createVpcEndpointResponseSchema,
  type CreateVpcEndpointResponse,
} from "../models/create-vpc-endpoint-response.js";
import {
  deleteElasticsearchDomainResponseSchema,
  type DeleteElasticsearchDomainResponse,
} from "../models/delete-elasticsearch-domain-response.js";
import {
  deleteInboundCrossClusterSearchConnectionResponseSchema,
  type DeleteInboundCrossClusterSearchConnectionResponse,
} from "../models/delete-inbound-cross-cluster-search-connection-response.js";
import {
  deleteOutboundCrossClusterSearchConnectionResponseSchema,
  type DeleteOutboundCrossClusterSearchConnectionResponse,
} from "../models/delete-outbound-cross-cluster-search-connection-response.js";
import {
  deleteVpcEndpointResponseSchema,
  type DeleteVpcEndpointResponse,
} from "../models/delete-vpc-endpoint-response.js";
import {
  describeDomainAutoTunesResponseSchema,
  type DescribeDomainAutoTunesResponse,
} from "../models/describe-domain-auto-tunes-response.js";
import {
  describeDomainChangeProgressResponseSchema,
  type DescribeDomainChangeProgressResponse,
} from "../models/describe-domain-change-progress-response.js";
import {
  describeElasticsearchDomainConfigResponseSchema,
  type DescribeElasticsearchDomainConfigResponse,
} from "../models/describe-elasticsearch-domain-config-response.js";
import {
  describeElasticsearchDomainResponseSchema,
  type DescribeElasticsearchDomainResponse,
} from "../models/describe-elasticsearch-domain-response.js";
import {
  describeElasticsearchDomainsResponseSchema,
  type DescribeElasticsearchDomainsResponse,
} from "../models/describe-elasticsearch-domains-response.js";
import {
  describeElasticsearchInstanceTypeLimitsResponseSchema,
  type DescribeElasticsearchInstanceTypeLimitsResponse,
} from "../models/describe-elasticsearch-instance-type-limits-response.js";
import {
  describeInboundCrossClusterSearchConnectionsResponseSchema,
  type DescribeInboundCrossClusterSearchConnectionsResponse,
} from "../models/describe-inbound-cross-cluster-search-connections-response.js";
import {
  describeOutboundCrossClusterSearchConnectionsResponseSchema,
  type DescribeOutboundCrossClusterSearchConnectionsResponse,
} from "../models/describe-outbound-cross-cluster-search-connections-response.js";
import {
  describeReservedElasticsearchInstanceOfferingsResponseSchema,
  type DescribeReservedElasticsearchInstanceOfferingsResponse,
} from "../models/describe-reserved-elasticsearch-instance-offerings-response.js";
import {
  describeReservedElasticsearchInstancesResponseSchema,
  type DescribeReservedElasticsearchInstancesResponse,
} from "../models/describe-reserved-elasticsearch-instances-response.js";
import {
  describeVpcEndpointsResponseSchema,
  type DescribeVpcEndpointsResponse,
} from "../models/describe-vpc-endpoints-response.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  esCcsInboundConnectionSearch201511RequestSchema,
  type EsCcsInboundConnectionSearch201511Request,
} from "../models/es-ccs-inbound-connection-search201511-request.js";
import {
  esCcsOutboundConnectionSearch201511RequestSchema,
  type EsCcsOutboundConnectionSearch201511Request,
} from "../models/es-ccs-outbound-connection-search201511-request.js";
import {
  esCcsOutboundConnection201511RequestSchema,
  type EsCcsOutboundConnection201511Request,
} from "../models/es-ccs-outbound-connection201511-request.js";
import {
  esDescribeDomainAutoTunesResponseSchema,
  type EsDescribeDomainAutoTunesResponse,
} from "../models/es-describe-domain-auto-tunes-response.js";
import {
  esDomainAuthorizeVpcEndpointAccess201511RequestSchema,
  type EsDomainAuthorizeVpcEndpointAccess201511Request,
} from "../models/es-domain-authorize-vpc-endpoint-access201511-request.js";
import {
  esDomainConfig201511RequestAmazonOpenSearchServiceEsApiSchema,
  type EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi,
} from "../models/es-domain-config201511-request-amazon-open-search-service-es-api.js";
import {
  esDomainInfo201511RequestSchema,
  type EsDomainInfo201511Request,
} from "../models/es-domain-info201511-request.js";
import {
  esDomainRevokeVpcEndpointAccess201511RequestSchema,
  type EsDomainRevokeVpcEndpointAccess201511Request,
} from "../models/es-domain-revoke-vpc-endpoint-access201511-request.js";
import {
  esDomain201511RequestSchema,
  type EsDomain201511Request,
} from "../models/es-domain201511-request.js";
import {
  esGetUpgradeHistoryResponseSchema,
  type EsGetUpgradeHistoryResponse,
} from "../models/es-get-upgrade-history-response.js";
import {
  esGetUpgradeStatusResponseSchema,
  type EsGetUpgradeStatusResponse,
} from "../models/es-get-upgrade-status-response.js";
import {
  esListVpcEndpointAccessResponseSchema,
  type EsListVpcEndpointAccessResponse,
} from "../models/es-list-vpc-endpoint-access-response.js";
import {
  esListVpcEndpointsForDomainResponseSchema,
  type EsListVpcEndpointsForDomainResponse,
} from "../models/es-list-vpc-endpoints-for-domain-response.js";
import {
  esListVpcEndpointsResponseSchema,
  type EsListVpcEndpointsResponse,
} from "../models/es-list-vpc-endpoints-response.js";
import {
  esPurchaseReservedInstanceOffering201511RequestSchema,
  type EsPurchaseReservedInstanceOffering201511Request,
} from "../models/es-purchase-reserved-instance-offering201511-request.js";
import {
  esServiceSoftwareUpdateCancel201511RequestSchema,
  type EsServiceSoftwareUpdateCancel201511Request,
} from "../models/es-service-software-update-cancel201511-request.js";
import {
  esServiceSoftwareUpdateStart201511RequestSchema,
  type EsServiceSoftwareUpdateStart201511Request,
} from "../models/es-service-software-update-start201511-request.js";
import {
  esUpgradeDomain201511RequestSchema,
  type EsUpgradeDomain201511Request,
} from "../models/es-upgrade-domain201511-request.js";
import {
  esVpcEndpointsDescribe201511RequestSchema,
  type EsVpcEndpointsDescribe201511Request,
} from "../models/es-vpc-endpoints-describe201511-request.js";
import {
  esVpcEndpointsUpdate201511RequestSchema,
  type EsVpcEndpointsUpdate201511Request,
} from "../models/es-vpc-endpoints-update201511-request.js";
import {
  esVpcEndpoints201511RequestSchema,
  type EsVpcEndpoints201511Request,
} from "../models/es-vpc-endpoints201511-request.js";
import {
  getCompatibleElasticsearchVersionsResponseSchema,
  type GetCompatibleElasticsearchVersionsResponse,
} from "../models/get-compatible-elasticsearch-versions-response.js";
import {
  getUpgradeHistoryResponseSchema,
  type GetUpgradeHistoryResponse,
} from "../models/get-upgrade-history-response.js";
import {
  getUpgradeStatusResponseSchema,
  type GetUpgradeStatusResponse,
} from "../models/get-upgrade-status-response.js";
import {
  instanceTypeDescribeElasticsearchInstanceTypeLimitsSchema,
  type InstanceTypeDescribeElasticsearchInstanceTypeLimits,
} from "../models/instance-type-describe-elasticsearch-instance-type-limits.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  invalidPaginationTokenExceptionSchema,
  type InvalidPaginationTokenException,
} from "../models/invalid-pagination-token-exception.js";
import { invalidTypeExceptionSchema, type InvalidTypeException } from "../models/invalid-type-exception.js";
import {
  listElasticsearchInstanceTypesResponseSchema,
  type ListElasticsearchInstanceTypesResponse,
} from "../models/list-elasticsearch-instance-types-response.js";
import {
  listElasticsearchVersionsResponseSchema,
  type ListElasticsearchVersionsResponse,
} from "../models/list-elasticsearch-versions-response.js";
import {
  listVpcEndpointAccessResponseSchema,
  type ListVpcEndpointAccessResponse,
} from "../models/list-vpc-endpoint-access-response.js";
import {
  listVpcEndpointsForDomainResponseSchema,
  type ListVpcEndpointsForDomainResponse,
} from "../models/list-vpc-endpoints-for-domain-response.js";
import {
  opensearchDomainAuthorizeVpcEndpointAccess202111RequestSchema,
  type OpensearchDomainAuthorizeVpcEndpointAccess202111Request,
} from "../models/opensearch-domain-authorize-vpc-endpoint-access202111-request.js";
import {
  opensearchDomainRevokeVpcEndpointAccess202111RequestSchema,
  type OpensearchDomainRevokeVpcEndpointAccess202111Request,
} from "../models/opensearch-domain-revoke-vpc-endpoint-access202111-request.js";
import {
  purchaseReservedElasticsearchInstanceOfferingResponseSchema,
  type PurchaseReservedElasticsearchInstanceOfferingResponse,
} from "../models/purchase-reserved-elasticsearch-instance-offering-response.js";
import {
  rejectInboundCrossClusterSearchConnectionResponseSchema,
  type RejectInboundCrossClusterSearchConnectionResponse,
} from "../models/reject-inbound-cross-cluster-search-connection-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startElasticsearchServiceSoftwareUpdateResponseSchema,
  type StartElasticsearchServiceSoftwareUpdateResponse,
} from "../models/start-elasticsearch-service-software-update-response.js";
import {
  updateElasticsearchDomainConfigResponseSchema,
  type UpdateElasticsearchDomainConfigResponse,
} from "../models/update-elasticsearch-domain-config-response.js";
import {
  updateVpcEndpointResponseSchema,
  type UpdateVpcEndpointResponse,
} from "../models/update-vpc-endpoint-response.js";
import {
  upgradeElasticsearchDomainResponseSchema,
  type UpgradeElasticsearchDomainResponse,
} from "../models/upgrade-elasticsearch-domain-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Es {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Es.AcceptInboundCrossClusterSearchConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptInboundCrossClusterSearchConnection(
    request: Es.AcceptInboundCrossClusterSearchConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AcceptInboundCrossClusterSearchConnectionResponse,
    Es.AcceptInboundCrossClusterSearchConnectionError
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
        errorFactory: Es.AcceptInboundCrossClusterSearchConnectionError,
      },
      options,
    );
  }

  /**
   * Authorize Vpc Endpoint Access
   *
   * @remarks
   * Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC
   * endpoint.
   *
   * @returns Success
   *
   * @throws {@link Es.AuthorizeVpcEndpointAccessError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  authorizeVpcEndpointAccess(
    request: Es.AuthorizeVpcEndpointAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/authorizeVpcEndpointAccess",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainAuthorizeVpcEndpointAccess202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: authorizeVpcEndpointAccessResponseSchema },
        errorFactory: Es.AuthorizeVpcEndpointAccessError,
      },
      options,
    );
  }

  /**
   * Authorize Vpc Endpoint Access
   *
   * @remarks
   * Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC
   * endpoint.
   *
   * @returns Success
   *
   * @throws {@link Es.AuthorizeVpcEndpointAccess1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  authorizeVpcEndpointAccess1(
    request: Es.AuthorizeVpcEndpointAccess1Request,
    options?: RequestOptions,
  ): ApiPromise<AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccess1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/authorizeVpcEndpointAccess",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomainAuthorizeVpcEndpointAccess201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: authorizeVpcEndpointAccessResponseSchema },
        errorFactory: Es.AuthorizeVpcEndpointAccess1Error,
      },
      options,
    );
  }

  /**
   * Cancel Elasticsearch Service Software Update
   *
   * @remarks
   * Cancels a scheduled service software update for an Amazon ES domain. You can only perform this
   * operation before the AutomatedUpdateDate and when the UpdateStatus is in the PENDING_UPDATE
   * state.
   *
   * @returns Success
   *
   * @throws {@link Es.CancelElasticsearchServiceSoftwareUpdateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelElasticsearchServiceSoftwareUpdate(
    request: Es.CancelElasticsearchServiceSoftwareUpdateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CancelElasticsearchServiceSoftwareUpdateResponse,
    Es.CancelElasticsearchServiceSoftwareUpdateError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/serviceSoftwareUpdate/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esServiceSoftwareUpdateCancel201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelElasticsearchServiceSoftwareUpdateResponseSchema },
        errorFactory: Es.CancelElasticsearchServiceSoftwareUpdateError,
      },
      options,
    );
  }

  /**
   * Create Elasticsearch Domain
   *
   * @remarks
   * Creates a new Elasticsearch domain. For more information, see Creating Elasticsearch Domains in
   * the Amazon Elasticsearch Service Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Es.CreateElasticsearchDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createElasticsearchDomain(
    request: Es.CreateElasticsearchDomainRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateElasticsearchDomainResponse, Es.CreateElasticsearchDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/es/domain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomain201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createElasticsearchDomainResponseSchema },
        errorFactory: Es.CreateElasticsearchDomainError,
      },
      options,
    );
  }

  /**
   * Create Outbound Cross Cluster Search Connection
   *
   * @remarks
   * Creates a new cross-cluster search connection from a source domain to a destination domain.
   *
   * @returns Success
   *
   * @throws {@link Es.CreateOutboundCrossClusterSearchConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createOutboundCrossClusterSearchConnection(
    request: Es.CreateOutboundCrossClusterSearchConnectionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateOutboundCrossClusterSearchConnectionResponse,
    Es.CreateOutboundCrossClusterSearchConnectionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/ccs/outboundConnection",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esCcsOutboundConnection201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createOutboundCrossClusterSearchConnectionResponseSchema },
        errorFactory: Es.CreateOutboundCrossClusterSearchConnectionError,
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
   * @throws {@link Es.CreateVpcEndpointError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createVpcEndpoint(
    request: Es.CreateVpcEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateVpcEndpointResponse, Es.CreateVpcEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/es/vpcEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esVpcEndpoints201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVpcEndpointResponseSchema },
        errorFactory: Es.CreateVpcEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Elasticsearch Domain
   *
   * @remarks
   * Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is
   * deleted, it cannot be recovered.
   *
   * @returns Success
   *
   * @throws {@link Es.DeleteElasticsearchDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteElasticsearchDomain(
    request: Es.DeleteElasticsearchDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteElasticsearchDomainResponse, Es.DeleteElasticsearchDomainError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteElasticsearchDomainResponseSchema },
        errorFactory: Es.DeleteElasticsearchDomainError,
      },
      options,
    );
  }

  /**
   * Delete Elasticsearch Service Role
   *
   * @remarks
   * Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC
   * domains. Role deletion will fail if any existing VPC domains use the role. You must delete any
   * such Elasticsearch domains before deleting the role. See Deleting Elasticsearch Service Role in
   * VPC Endpoints for Amazon Elasticsearch Service Domains.
   *
   * @returns Success
   *
   * @throws {@link Es.DeleteElasticsearchServiceRoleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteElasticsearchServiceRole(
    options?: RequestOptions,
  ): ApiPromise<string, Es.DeleteElasticsearchServiceRoleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/es/role"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Es.DeleteElasticsearchServiceRoleError,
      },
      options,
    );
  }

  /**
   * Delete Inbound Cross Cluster Search Connection
   *
   * @remarks
   * Allows the destination domain owner to delete an existing inbound cross-cluster search
   * connection.
   *
   * @returns Success
   *
   * @throws {@link Es.DeleteInboundCrossClusterSearchConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInboundCrossClusterSearchConnection(
    request: Es.DeleteInboundCrossClusterSearchConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteInboundCrossClusterSearchConnectionResponse,
    Es.DeleteInboundCrossClusterSearchConnectionError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}",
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
        success: { kind: "json", schema: deleteInboundCrossClusterSearchConnectionResponseSchema },
        errorFactory: Es.DeleteInboundCrossClusterSearchConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Outbound Cross Cluster Search Connection
   *
   * @remarks
   * Allows the source domain owner to delete an existing outbound cross-cluster search connection.
   *
   * @returns Success
   *
   * @throws {@link Es.DeleteOutboundCrossClusterSearchConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteOutboundCrossClusterSearchConnection(
    request: Es.DeleteOutboundCrossClusterSearchConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteOutboundCrossClusterSearchConnectionResponse,
    Es.DeleteOutboundCrossClusterSearchConnectionError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/ccs/outboundConnection/{CrossClusterSearchConnectionId}",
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
        success: { kind: "json", schema: deleteOutboundCrossClusterSearchConnectionResponseSchema },
        errorFactory: Es.DeleteOutboundCrossClusterSearchConnectionError,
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
   * @throws {@link Es.DeleteVpcEndpointError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVpcEndpoint(
    request: Es.DeleteVpcEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteVpcEndpointResponse, Es.DeleteVpcEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/vpcEndpoints/{VpcEndpointId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "VpcEndpointId", value: request.vpcEndpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteVpcEndpointResponseSchema },
        errorFactory: Es.DeleteVpcEndpointError,
      },
      options,
    );
  }

  /**
   * Describe Domain Auto Tunes
   *
   * @remarks
   * Returns the list of optimizations that Auto-Tune has made to an Amazon OpenSearch Service
   * domain. For more information, see Auto-Tune for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeDomainAutoTunesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainAutoTunes(
    request: Es.DescribeDomainAutoTunesRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/autoTunes",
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
        success: { kind: "json", schema: describeDomainAutoTunesResponseSchema },
        errorFactory: Es.DescribeDomainAutoTunesError,
      },
      options,
    );
  }

  /**
   * Describe Domain Auto Tunes
   *
   * @remarks
   * Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune
   * action type, description, severity, and scheduled date.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeDomainAutoTunes1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainAutoTunes1(
    request: Es.DescribeDomainAutoTunes1Request,
    options?: RequestOptions,
  ): ApiPromise<EsDescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunes1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/autoTunes",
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
        success: { kind: "json", schema: esDescribeDomainAutoTunesResponseSchema },
        errorFactory: Es.DescribeDomainAutoTunes1Error,
      },
      options,
    );
  }

  /**
   * Describe Domain Change Progress
   *
   * @remarks
   * Returns information about the current blue/green deployment happening on an Amazon OpenSearch
   * Service domain. For more information, see Making configuration changes in Amazon OpenSearch
   * Service.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeDomainChangeProgressError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainChangeProgress(
    request: Es.DescribeDomainChangeProgressRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/progress",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "changeid", value: request.changeid, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainChangeProgressResponseSchema },
        errorFactory: Es.DescribeDomainChangeProgressError,
      },
      options,
    );
  }

  /**
   * Describe Domain Change Progress
   *
   * @remarks
   * Returns information about the current blue/green deployment happening on a domain, including a
   * change ID, status, and progress stages.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeDomainChangeProgress1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainChangeProgress1(
    request: Es.DescribeDomainChangeProgress1Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgress1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/progress",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "changeid", value: request.changeid, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDomainChangeProgressResponseSchema },
        errorFactory: Es.DescribeDomainChangeProgress1Error,
      },
      options,
    );
  }

  /**
   * Describe Elasticsearch Domain
   *
   * @remarks
   * Returns domain configuration information about the specified Elasticsearch domain, including
   * the domain ID, domain endpoint, and domain ARN.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeElasticsearchDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeElasticsearchDomain(
    request: Es.DescribeElasticsearchDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeElasticsearchDomainResponse, Es.DescribeElasticsearchDomainError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeElasticsearchDomainResponseSchema },
        errorFactory: Es.DescribeElasticsearchDomainError,
      },
      options,
    );
  }

  /**
   * Describe Elasticsearch Domain Config
   *
   * @remarks
   * Provides cluster configuration information about the specified Elasticsearch domain, such as
   * the state, creation date, update version, and update date for cluster options.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeElasticsearchDomainConfig2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeElasticsearchDomainConfig2(
    request: Es.DescribeElasticsearchDomainConfig2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeElasticsearchDomainConfigResponse, Es.DescribeElasticsearchDomainConfig2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeElasticsearchDomainConfigResponseSchema },
        errorFactory: Es.DescribeElasticsearchDomainConfig2Error,
      },
      options,
    );
  }

  /**
   * Describe Elasticsearch Domains
   *
   * @remarks
   * Returns domain configuration information about the specified Elasticsearch domains, including
   * the domain ID, domain endpoint, and domain ARN.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeElasticsearchDomainsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeElasticsearchDomains(
    request: Es.DescribeElasticsearchDomainsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeElasticsearchDomainsResponse, Es.DescribeElasticsearchDomainsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/es/domain-info"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomainInfo201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeElasticsearchDomainsResponseSchema },
        errorFactory: Es.DescribeElasticsearchDomainsError,
      },
      options,
    );
  }

  /**
   * Describe Elasticsearch Instance Type Limits
   *
   * @remarks
   * Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying
   * existing Domain, specify the DomainName to know what Limits are supported for modifying.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeElasticsearchInstanceTypeLimitsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeElasticsearchInstanceTypeLimits(
    request: Es.DescribeElasticsearchInstanceTypeLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeElasticsearchInstanceTypeLimitsResponse,
    Es.DescribeElasticsearchInstanceTypeLimitsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/instanceTypeLimits/{ElasticsearchVersion}/{InstanceType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "InstanceType",
            value: request.instanceType,
            schema: instanceTypeDescribeElasticsearchInstanceTypeLimitsSchema,
          },
          { name: "ElasticsearchVersion", value: request.elasticsearchVersion, schema: s.string() },
        ],
        query: [{ name: "domainName", value: request.domainName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeElasticsearchInstanceTypeLimitsResponseSchema },
        errorFactory: Es.DescribeElasticsearchInstanceTypeLimitsError,
      },
      options,
    );
  }

  /**
   * Describe Inbound Cross Cluster Search Connections
   *
   * @remarks
   * Lists all the inbound cross-cluster search connections for a destination domain.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeInboundCrossClusterSearchConnectionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInboundCrossClusterSearchConnections(
    request: Es.DescribeInboundCrossClusterSearchConnectionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeInboundCrossClusterSearchConnectionsResponse,
    Es.DescribeInboundCrossClusterSearchConnectionsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/ccs/inboundConnection/search",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esCcsInboundConnectionSearch201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeInboundCrossClusterSearchConnectionsResponseSchema },
        errorFactory: Es.DescribeInboundCrossClusterSearchConnectionsError,
      },
      options,
    );
  }

  /**
   * Describe Outbound Cross Cluster Search Connections
   *
   * @remarks
   * Lists all the outbound cross-cluster search connections for a source domain.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeOutboundCrossClusterSearchConnectionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOutboundCrossClusterSearchConnections(
    request: Es.DescribeOutboundCrossClusterSearchConnectionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeOutboundCrossClusterSearchConnectionsResponse,
    Es.DescribeOutboundCrossClusterSearchConnectionsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/ccs/outboundConnection/search",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esCcsOutboundConnectionSearch201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeOutboundCrossClusterSearchConnectionsResponseSchema },
        errorFactory: Es.DescribeOutboundCrossClusterSearchConnectionsError,
      },
      options,
    );
  }

  /**
   * Describe Reserved Elasticsearch Instance Offerings
   *
   * @remarks
   * Lists available reserved Elasticsearch instance offerings.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeReservedElasticsearchInstanceOfferingsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeReservedElasticsearchInstanceOfferings(
    request: Es.DescribeReservedElasticsearchInstanceOfferingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeReservedElasticsearchInstanceOfferingsResponse,
    Es.DescribeReservedElasticsearchInstanceOfferingsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/reservedInstanceOfferings",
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
        success: { kind: "json", schema: describeReservedElasticsearchInstanceOfferingsResponseSchema },
        errorFactory: Es.DescribeReservedElasticsearchInstanceOfferingsError,
      },
      options,
    );
  }

  /**
   * Describe Reserved Elasticsearch Instances
   *
   * @remarks
   * Returns information about reserved Elasticsearch instances for this account.
   *
   * @returns Success
   *
   * @throws {@link Es.DescribeReservedElasticsearchInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeReservedElasticsearchInstances(
    request: Es.DescribeReservedElasticsearchInstancesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeReservedElasticsearchInstancesResponse,
    Es.DescribeReservedElasticsearchInstancesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/reservedInstances",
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
        success: { kind: "json", schema: describeReservedElasticsearchInstancesResponseSchema },
        errorFactory: Es.DescribeReservedElasticsearchInstancesError,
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
   * @throws {@link Es.DescribeVpcEndpointsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeVpcEndpoints(
    request: Es.DescribeVpcEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeVpcEndpointsResponse, Es.DescribeVpcEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/vpcEndpoints/describe",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esVpcEndpointsDescribe201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeVpcEndpointsResponseSchema },
        errorFactory: Es.DescribeVpcEndpointsError,
      },
      options,
    );
  }

  /**
   * Get Compatible Elasticsearch Versions
   *
   * @remarks
   * Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a
   * DomainName to get all upgrade compatible Elasticsearch versions for that specific domain.
   *
   * @returns Success
   *
   * @throws {@link Es.GetCompatibleElasticsearchVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCompatibleElasticsearchVersions(
    request: Es.GetCompatibleElasticsearchVersionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCompatibleElasticsearchVersionsResponse, Es.GetCompatibleElasticsearchVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/compatibleVersions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "domainName", value: request.domainName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCompatibleElasticsearchVersionsResponseSchema },
        errorFactory: Es.GetCompatibleElasticsearchVersionsError,
      },
      options,
    );
  }

  /**
   * Get Upgrade History
   *
   * @remarks
   * Retrieves the complete history of the last 10 upgrades performed on an Amazon OpenSearch
   * Service domain.
   *
   * @returns Success
   *
   * @throws {@link Es.GetUpgradeHistoryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getUpgradeHistory(
    request: Es.GetUpgradeHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetUpgradeHistoryResponse, Es.GetUpgradeHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/upgradeDomain/{DomainName}/history",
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
        success: { kind: "json", schema: getUpgradeHistoryResponseSchema },
        errorFactory: Es.GetUpgradeHistoryError,
      },
      options,
    );
  }

  /**
   * Get Upgrade History
   *
   * @remarks
   * Retrieves the complete history of the last 10 upgrades that were performed on the domain.
   *
   * @returns Success
   *
   * @throws {@link Es.GetUpgradeHistory1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getUpgradeHistory1(
    request: Es.GetUpgradeHistory1Request,
    options?: RequestOptions,
  ): ApiPromise<EsGetUpgradeHistoryResponse, Es.GetUpgradeHistory1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/upgradeDomain/{DomainName}/history",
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
        success: { kind: "json", schema: esGetUpgradeHistoryResponseSchema },
        errorFactory: Es.GetUpgradeHistory1Error,
      },
      options,
    );
  }

  /**
   * Get Upgrade Status
   *
   * @remarks
   * Returns the most recent status of the last upgrade or upgrade eligibility check performed on an
   * Amazon OpenSearch Service domain.
   *
   * @returns Success
   *
   * @throws {@link Es.GetUpgradeStatusError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getUpgradeStatus(
    request: Es.GetUpgradeStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetUpgradeStatusResponse, Es.GetUpgradeStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/upgradeDomain/{DomainName}/status",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getUpgradeStatusResponseSchema },
        errorFactory: Es.GetUpgradeStatusError,
      },
      options,
    );
  }

  /**
   * Get Upgrade Status
   *
   * @remarks
   * Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed
   * on the domain.
   *
   * @returns Success
   *
   * @throws {@link Es.GetUpgradeStatus1Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getUpgradeStatus1(
    request: Es.GetUpgradeStatus1Request,
    options?: RequestOptions,
  ): ApiPromise<EsGetUpgradeStatusResponse, Es.GetUpgradeStatus1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/upgradeDomain/{DomainName}/status",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esGetUpgradeStatusResponseSchema },
        errorFactory: Es.GetUpgradeStatus1Error,
      },
      options,
    );
  }

  /**
   * List Elasticsearch Instance Types
   *
   * @remarks
   * List all Elasticsearch instance types that are supported for given ElasticsearchVersion
   *
   * @returns Success
   *
   * @throws {@link Es.ListElasticsearchInstanceTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listElasticsearchInstanceTypes(
    request: Es.ListElasticsearchInstanceTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListElasticsearchInstanceTypesResponse, Es.ListElasticsearchInstanceTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/instanceTypes/{ElasticsearchVersion}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ElasticsearchVersion", value: request.elasticsearchVersion, schema: s.string() },
        ],
        query: [
          { name: "domainName", value: request.domainName, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listElasticsearchInstanceTypesResponseSchema },
        errorFactory: Es.ListElasticsearchInstanceTypesError,
      },
      options,
    );
  }

  /**
   * List Elasticsearch Versions
   *
   * @remarks
   * List all supported Elasticsearch versions
   *
   * @returns Success
   *
   * @throws {@link Es.ListElasticsearchVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listElasticsearchVersions(
    request: Es.ListElasticsearchVersionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListElasticsearchVersionsResponse, Es.ListElasticsearchVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/es/versions"),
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
        success: { kind: "json", schema: listElasticsearchVersionsResponseSchema },
        errorFactory: Es.ListElasticsearchVersionsError,
      },
      options,
    );
  }

  /**
   * List Vpc Endpoint Access
   *
   * @remarks
   * Retrieves information about each Amazon Web Services principal that is allowed to access a
   * given Amazon OpenSearch Service domain through the use of an interface VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link Es.ListVpcEndpointAccessError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVpcEndpointAccess(
    request: Es.ListVpcEndpointAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<ListVpcEndpointAccessResponse, Es.ListVpcEndpointAccessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/listVpcEndpointAccess",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listVpcEndpointAccessResponseSchema },
        errorFactory: Es.ListVpcEndpointAccessError,
      },
      options,
    );
  }

  /**
   * List Vpc Endpoint Access
   *
   * @remarks
   * Retrieves information about each principal that is allowed to access a given Amazon OpenSearch
   * Service domain through the use of an interface VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link Es.ListVpcEndpointAccess1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVpcEndpointAccess1(
    request: Es.ListVpcEndpointAccess1Request,
    options?: RequestOptions,
  ): ApiPromise<EsListVpcEndpointAccessResponse, Es.ListVpcEndpointAccess1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/listVpcEndpointAccess",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esListVpcEndpointAccessResponseSchema },
        errorFactory: Es.ListVpcEndpointAccess1Error,
      },
      options,
    );
  }

  /**
   * List Vpc Endpoints
   *
   * @remarks
   * Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and
   * Region.
   *
   * @returns Success
   *
   * @throws {@link Es.ListVpcEndpointsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVpcEndpoints(
    request: Es.ListVpcEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EsListVpcEndpointsResponse, Es.ListVpcEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/es/vpcEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esListVpcEndpointsResponseSchema },
        errorFactory: Es.ListVpcEndpointsError,
      },
      options,
    );
  }

  /**
   * List Vpc Endpoints For Domain
   *
   * @remarks
   * Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular
   * domain.
   *
   * @returns Success
   *
   * @throws {@link Es.ListVpcEndpointsForDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVpcEndpointsForDomain(
    request: Es.ListVpcEndpointsForDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<ListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomainError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/vpcEndpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listVpcEndpointsForDomainResponseSchema },
        errorFactory: Es.ListVpcEndpointsForDomainError,
      },
      options,
    );
  }

  /**
   * List Vpc Endpoints For Domain
   *
   * @remarks
   * Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular
   * domain.
   *
   * @returns Success
   *
   * @throws {@link Es.ListVpcEndpointsForDomain1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVpcEndpointsForDomain1(
    request: Es.ListVpcEndpointsForDomain1Request,
    options?: RequestOptions,
  ): ApiPromise<EsListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomain1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/vpcEndpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esListVpcEndpointsForDomainResponseSchema },
        errorFactory: Es.ListVpcEndpointsForDomain1Error,
      },
      options,
    );
  }

  /**
   * Purchase Reserved Elasticsearch Instance Offering
   *
   * @remarks
   * Allows you to purchase reserved Elasticsearch instances.
   *
   * @returns Success
   *
   * @throws {@link Es.PurchaseReservedElasticsearchInstanceOfferingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  purchaseReservedElasticsearchInstanceOffering(
    request: Es.PurchaseReservedElasticsearchInstanceOfferingRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    PurchaseReservedElasticsearchInstanceOfferingResponse,
    Es.PurchaseReservedElasticsearchInstanceOfferingError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/purchaseReservedInstanceOffering",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esPurchaseReservedInstanceOffering201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: purchaseReservedElasticsearchInstanceOfferingResponseSchema },
        errorFactory: Es.PurchaseReservedElasticsearchInstanceOfferingError,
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
   * @throws {@link Es.RejectInboundCrossClusterSearchConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectInboundCrossClusterSearchConnection(
    request: Es.RejectInboundCrossClusterSearchConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    RejectInboundCrossClusterSearchConnectionResponse,
    Es.RejectInboundCrossClusterSearchConnectionError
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
        errorFactory: Es.RejectInboundCrossClusterSearchConnectionError,
      },
      options,
    );
  }

  /**
   * Revoke Vpc Endpoint Access
   *
   * @remarks
   * Revokes access to an Amazon OpenSearch Service domain that was provided through an interface
   * VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link Es.RevokeVpcEndpointAccessError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  revokeVpcEndpointAccess(
    request: Es.RevokeVpcEndpointAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Es.RevokeVpcEndpointAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/domain/{DomainName}/revokeVpcEndpointAccess",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchDomainRevokeVpcEndpointAccess202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Es.RevokeVpcEndpointAccessError,
      },
      options,
    );
  }

  /**
   * Revoke Vpc Endpoint Access
   *
   * @remarks
   * Revokes access to an Amazon OpenSearch Service domain that was provided through an interface
   * VPC endpoint.
   *
   * @returns Success
   *
   * @throws {@link Es.RevokeVpcEndpointAccess1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  revokeVpcEndpointAccess1(
    request: Es.RevokeVpcEndpointAccess1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Es.RevokeVpcEndpointAccess1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/revokeVpcEndpointAccess",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomainRevokeVpcEndpointAccess201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Es.RevokeVpcEndpointAccess1Error,
      },
      options,
    );
  }

  /**
   * Start Elasticsearch Service Software Update
   *
   * @remarks
   * Schedules a service software update for an Amazon ES domain.
   *
   * @returns Success
   *
   * @throws {@link Es.StartElasticsearchServiceSoftwareUpdateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startElasticsearchServiceSoftwareUpdate(
    request: Es.StartElasticsearchServiceSoftwareUpdateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartElasticsearchServiceSoftwareUpdateResponse,
    Es.StartElasticsearchServiceSoftwareUpdateError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/serviceSoftwareUpdate/start",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esServiceSoftwareUpdateStart201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startElasticsearchServiceSoftwareUpdateResponseSchema },
        errorFactory: Es.StartElasticsearchServiceSoftwareUpdateError,
      },
      options,
    );
  }

  /**
   * Update Elasticsearch Domain Config
   *
   * @remarks
   * Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting
   * the instance type and the number of instances.
   *
   * @returns Success
   *
   * @throws {@link Es.UpdateElasticsearchDomainConfig2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateElasticsearchDomainConfig2(
    request: Es.UpdateElasticsearchDomainConfig2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateElasticsearchDomainConfigResponse, Es.UpdateElasticsearchDomainConfig2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/domain/{DomainName}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esDomainConfig201511RequestAmazonOpenSearchServiceEsApiSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateElasticsearchDomainConfigResponseSchema },
        errorFactory: Es.UpdateElasticsearchDomainConfig2Error,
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
   * @throws {@link Es.UpdateVpcEndpointError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateVpcEndpoint(
    request: Es.UpdateVpcEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateVpcEndpointResponse, Es.UpdateVpcEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/vpcEndpoints/update",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esVpcEndpointsUpdate201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateVpcEndpointResponseSchema },
        errorFactory: Es.UpdateVpcEndpointError,
      },
      options,
    );
  }

  /**
   * Upgrade Elasticsearch Domain
   *
   * @remarks
   * Allows you to either upgrade your domain or perform an Upgrade eligibility check to a
   * compatible Elasticsearch version.
   *
   * @returns Success
   *
   * @throws {@link Es.UpgradeElasticsearchDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  upgradeElasticsearchDomain(
    request: Es.UpgradeElasticsearchDomainRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpgradeElasticsearchDomainResponse, Es.UpgradeElasticsearchDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/es/upgradeDomain",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => esUpgradeDomain201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: upgradeElasticsearchDomainResponseSchema },
        errorFactory: Es.UpgradeElasticsearchDomainError,
      },
      options,
    );
  }
}

export namespace Es {
  export type AcceptInboundCrossClusterSearchConnectionRequest = {
    /** The id of the inbound connection that you want to accept. */
    crossClusterSearchConnectionId: string;
  };

  export class AcceptInboundCrossClusterSearchConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<AcceptInboundCrossClusterSearchConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type AuthorizeVpcEndpointAccessRequest = {
    /** The name of the OpenSearch Service domain to provide access to. */
    domainName: string;
    body?: OpensearchDomainAuthorizeVpcEndpointAccess202111Request;
  };

  export class AuthorizeVpcEndpointAccessError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AuthorizeVpcEndpointAccessError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type AuthorizeVpcEndpointAccess1Request = {
    /** The name of the OpenSearch Service domain to provide access to. */
    domainName: string;
    body?: EsDomainAuthorizeVpcEndpointAccess201511Request;
  };

  export class AuthorizeVpcEndpointAccess1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AuthorizeVpcEndpointAccess1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CancelElasticsearchServiceSoftwareUpdateRequest = {
    body?: EsServiceSoftwareUpdateCancel201511Request;
  };

  export class CancelElasticsearchServiceSoftwareUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelElasticsearchServiceSoftwareUpdateError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CreateElasticsearchDomainRequest = {
    body?: EsDomain201511Request;
  };

  export class CreateElasticsearchDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateElasticsearchDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CreateOutboundCrossClusterSearchConnectionRequest = {
    body?: EsCcsOutboundConnection201511Request;
  };

  export class CreateOutboundCrossClusterSearchConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOutboundCrossClusterSearchConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CreateVpcEndpointRequest = {
    body?: EsVpcEndpoints201511Request;
  };

  export class CreateVpcEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcEndpointError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DeleteElasticsearchDomainRequest = {
    /** The name of the Elasticsearch domain that you want to permanently delete. */
    domainName: string;
  };

  export class DeleteElasticsearchDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteElasticsearchDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export class DeleteElasticsearchServiceRoleError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteElasticsearchServiceRoleError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DeleteInboundCrossClusterSearchConnectionRequest = {
    /** The id of the inbound connection that you want to permanently delete. */
    crossClusterSearchConnectionId: string;
  };

  export class DeleteInboundCrossClusterSearchConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInboundCrossClusterSearchConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type DeleteOutboundCrossClusterSearchConnectionRequest = {
    /** The id of the outbound connection that you want to permanently delete. */
    crossClusterSearchConnectionId: string;
  };

  export class DeleteOutboundCrossClusterSearchConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOutboundCrossClusterSearchConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type DeleteVpcEndpointRequest = {
    /** The unique identifier of the endpoint to be deleted. */
    vpcEndpointId: string;
  };

  export class DeleteVpcEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcEndpointError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeDomainAutoTunesRequest = {
    /** Name of the domain that you want Auto-Tune details about. */
    domainName: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial DescribeDomainAutoTunes operation returns a nextToken, you can include the
     * returned nextToken in subsequent DescribeDomainAutoTunes operations, which returns results in
     * the next page.
     */
    nextToken?: string;
  };

  export class DescribeDomainAutoTunesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainAutoTunesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeDomainAutoTunes1Request = {
    /** Specifies the domain name for which you want Auto-Tune action details. */
    domainName: string;
    /**
     * Set this value to limit the number of results returned. If not specified, defaults to 100.
     */
    maxResults?: number;
    /**
     * NextToken is sent in case the earlier API call results contain the NextToken. It is used for
     * pagination.
     */
    nextToken?: string;
  };

  export class DescribeDomainAutoTunes1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainAutoTunes1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeDomainChangeProgressRequest = {
    /** The name of the domain to get progress information for. */
    domainName: string;
    /**
     * The specific change ID for which you want to get progress information. If omitted, the
     * request returns information about the most recent configuration change.
     */
    changeid?: string;
  };

  export class DescribeDomainChangeProgressError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainChangeProgressError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeDomainChangeProgress1Request = {
    /** The domain you want to get the progress information about. */
    domainName: string;
    /**
     * The specific change ID for which you want to get progress information. This is an optional
     * parameter. If omitted, the service returns information about the most recent configuration
     * change.
     */
    changeid?: string;
  };

  export class DescribeDomainChangeProgress1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainChangeProgress1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeElasticsearchDomainRequest = {
    /** The name of the Elasticsearch domain for which you want information. */
    domainName: string;
  };

  export class DescribeElasticsearchDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeElasticsearchDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeElasticsearchDomainConfig2Request = {
    /** The Elasticsearch domain that you want to get information about. */
    domainName: string;
  };

  export class DescribeElasticsearchDomainConfig2Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeElasticsearchDomainConfig2Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribeElasticsearchDomainsRequest = {
    body?: EsDomainInfo201511Request;
  };

  export class DescribeElasticsearchDomainsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeElasticsearchDomainsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribeElasticsearchInstanceTypeLimitsRequest = {
    /** The instance type for an Elasticsearch cluster for which Elasticsearch Limits are needed. */
    instanceType: InstanceTypeDescribeElasticsearchInstanceTypeLimits;
    /** Version of Elasticsearch for which Limits are needed. */
    elasticsearchVersion: string;
    /**
     * DomainName represents the name of the Domain that we are trying to modify. This should be
     * present only if we are querying for Elasticsearch Limits for existing domain.
     */
    domainName?: string;
  };

  export class DescribeElasticsearchInstanceTypeLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidTypeException", InvalidTypeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeElasticsearchInstanceTypeLimitsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 409, kind: "invalidTypeException", decode: { kind: "json", schema: invalidTypeExceptionSchema } },
    ];
  }

  export type DescribeInboundCrossClusterSearchConnectionsRequest = {
    body?: EsCcsInboundConnectionSearch201511Request;
  };

  export class DescribeInboundCrossClusterSearchConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"invalidPaginationTokenException", InvalidPaginationTokenException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInboundCrossClusterSearchConnectionsError> = [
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

  export type DescribeOutboundCrossClusterSearchConnectionsRequest = {
    body?: EsCcsOutboundConnectionSearch201511Request;
  };

  export class DescribeOutboundCrossClusterSearchConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"invalidPaginationTokenException", InvalidPaginationTokenException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOutboundCrossClusterSearchConnectionsError> = [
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

  export type DescribeReservedElasticsearchInstanceOfferingsRequest = {
    /**
     * The offering identifier filter value. Use this parameter to show only the available offering
     * that matches the specified reservation identifier.
     */
    offeringId?: string;
    /**
     * Set this value to limit the number of results returned. If not specified, defaults to 100.
     */
    maxResults?: number;
    /**
     * NextToken should be sent in case if earlier API call produced result containing NextToken. It
     * is used for pagination.
     */
    nextToken?: string;
  };

  export class DescribeReservedElasticsearchInstanceOfferingsError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReservedElasticsearchInstanceOfferingsError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeReservedElasticsearchInstancesRequest = {
    /**
     * The reserved instance identifier filter value. Use this parameter to show only the
     * reservation that matches the specified reserved Elasticsearch instance ID.
     */
    reservationId?: string;
    /**
     * Set this value to limit the number of results returned. If not specified, defaults to 100.
     */
    maxResults?: number;
    /**
     * NextToken should be sent in case if earlier API call produced result containing NextToken. It
     * is used for pagination.
     */
    nextToken?: string;
  };

  export class DescribeReservedElasticsearchInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReservedElasticsearchInstancesError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeVpcEndpointsRequest = {
    body?: EsVpcEndpointsDescribe201511Request;
  };

  export class DescribeVpcEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVpcEndpointsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetCompatibleElasticsearchVersionsRequest = {
    domainName?: string;
  };

  export class GetCompatibleElasticsearchVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCompatibleElasticsearchVersionsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetUpgradeHistoryRequest = {
    /** The name of an existing domain. */
    domainName: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial GetUpgradeHistory operation returns a nextToken, you can include the returned
     * nextToken in subsequent GetUpgradeHistory operations, which returns results in the next page.
     */
    nextToken?: string;
  };

  export class GetUpgradeHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUpgradeHistoryError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetUpgradeHistory1Request = {
    domainName: string;
    maxResults?: number;
    nextToken?: string;
  };

  export class GetUpgradeHistory1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUpgradeHistory1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetUpgradeStatusRequest = {
    /** The domain of the domain to get upgrade status information for. */
    domainName: string;
  };

  export class GetUpgradeStatusError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUpgradeStatusError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetUpgradeStatus1Request = {
    domainName: string;
  };

  export class GetUpgradeStatus1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUpgradeStatus1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListElasticsearchInstanceTypesRequest = {
    /**
     * Version of Elasticsearch for which list of supported elasticsearch instance types are needed.
     */
    elasticsearchVersion: string;
    /**
     * DomainName represents the name of the Domain that we are trying to modify. This should be
     * present only if we are querying for list of available Elasticsearch instance types when
     * modifying existing domain.
     */
    domainName?: string;
    /**
     * Set this value to limit the number of results returned. Value provided must be greater than
     * 30 else it wont be honored.
     */
    maxResults?: number;
    /**
     * NextToken should be sent in case if earlier API call produced result containing NextToken. It
     * is used for pagination.
     */
    nextToken?: string;
  };

  export class ListElasticsearchInstanceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListElasticsearchInstanceTypesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListElasticsearchVersionsRequest = {
    /**
     * Set this value to limit the number of results returned. Value provided must be greater than
     * 10 else it wont be honored.
     */
    maxResults?: number;
    nextToken?: string;
  };

  export class ListElasticsearchVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListElasticsearchVersionsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListVpcEndpointAccessRequest = {
    /** The name of the OpenSearch Service domain to retrieve access information for. */
    domainName: string;
    /**
     * If your initial ListVpcEndpointAccess operation returns a nextToken, you can include the
     * returned nextToken in subsequent ListVpcEndpointAccess operations, which returns results in
     * the next page.
     */
    nextToken?: string;
  };

  export class ListVpcEndpointAccessError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcEndpointAccessError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListVpcEndpointAccess1Request = {
    /** The name of the OpenSearch Service domain to retrieve access information for. */
    domainName: string;
    /** Provides an identifier to allow retrieval of paginated results. */
    nextToken?: string;
  };

  export class ListVpcEndpointAccess1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcEndpointAccess1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListVpcEndpointsRequest = {
    /** Identifier to allow retrieval of paginated results. */
    nextToken?: string;
  };

  export class ListVpcEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcEndpointsError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListVpcEndpointsForDomainRequest = {
    /** The name of the domain to list associated VPC endpoints for. */
    domainName: string;
    /**
     * If your initial ListEndpointsForDomain operation returns a nextToken, you can include the
     * returned nextToken in subsequent ListEndpointsForDomain operations, which returns results in
     * the next page.
     */
    nextToken?: string;
  };

  export class ListVpcEndpointsForDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcEndpointsForDomainError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type ListVpcEndpointsForDomain1Request = {
    /** Name of the ElasticSearch domain whose VPC endpoints are to be listed. */
    domainName: string;
    /** Provides an identifier to allow retrieval of paginated results. */
    nextToken?: string;
  };

  export class ListVpcEndpointsForDomain1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVpcEndpointsForDomain1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type PurchaseReservedElasticsearchInstanceOfferingRequest = {
    body?: EsPurchaseReservedInstanceOffering201511Request;
  };

  export class PurchaseReservedElasticsearchInstanceOfferingError extends ApiError {
    declare readonly payload:
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PurchaseReservedElasticsearchInstanceOfferingError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RejectInboundCrossClusterSearchConnectionRequest = {
    /** The id of the inbound connection that you want to reject. */
    crossClusterSearchConnectionId: string;
  };

  export class RejectInboundCrossClusterSearchConnectionError extends ApiError {
    declare readonly payload: Declared<"disabledOperationException", DisabledOperationException> | Undeclared;

    static readonly errors: ErrorDecoders<RejectInboundCrossClusterSearchConnectionError> = [
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
    ];
  }

  export type RevokeVpcEndpointAccessRequest = {
    /** The name of the OpenSearch Service domain. */
    domainName: string;
    body?: OpensearchDomainRevokeVpcEndpointAccess202111Request;
  };

  export class RevokeVpcEndpointAccessError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeVpcEndpointAccessError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type RevokeVpcEndpointAccess1Request = {
    /** The name of the OpenSearch Service domain. */
    domainName: string;
    body?: EsDomainRevokeVpcEndpointAccess201511Request;
  };

  export class RevokeVpcEndpointAccess1Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeVpcEndpointAccess1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type StartElasticsearchServiceSoftwareUpdateRequest = {
    body?: EsServiceSoftwareUpdateStart201511Request;
  };

  export class StartElasticsearchServiceSoftwareUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartElasticsearchServiceSoftwareUpdateError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateElasticsearchDomainConfig2Request = {
    /** The name of the Elasticsearch domain that you are updating. */
    domainName: string;
    body?: EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi;
  };

  export class UpdateElasticsearchDomainConfig2Error extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidTypeException", InvalidTypeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateElasticsearchDomainConfig2Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 409, kind: "invalidTypeException", decode: { kind: "json", schema: invalidTypeExceptionSchema } },
    ];
  }

  export type UpdateVpcEndpointRequest = {
    body?: EsVpcEndpointsUpdate201511Request;
  };

  export class UpdateVpcEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVpcEndpointError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type UpgradeElasticsearchDomainRequest = {
    body?: EsUpgradeDomain201511Request;
  };

  export class UpgradeElasticsearchDomainError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpgradeElasticsearchDomainError> = [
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

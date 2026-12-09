<!-- Generated file — do not edit; regenerated with the SDK. -->

# OpenSearch — operations

Accessor: `client.openSearch` · Source: `src/resources/open-search.ts` · 44 operations · Request and error types: namespace `OpenSearch`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addDirectQueryDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addDirectQueryDataSource(request?: OpenSearch.AddDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise<AddDirectQueryDataSourceResponse, OpenSearch.AddDirectQueryDataSourceError>`
- **Wire**: `POST /2021-01-01/opensearch/directQueryDataSource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddDirectQueryDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.AddDirectQueryDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.AddDirectQueryDataSourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchDirectQueryDataSource202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDirectQueryDataSource202111Request` | `opensearchDirectQueryDataSource202111RequestSchema` | `src/models/opensearch-direct-query-data-source202111-request.ts` |
| `AddDirectQueryDataSourceResponse` | `addDirectQueryDataSourceResponseSchema` | `src/models/add-direct-query-data-source-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### cancelServiceSoftwareUpdate

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelServiceSoftwareUpdate(request?: OpenSearch.CancelServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise<CancelServiceSoftwareUpdateResponse, OpenSearch.CancelServiceSoftwareUpdateError>`
- **Wire**: `POST /2021-01-01/opensearch/serviceSoftwareUpdate/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelServiceSoftwareUpdateResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.CancelServiceSoftwareUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.CancelServiceSoftwareUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchServiceSoftwareUpdateCancel202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchServiceSoftwareUpdateCancel202111Request` | `opensearchServiceSoftwareUpdateCancel202111RequestSchema` | `src/models/opensearch-service-software-update-cancel202111-request.ts` |
| `CancelServiceSoftwareUpdateResponse` | `cancelServiceSoftwareUpdateResponseSchema` | `src/models/cancel-service-software-update-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### compareDomainConfiguration

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `compareDomainConfiguration(request?: OpenSearch.CompareDomainConfigurationRequest, options?: RequestOptions): ApiPromise<CompareDomainConfigurationResponse, OpenSearch.CompareDomainConfigurationError>`
- **Wire**: `POST /2021-01-01/opensearch/compareDomainConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CompareDomainConfigurationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.CompareDomainConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.CompareDomainConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchCompareDomainConfiguration202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchCompareDomainConfiguration202111Request` | `opensearchCompareDomainConfiguration202111RequestSchema` | `src/models/opensearch-compare-domain-configuration202111-request.ts` |
| `CompareDomainConfigurationResponse` | `compareDomainConfigurationResponseSchema` | `src/models/compare-domain-configuration-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createApplication

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createApplication(request?: OpenSearch.CreateApplicationRequest, options?: RequestOptions): ApiPromise<CreateApplicationResponse, OpenSearch.CreateApplicationError>`
- **Wire**: `POST /2021-01-01/opensearch/application`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApplicationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.CreateApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchApplication202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchApplication202111Request` | `opensearchApplication202111RequestSchema` | `src/models/opensearch-application202111-request.ts` |
| `CreateApplicationResponse` | `createApplicationResponseSchema` | `src/models/create-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### createDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDomain(request?: OpenSearch.CreateDomainRequest, options?: RequestOptions): ApiPromise<CreateDomainResponse, OpenSearch.CreateDomainError>`
- **Wire**: `POST /2021-01-01/opensearch/domain`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.CreateDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.CreateDomainRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchDomain202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomain202111Request` | `opensearchDomain202111RequestSchema` | `src/models/opensearch-domain202111-request.ts` |
| `CreateDomainResponse` | `createDomainResponseSchema` | `src/models/create-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### createOutboundConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createOutboundConnection(request?: OpenSearch.CreateOutboundConnectionRequest, options?: RequestOptions): ApiPromise<CreateOutboundConnectionResponse, OpenSearch.CreateOutboundConnectionError>`
- **Wire**: `POST /2021-01-01/opensearch/cc/outboundConnection`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateOutboundConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.CreateOutboundConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.CreateOutboundConnectionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchCcOutboundConnection202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchCcOutboundConnection202111Request` | `opensearchCcOutboundConnection202111RequestSchema` | `src/models/opensearch-cc-outbound-connection202111-request.ts` |
| `CreateOutboundConnectionResponse` | `createOutboundConnectionResponseSchema` | `src/models/create-outbound-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### createVpcEndpoint2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createVpcEndpoint2(request?: OpenSearch.CreateVpcEndpoint2Request, options?: RequestOptions): ApiPromise<CreateVpcEndpointResponse, OpenSearch.CreateVpcEndpoint2Error>`
- **Wire**: `POST /2021-01-01/opensearch/vpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVpcEndpointResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.CreateVpcEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.CreateVpcEndpoint2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchVpcEndpoints202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchVpcEndpoints202111Request` | `opensearchVpcEndpoints202111RequestSchema` | `src/models/opensearch-vpc-endpoints202111-request.ts` |
| `CreateVpcEndpointResponse` | `createVpcEndpointResponseSchema` | `src/models/create-vpc-endpoint-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### deleteApplication

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApplication(request: OpenSearch.DeleteApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, OpenSearch.DeleteApplicationError>`
- **Wire**: `DELETE /2021-01-01/opensearch/application/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DeleteApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### deleteDirectQueryDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDirectQueryDataSource(request: OpenSearch.DeleteDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise<string, OpenSearch.DeleteDirectQueryDataSourceError>`
- **Wire**: `DELETE /2021-01-01/opensearch/directQueryDataSource/{DataSourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DeleteDirectQueryDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DeleteDirectQueryDataSourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSourceName` | `path` | `DataSourceName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### deleteDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDomain(request: OpenSearch.DeleteDomainRequest, options?: RequestOptions): ApiPromise<DeleteDomainResponse, OpenSearch.DeleteDomainError>`
- **Wire**: `DELETE /2021-01-01/opensearch/domain/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DeleteDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DeleteDomainRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDomainResponse` | `deleteDomainResponseSchema` | `src/models/delete-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteInboundConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInboundConnection(request: OpenSearch.DeleteInboundConnectionRequest, options?: RequestOptions): ApiPromise<DeleteInboundConnectionResponse, OpenSearch.DeleteInboundConnectionError>`
- **Wire**: `DELETE /2021-01-01/opensearch/cc/inboundConnection/{ConnectionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteInboundConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DeleteInboundConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DeleteInboundConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteInboundConnectionResponse` | `deleteInboundConnectionResponseSchema` | `src/models/delete-inbound-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### deleteOutboundConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteOutboundConnection(request: OpenSearch.DeleteOutboundConnectionRequest, options?: RequestOptions): ApiPromise<DeleteOutboundConnectionResponse, OpenSearch.DeleteOutboundConnectionError>`
- **Wire**: `DELETE /2021-01-01/opensearch/cc/outboundConnection/{ConnectionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteOutboundConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DeleteOutboundConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DeleteOutboundConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteOutboundConnectionResponse` | `deleteOutboundConnectionResponseSchema` | `src/models/delete-outbound-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### deleteVpcEndpoint2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteVpcEndpoint2(request: OpenSearch.DeleteVpcEndpoint2Request, options?: RequestOptions): ApiPromise<DeleteVpcEndpointResponse, OpenSearch.DeleteVpcEndpoint2Error>`
- **Wire**: `DELETE /2021-01-01/opensearch/vpcEndpoints/{VpcEndpointId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteVpcEndpointResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DeleteVpcEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DeleteVpcEndpoint2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `vpcEndpointId` | `path` | `VpcEndpointId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteVpcEndpointResponse` | `deleteVpcEndpointResponseSchema` | `src/models/delete-vpc-endpoint-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomain(request: OpenSearch.DescribeDomainRequest, options?: RequestOptions): ApiPromise<DescribeDomainResponse, OpenSearch.DescribeDomainError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeDomainRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainResponse` | `describeDomainResponseSchema` | `src/models/describe-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeDomains

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomains(request?: OpenSearch.DescribeDomainsRequest, options?: RequestOptions): ApiPromise<DescribeDomainsResponse, OpenSearch.DescribeDomainsError>`
- **Wire**: `POST /2021-01-01/opensearch/domain-info`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeDomainsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeDomainsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchDomainInfo202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainInfo202111Request` | `opensearchDomainInfo202111RequestSchema` | `src/models/opensearch-domain-info202111-request.ts` |
| `DescribeDomainsResponse` | `describeDomainsResponseSchema` | `src/models/describe-domains-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeInboundConnections

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeInboundConnections(request?: OpenSearch.DescribeInboundConnectionsRequest, options?: RequestOptions): ApiPromise<DescribeInboundConnectionsResponse, OpenSearch.DescribeInboundConnectionsError>`
- **Wire**: `POST /2021-01-01/opensearch/cc/inboundConnection/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeInboundConnectionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeInboundConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"invalidPaginationTokenException"` [400] `InvalidPaginationTokenException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeInboundConnectionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchCcInboundConnectionSearch202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchCcInboundConnectionSearch202111Request` | `opensearchCcInboundConnectionSearch202111RequestSchema` | `src/models/opensearch-cc-inbound-connection-search202111-request.ts` |
| `DescribeInboundConnectionsResponse` | `describeInboundConnectionsResponseSchema` | `src/models/describe-inbound-connections-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InvalidPaginationTokenException` | `invalidPaginationTokenExceptionSchema` | `src/models/invalid-pagination-token-exception.ts` |

### describeInsightDetails

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeInsightDetails(request?: OpenSearch.DescribeInsightDetailsRequest, options?: RequestOptions): ApiPromise<DescribeInsightDetailsResponse, OpenSearch.DescribeInsightDetailsError>`
- **Wire**: `POST /2021-01-01/opensearch/insight-details`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeInsightDetailsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeInsightDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeInsightDetailsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchInsightDetails202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchInsightDetails202111Request` | `opensearchInsightDetails202111RequestSchema` | `src/models/opensearch-insight-details202111-request.ts` |
| `DescribeInsightDetailsResponse` | `describeInsightDetailsResponseSchema` | `src/models/describe-insight-details-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeInstanceTypeLimits

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeInstanceTypeLimits(request: OpenSearch.DescribeInstanceTypeLimitsRequest, options?: RequestOptions): ApiPromise<DescribeInstanceTypeLimitsResponse, OpenSearch.DescribeInstanceTypeLimitsError>`
- **Wire**: `GET /2021-01-01/opensearch/instanceTypeLimits/{EngineVersion}/{InstanceType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeInstanceTypeLimitsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeInstanceTypeLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"invalidTypeException"` [409] `InvalidTypeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeInstanceTypeLimitsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceType` | `path` | `InstanceType` | `InstanceTypeDescribeInstanceTypeLimits` | yes |
| `engineVersion` | `path` | `EngineVersion` | `string` | yes |
| `domainName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceTypeDescribeInstanceTypeLimits` | `instanceTypeDescribeInstanceTypeLimitsSchema` | `src/models/instance-type-describe-instance-type-limits.ts` |
| `DescribeInstanceTypeLimitsResponse` | `describeInstanceTypeLimitsResponseSchema` | `src/models/describe-instance-type-limits-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidTypeException` | `invalidTypeExceptionSchema` | `src/models/invalid-type-exception.ts` |

### describeOutboundConnections

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeOutboundConnections(request?: OpenSearch.DescribeOutboundConnectionsRequest, options?: RequestOptions): ApiPromise<DescribeOutboundConnectionsResponse, OpenSearch.DescribeOutboundConnectionsError>`
- **Wire**: `POST /2021-01-01/opensearch/cc/outboundConnection/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeOutboundConnectionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeOutboundConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"invalidPaginationTokenException"` [400] `InvalidPaginationTokenException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeOutboundConnectionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchCcOutboundConnectionSearch202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchCcOutboundConnectionSearch202111Request` | `opensearchCcOutboundConnectionSearch202111RequestSchema` | `src/models/opensearch-cc-outbound-connection-search202111-request.ts` |
| `DescribeOutboundConnectionsResponse` | `describeOutboundConnectionsResponseSchema` | `src/models/describe-outbound-connections-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InvalidPaginationTokenException` | `invalidPaginationTokenExceptionSchema` | `src/models/invalid-pagination-token-exception.ts` |

### describeReservedInstanceOfferings

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeReservedInstanceOfferings(request?: OpenSearch.DescribeReservedInstanceOfferingsRequest, options?: RequestOptions): ApiPromise<DescribeReservedInstanceOfferingsResponse, OpenSearch.DescribeReservedInstanceOfferingsError>`
- **Wire**: `GET /2021-01-01/opensearch/reservedInstanceOfferings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeReservedInstanceOfferingsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeReservedInstanceOfferingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeReservedInstanceOfferingsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `offeringId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReservedInstanceOfferingsResponse` | `describeReservedInstanceOfferingsResponseSchema` | `src/models/describe-reserved-instance-offerings-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeReservedInstances

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeReservedInstances(request?: OpenSearch.DescribeReservedInstancesRequest, options?: RequestOptions): ApiPromise<DescribeReservedInstancesResponse, OpenSearch.DescribeReservedInstancesError>`
- **Wire**: `GET /2021-01-01/opensearch/reservedInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeReservedInstancesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeReservedInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeReservedInstancesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `reservationId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReservedInstancesResponse` | `describeReservedInstancesResponseSchema` | `src/models/describe-reserved-instances-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeVpcEndpoints2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeVpcEndpoints2(request?: OpenSearch.DescribeVpcEndpoints2Request, options?: RequestOptions): ApiPromise<DescribeVpcEndpointsResponse, OpenSearch.DescribeVpcEndpoints2Error>`
- **Wire**: `POST /2021-01-01/opensearch/vpcEndpoints/describe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeVpcEndpointsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.DescribeVpcEndpoints2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.DescribeVpcEndpoints2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchVpcEndpointsDescribe202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchVpcEndpointsDescribe202111Request` | `opensearchVpcEndpointsDescribe202111RequestSchema` | `src/models/opensearch-vpc-endpoints-describe202111-request.ts` |
| `DescribeVpcEndpointsResponse` | `describeVpcEndpointsResponseSchema` | `src/models/describe-vpc-endpoints-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getApplication

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApplication(request: OpenSearch.GetApplicationRequest, options?: RequestOptions): ApiPromise<GetApplicationResponse, OpenSearch.GetApplicationError>`
- **Wire**: `GET /2021-01-01/opensearch/application/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApplicationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.GetApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.GetApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApplicationResponse` | `getApplicationResponseSchema` | `src/models/get-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getCompatibleVersions

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCompatibleVersions(request?: OpenSearch.GetCompatibleVersionsRequest, options?: RequestOptions): ApiPromise<GetCompatibleVersionsResponse, OpenSearch.GetCompatibleVersionsError>`
- **Wire**: `GET /2021-01-01/opensearch/compatibleVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCompatibleVersionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.GetCompatibleVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.GetCompatibleVersionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCompatibleVersionsResponse` | `getCompatibleVersionsResponseSchema` | `src/models/get-compatible-versions-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getDefaultApplicationSetting

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDefaultApplicationSetting(options?: RequestOptions): ApiPromise<GetDefaultApplicationSettingResponse, OpenSearch.GetDefaultApplicationSettingError>`
- **Wire**: `GET /2021-01-01/opensearch/defaultApplicationSetting`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDefaultApplicationSettingResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.GetDefaultApplicationSettingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDefaultApplicationSettingResponse` | `getDefaultApplicationSettingResponseSchema` | `src/models/get-default-application-setting-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDirectQueryDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDirectQueryDataSource(request: OpenSearch.GetDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise<GetDirectQueryDataSourceResponse, OpenSearch.GetDirectQueryDataSourceError>`
- **Wire**: `GET /2021-01-01/opensearch/directQueryDataSource/{DataSourceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDirectQueryDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.GetDirectQueryDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.GetDirectQueryDataSourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSourceName` | `path` | `DataSourceName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDirectQueryDataSourceResponse` | `getDirectQueryDataSourceResponseSchema` | `src/models/get-direct-query-data-source-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getMigration

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getMigration(request: OpenSearch.GetMigrationRequest, options?: RequestOptions): ApiPromise<GetMigrationResponse, OpenSearch.GetMigrationError>`
- **Wire**: `GET /2021-01-01/opensearch/app-migrations/{migrationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMigrationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.GetMigrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.GetMigrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `migrationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMigrationResponse` | `getMigrationResponseSchema` | `src/models/get-migration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### insightFeedback

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `insightFeedback(request?: OpenSearch.InsightFeedbackRequest, options?: RequestOptions): ApiPromise<InsightFeedbackResponse, OpenSearch.InsightFeedbackError>`
- **Wire**: `POST /2021-01-01/opensearch/insight-feedback`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InsightFeedbackResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.InsightFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.InsightFeedbackRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchInsightFeedback202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchInsightFeedback202111Request` | `opensearchInsightFeedback202111RequestSchema` | `src/models/opensearch-insight-feedback202111-request.ts` |
| `InsightFeedbackResponse` | `insightFeedbackResponseSchema` | `src/models/insight-feedback-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listApplications

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listApplications(request?: OpenSearch.ListApplicationsRequest, options?: RequestOptions): ApiPromise<ListApplicationsResponse, OpenSearch.ListApplicationsError>`
- **Wire**: `GET /2021-01-01/opensearch/list-applications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.ListApplicationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `statuses` | `query` | `StatusListApplications[]` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListApplications` | `statusListApplicationsSchema` | `src/models/status-list-applications.ts` |
| `ListApplicationsResponse` | `listApplicationsResponseSchema` | `src/models/list-applications-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listDirectQueryDataSources

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDirectQueryDataSources(request?: OpenSearch.ListDirectQueryDataSourcesRequest, options?: RequestOptions): ApiPromise<ListDirectQueryDataSourcesResponse, OpenSearch.ListDirectQueryDataSourcesError>`
- **Wire**: `GET /2021-01-01/opensearch/directQueryDataSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDirectQueryDataSourcesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.ListDirectQueryDataSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.ListDirectQueryDataSourcesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nexttoken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDirectQueryDataSourcesResponse` | `listDirectQueryDataSourcesResponseSchema` | `src/models/list-direct-query-data-sources-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listInsights

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInsights(request?: OpenSearch.ListInsightsRequest, options?: RequestOptions): ApiPromise<ListInsightsResponse, OpenSearch.ListInsightsError>`
- **Wire**: `POST /2021-01-01/opensearch/insights`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListInsightsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.ListInsightsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.ListInsightsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchInsights202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchInsights202111Request` | `opensearchInsights202111RequestSchema` | `src/models/opensearch-insights202111-request.ts` |
| `ListInsightsResponse` | `listInsightsResponseSchema` | `src/models/list-insights-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listInstanceTypeDetails

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInstanceTypeDetails(request: OpenSearch.ListInstanceTypeDetailsRequest, options?: RequestOptions): ApiPromise<ListInstanceTypeDetailsResponse, OpenSearch.ListInstanceTypeDetailsError>`
- **Wire**: `GET /2021-01-01/opensearch/instanceTypeDetails/{EngineVersion}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInstanceTypeDetailsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.ListInstanceTypeDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.ListInstanceTypeDetailsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `engineVersion` | `path` | `EngineVersion` | `string` | yes |
| `domainName` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `retrieveAZs` | `query` | — | `boolean` | no |
| `instanceType` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInstanceTypeDetailsResponse` | `listInstanceTypeDetailsResponseSchema` | `src/models/list-instance-type-details-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listMigrations

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listMigrations(request: OpenSearch.ListMigrationsRequest, options?: RequestOptions): ApiPromise<ListMigrationsResponse, OpenSearch.ListMigrationsError>`
- **Wire**: `GET /2021-01-01/opensearch/app-migrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMigrationsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.ListMigrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.ListMigrationsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `query` | `string` | yes |
| `status` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMigrationsResponse` | `listMigrationsResponseSchema` | `src/models/list-migrations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listVersions

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVersions(request?: OpenSearch.ListVersionsRequest, options?: RequestOptions): ApiPromise<ListVersionsResponse, OpenSearch.ListVersionsError>`
- **Wire**: `GET /2021-01-01/opensearch/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVersionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.ListVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.ListVersionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVersionsResponse` | `listVersionsResponseSchema` | `src/models/list-versions-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listVpcEndpoints2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVpcEndpoints2(request?: OpenSearch.ListVpcEndpoints2Request, options?: RequestOptions): ApiPromise<ListVpcEndpointsResponse, OpenSearch.ListVpcEndpoints2Error>`
- **Wire**: `GET /2021-01-01/opensearch/vpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVpcEndpointsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.ListVpcEndpoints2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.ListVpcEndpoints2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVpcEndpointsResponse` | `listVpcEndpointsResponseSchema` | `src/models/list-vpc-endpoints-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### purchaseReservedInstanceOffering

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `purchaseReservedInstanceOffering(request?: OpenSearch.PurchaseReservedInstanceOfferingRequest, options?: RequestOptions): ApiPromise<PurchaseReservedInstanceOfferingResponse, OpenSearch.PurchaseReservedInstanceOfferingError>`
- **Wire**: `POST /2021-01-01/opensearch/purchaseReservedInstanceOffering`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PurchaseReservedInstanceOfferingResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.PurchaseReservedInstanceOfferingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.PurchaseReservedInstanceOfferingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchPurchaseReservedInstanceOffering202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchPurchaseReservedInstanceOffering202111Request` | `opensearchPurchaseReservedInstanceOffering202111RequestSchema` | `src/models/opensearch-purchase-reserved-instance-offering202111-request.ts` |
| `PurchaseReservedInstanceOfferingResponse` | `purchaseReservedInstanceOfferingResponseSchema` | `src/models/purchase-reserved-instance-offering-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putDefaultApplicationSetting

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putDefaultApplicationSetting(request?: OpenSearch.PutDefaultApplicationSettingRequest, options?: RequestOptions): ApiPromise<PutDefaultApplicationSettingResponse, OpenSearch.PutDefaultApplicationSettingError>`
- **Wire**: `PUT /2021-01-01/opensearch/defaultApplicationSetting`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutDefaultApplicationSettingResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.PutDefaultApplicationSettingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.PutDefaultApplicationSettingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchDefaultApplicationSetting202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDefaultApplicationSetting202111Request` | `opensearchDefaultApplicationSetting202111RequestSchema` | `src/models/opensearch-default-application-setting202111-request.ts` |
| `PutDefaultApplicationSettingResponse` | `putDefaultApplicationSettingResponseSchema` | `src/models/put-default-application-setting-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### rollbackServiceSoftwareUpdate

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rollbackServiceSoftwareUpdate(request?: OpenSearch.RollbackServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise<RollbackServiceSoftwareUpdateResponse, OpenSearch.RollbackServiceSoftwareUpdateError>`
- **Wire**: `POST /2021-01-01/opensearch/serviceSoftwareUpdate/rollback`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RollbackServiceSoftwareUpdateResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.RollbackServiceSoftwareUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.RollbackServiceSoftwareUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchServiceSoftwareUpdateRollback202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchServiceSoftwareUpdateRollback202111Request` | `opensearchServiceSoftwareUpdateRollback202111RequestSchema` | `src/models/opensearch-service-software-update-rollback202111-request.ts` |
| `RollbackServiceSoftwareUpdateResponse` | `rollbackServiceSoftwareUpdateResponseSchema` | `src/models/rollback-service-software-update-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### startMigration

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startMigration(request?: OpenSearch.StartMigrationRequest, options?: RequestOptions): ApiPromise<StartMigrationResponse, OpenSearch.StartMigrationError>`
- **Wire**: `POST /2021-01-01/opensearch/app-migrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartMigrationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.StartMigrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.StartMigrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchAppMigrations202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchAppMigrations202111Request` | `opensearchAppMigrations202111RequestSchema` | `src/models/opensearch-app-migrations202111-request.ts` |
| `StartMigrationResponse` | `startMigrationResponseSchema` | `src/models/start-migration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startServiceSoftwareUpdate

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startServiceSoftwareUpdate(request?: OpenSearch.StartServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise<StartServiceSoftwareUpdateResponse, OpenSearch.StartServiceSoftwareUpdateError>`
- **Wire**: `POST /2021-01-01/opensearch/serviceSoftwareUpdate/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartServiceSoftwareUpdateResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.StartServiceSoftwareUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.StartServiceSoftwareUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchServiceSoftwareUpdateStart202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchServiceSoftwareUpdateStart202111Request` | `opensearchServiceSoftwareUpdateStart202111RequestSchema` | `src/models/opensearch-service-software-update-start202111-request.ts` |
| `StartServiceSoftwareUpdateResponse` | `startServiceSoftwareUpdateResponseSchema` | `src/models/start-service-software-update-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateApplication

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateApplication(request: OpenSearch.UpdateApplicationRequest, options?: RequestOptions): ApiPromise<UpdateApplicationResponse, OpenSearch.UpdateApplicationError>`
- **Wire**: `PUT /2021-01-01/opensearch/application/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateApplicationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.UpdateApplicationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `OpensearchApplication202111RequestUpdateApplication` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchApplication202111RequestUpdateApplication` | `opensearchApplication202111RequestUpdateApplicationSchema` | `src/models/opensearch-application202111-request-update-application.ts` |
| `UpdateApplicationResponse` | `updateApplicationResponseSchema` | `src/models/update-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### updateDirectQueryDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDirectQueryDataSource(request: OpenSearch.UpdateDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise<UpdateDirectQueryDataSourceResponse, OpenSearch.UpdateDirectQueryDataSourceError>`
- **Wire**: `PUT /2021-01-01/opensearch/directQueryDataSource/{DataSourceName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDirectQueryDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.UpdateDirectQueryDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.UpdateDirectQueryDataSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataSourceName` | `path` | `DataSourceName` | `string` | yes |
| `body` | `body` | — | `OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource` | `opensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSourceSchema` | `src/models/opensearch-direct-query-data-source202111-request-update-direct-query-data-source.ts` |
| `UpdateDirectQueryDataSourceResponse` | `updateDirectQueryDataSourceResponseSchema` | `src/models/update-direct-query-data-source-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### updateVpcEndpoint2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateVpcEndpoint2(request?: OpenSearch.UpdateVpcEndpoint2Request, options?: RequestOptions): ApiPromise<UpdateVpcEndpointResponse, OpenSearch.UpdateVpcEndpoint2Error>`
- **Wire**: `POST /2021-01-01/opensearch/vpcEndpoints/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVpcEndpointResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.UpdateVpcEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.UpdateVpcEndpoint2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchVpcEndpointsUpdate202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchVpcEndpointsUpdate202111Request` | `opensearchVpcEndpointsUpdate202111RequestSchema` | `src/models/opensearch-vpc-endpoints-update202111-request.ts` |
| `UpdateVpcEndpointResponse` | `updateVpcEndpointResponseSchema` | `src/models/update-vpc-endpoint-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### upgradeDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `upgradeDomain(request?: OpenSearch.UpgradeDomainRequest, options?: RequestOptions): ApiPromise<UpgradeDomainResponse, OpenSearch.UpgradeDomainError>`
- **Wire**: `POST /2021-01-01/opensearch/upgradeDomain`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpgradeDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `OpenSearch.UpgradeDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenSearch.UpgradeDomainRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpensearchUpgradeDomain202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchUpgradeDomain202111Request` | `opensearchUpgradeDomain202111RequestSchema` | `src/models/opensearch-upgrade-domain202111-request.ts` |
| `UpgradeDomainResponse` | `upgradeDomainResponseSchema` | `src/models/upgrade-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |


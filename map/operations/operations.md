<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 29 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptInboundConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `acceptInboundConnection(request: Operations.AcceptInboundConnectionRequest, options?: RequestOptions): ApiPromise<AcceptInboundConnectionResponse, Operations.AcceptInboundConnectionError>`
- **Wire**: `PUT /2021-01-01/opensearch/cc/inboundConnection/{ConnectionId}/accept`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcceptInboundConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.AcceptInboundConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcceptInboundConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AcceptInboundConnectionResponse` | `acceptInboundConnectionResponseSchema` | `src/models/accept-inbound-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### acceptInboundCrossClusterSearchConnection2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `acceptInboundCrossClusterSearchConnection2(request: Operations.AcceptInboundCrossClusterSearchConnection2Request, options?: RequestOptions): ApiPromise<AcceptInboundCrossClusterSearchConnectionResponse, Operations.AcceptInboundCrossClusterSearchConnection2Error>`
- **Wire**: `PUT /2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}/accept`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcceptInboundCrossClusterSearchConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.AcceptInboundCrossClusterSearchConnection2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcceptInboundCrossClusterSearchConnection2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `crossClusterSearchConnectionId` | `path` | `CrossClusterSearchConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AcceptInboundCrossClusterSearchConnectionResponse` | `acceptInboundCrossClusterSearchConnectionResponseSchema` | `src/models/accept-inbound-cross-cluster-search-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### attachDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `attachDataSource(request: Operations.AttachDataSourceRequest, options?: RequestOptions): ApiPromise<AttachDataSourceResponse, Operations.AttachDataSourceError>`
- **Wire**: `POST /2021-01-01/opensearch/application/{id}/attachDataSource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AttachDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.AttachDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AttachDataSourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `OpensearchApplicationAttachDataSource202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchApplicationAttachDataSource202111Request` | `opensearchApplicationAttachDataSource202111RequestSchema` | `src/models/opensearch-application-attach-data-source202111-request.ts` |
| `AttachDataSourceResponse` | `attachDataSourceResponseSchema` | `src/models/attach-data-source-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetEffectiveLifecyclePolicy

- **Signature**: `batchGetEffectiveLifecyclePolicy(request: Operations.BatchGetEffectiveLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.BatchGetEffectiveLifecyclePolicyError>`
- **Wire**: `POST /#BatchGetEffectiveLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.BatchGetEffectiveLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetEffectiveLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceOperationsApi` | `xAmzTargetAmazonOpenSearchServiceOperationsApiSchema` | `src/models/xamz-target-amazon-open-search-service-operations-api.ts` |

### batchGetVpcEndpoint

- **Signature**: `batchGetVpcEndpoint(request: Operations.BatchGetVpcEndpointRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.BatchGetVpcEndpointError>`
- **Wire**: `POST /#BatchGetVpcEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.BatchGetVpcEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetVpcEndpointRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetVpcEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetVpcEndpoint` | `xAmzTargetBatchGetVpcEndpointSchema` | `src/models/xamz-target-batch-get-vpc-endpoint.ts` |

### describeDataSourceAttachment

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDataSourceAttachment(request: Operations.DescribeDataSourceAttachmentRequest, options?: RequestOptions): ApiPromise<DescribeDataSourceAttachmentResponse, Operations.DescribeDataSourceAttachmentError>`
- **Wire**: `POST /2021-01-01/opensearch/application/{id}/describeDataSourceAttachment`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeDataSourceAttachmentResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.DescribeDataSourceAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDataSourceAttachmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `OpensearchApplicationDescribeDataSourceAttachment202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchApplicationDescribeDataSourceAttachment202111Request` | `opensearchApplicationDescribeDataSourceAttachment202111RequestSchema` | `src/models/opensearch-application-describe-data-source-attachment202111-request.ts` |
| `DescribeDataSourceAttachmentResponse` | `describeDataSourceAttachmentResponseSchema` | `src/models/describe-data-source-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeDomainHealth

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainHealth(request: Operations.DescribeDomainHealthRequest, options?: RequestOptions): ApiPromise<DescribeDomainHealthResponse, Operations.DescribeDomainHealthError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/health`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainHealthResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.DescribeDomainHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDomainHealthRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainHealthResponse` | `describeDomainHealthResponseSchema` | `src/models/describe-domain-health-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeDomainNodes

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainNodes(request: Operations.DescribeDomainNodesRequest, options?: RequestOptions): ApiPromise<DescribeDomainNodesResponse, Operations.DescribeDomainNodesError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/nodes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainNodesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.DescribeDomainNodesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDomainNodesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainNodesResponse` | `describeDomainNodesResponseSchema` | `src/models/describe-domain-nodes-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeDryRunProgress

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDryRunProgress(request: Operations.DescribeDryRunProgressRequest, options?: RequestOptions): ApiPromise<DescribeDryRunProgressResponse, Operations.DescribeDryRunProgressError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/dryRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDryRunProgressResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.DescribeDryRunProgressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDryRunProgressRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `dryRunId` | `query` | — | `string` | no |
| `loadDryRunConfig` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDryRunProgressResponse` | `describeDryRunProgressResponseSchema` | `src/models/describe-dry-run-progress-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### detachDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `detachDataSource(request: Operations.DetachDataSourceRequest, options?: RequestOptions): ApiPromise<DetachDataSourceResponse, Operations.DetachDataSourceError>`
- **Wire**: `POST /2021-01-01/opensearch/application/{id}/detachDataSource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DetachDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.DetachDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DetachDataSourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `OpensearchApplicationDetachDataSource202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchApplicationDetachDataSource202111Request` | `opensearchApplicationDetachDataSource202111RequestSchema` | `src/models/opensearch-application-detach-data-source202111-request.ts` |
| `DetachDataSourceResponse` | `detachDataSourceResponseSchema` | `src/models/detach-data-source-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAccountSettings

- **Signature**: `getAccountSettings(request: Operations.GetAccountSettingsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountSettingsError>`
- **Wire**: `POST /#GetAccountSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.GetAccountSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccountSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccountSettings` | `xAmzTargetGetAccountSettingsSchema` | `src/models/xamz-target-get-account-settings.ts` |

### getDomainMaintenanceStatus

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDomainMaintenanceStatus(request: Operations.GetDomainMaintenanceStatusRequest, options?: RequestOptions): ApiPromise<GetDomainMaintenanceStatusResponse, Operations.GetDomainMaintenanceStatusError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/domainMaintenance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDomainMaintenanceStatusResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.GetDomainMaintenanceStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDomainMaintenanceStatusRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maintenanceId` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainMaintenanceStatusResponse` | `getDomainMaintenanceStatusResponseSchema` | `src/models/get-domain-maintenance-status-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getPackageVersionHistory

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPackageVersionHistory(request: Operations.GetPackageVersionHistoryRequest, options?: RequestOptions): ApiPromise<GetPackageVersionHistoryResponse, Operations.GetPackageVersionHistoryError>`
- **Wire**: `GET /2021-01-01/packages/{PackageID}/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPackageVersionHistoryResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.GetPackageVersionHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPackageVersionHistoryRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPackageVersionHistoryResponse` | `getPackageVersionHistoryResponseSchema` | `src/models/get-package-version-history-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getPackageVersionHistory1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPackageVersionHistory1(request: Operations.GetPackageVersionHistory1Request, options?: RequestOptions): ApiPromise<EsGetPackageVersionHistoryResponse, Operations.GetPackageVersionHistory1Error>`
- **Wire**: `GET /2015-01-01/packages/{PackageID}/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsGetPackageVersionHistoryResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.GetPackageVersionHistory1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPackageVersionHistory1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsGetPackageVersionHistoryResponse` | `esGetPackageVersionHistoryResponseSchema` | `src/models/es-get-package-version-history-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getPoliciesStats

- **Signature**: `getPoliciesStats(request: Operations.GetPoliciesStatsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetPoliciesStatsError>`
- **Wire**: `POST /#GetPoliciesStats`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.GetPoliciesStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPoliciesStatsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPoliciesStats` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPoliciesStats` | `xAmzTargetGetPoliciesStatsSchema` | `src/models/xamz-target-get-policies-stats.ts` |

### listDataSourceAttachments

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataSourceAttachments(request: Operations.ListDataSourceAttachmentsRequest, options?: RequestOptions): ApiPromise<ListDataSourceAttachmentsResponse, Operations.ListDataSourceAttachmentsError>`
- **Wire**: `POST /2021-01-01/opensearch/application/{id}/listDataSourceAttachments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDataSourceAttachmentsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.ListDataSourceAttachmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDataSourceAttachmentsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `OpensearchApplicationListDataSourceAttachments202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchApplicationListDataSourceAttachments202111Request` | `opensearchApplicationListDataSourceAttachments202111RequestSchema` | `src/models/opensearch-application-list-data-source-attachments202111-request.ts` |
| `ListDataSourceAttachmentsResponse` | `listDataSourceAttachmentsResponseSchema` | `src/models/list-data-source-attachments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDomainMaintenances

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainMaintenances(request: Operations.ListDomainMaintenancesRequest, options?: RequestOptions): ApiPromise<ListDomainMaintenancesResponse, Operations.ListDomainMaintenancesError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/domainMaintenances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainMaintenancesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.ListDomainMaintenancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDomainMaintenancesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `action` | `query` | — | `ActionListDomainMaintenances` | no |
| `status` | `query` | — | `StatusListDomainMaintenances` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListDomainMaintenances` | `actionListDomainMaintenancesSchema` | `src/models/action-list-domain-maintenances.ts` |
| `StatusListDomainMaintenances` | `statusListDomainMaintenancesSchema` | `src/models/status-list-domain-maintenances.ts` |
| `ListDomainMaintenancesResponse` | `listDomainMaintenancesResponseSchema` | `src/models/list-domain-maintenances-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listScheduledActions

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listScheduledActions(request: Operations.ListScheduledActionsRequest, options?: RequestOptions): ApiPromise<ListScheduledActionsResponse, Operations.ListScheduledActionsError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/scheduledActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListScheduledActionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.ListScheduledActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListScheduledActionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListScheduledActionsResponse` | `listScheduledActionsResponseSchema` | `src/models/list-scheduled-actions-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### rejectInboundConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rejectInboundConnection(request: Operations.RejectInboundConnectionRequest, options?: RequestOptions): ApiPromise<RejectInboundConnectionResponse, Operations.RejectInboundConnectionError>`
- **Wire**: `PUT /2021-01-01/opensearch/cc/inboundConnection/{ConnectionId}/reject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RejectInboundConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.RejectInboundConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RejectInboundConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RejectInboundConnectionResponse` | `rejectInboundConnectionResponseSchema` | `src/models/reject-inbound-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### rejectInboundCrossClusterSearchConnection2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rejectInboundCrossClusterSearchConnection2(request: Operations.RejectInboundCrossClusterSearchConnection2Request, options?: RequestOptions): ApiPromise<RejectInboundCrossClusterSearchConnectionResponse, Operations.RejectInboundCrossClusterSearchConnection2Error>`
- **Wire**: `PUT /2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}/reject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RejectInboundCrossClusterSearchConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.RejectInboundCrossClusterSearchConnection2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RejectInboundCrossClusterSearchConnection2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `crossClusterSearchConnectionId` | `path` | `CrossClusterSearchConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RejectInboundCrossClusterSearchConnectionResponse` | `rejectInboundCrossClusterSearchConnectionResponseSchema` | `src/models/reject-inbound-cross-cluster-search-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### startDomainMaintenance

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startDomainMaintenance(request: Operations.StartDomainMaintenanceRequest, options?: RequestOptions): ApiPromise<StartDomainMaintenanceResponse, Operations.StartDomainMaintenanceError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/domainMaintenance`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDomainMaintenanceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.StartDomainMaintenanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartDomainMaintenanceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainDomainMaintenance202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainDomainMaintenance202111Request` | `opensearchDomainDomainMaintenance202111RequestSchema` | `src/models/opensearch-domain-domain-maintenance202111-request.ts` |
| `StartDomainMaintenanceResponse` | `startDomainMaintenanceResponseSchema` | `src/models/start-domain-maintenance-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### tagResourceAmazonOpenSearchServiceOperationsApi

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAmazonOpenSearchServiceOperationsApi(request: Operations.TagResourceAmazonOpenSearchServiceOperationsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceAmazonOpenSearchServiceOperationsApiError>`
- **Wire**: `POST /2022-01-01/osis/tagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.TagResourceAmazonOpenSearchServiceOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceAmazonOpenSearchServiceOperationsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |
| `body` | `body` | `OsisTagResource202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisTagResource202211Request` | `osisTagResource202211RequestSchema` | `src/models/osis-tag-resource202211-request.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### untagResourceAmazonOpenSearchServiceOperationsApi

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResourceAmazonOpenSearchServiceOperationsApi(request: Operations.UntagResourceAmazonOpenSearchServiceOperationsApiRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError>`
- **Wire**: `POST /2022-01-01/osis/untagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceAmazonOpenSearchServiceOperationsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |
| `body` | `body` | `OsisUntagResource202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisUntagResource202211Request` | `osisUntagResource202211RequestSchema` | `src/models/osis-untag-resource202211-request.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### updateAccountSettings

- **Signature**: `updateAccountSettings(request: Operations.UpdateAccountSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateAccountSettingsError>`
- **Wire**: `POST /#UpdateAccountSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.UpdateAccountSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAccountSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAccountSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAccountSettings` | `xAmzTargetUpdateAccountSettingsSchema` | `src/models/xamz-target-update-account-settings.ts` |

### updateClone

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateClone(request: Operations.UpdateCloneRequest, options?: RequestOptions): ApiPromise<UpdateCloneResponse, Operations.UpdateCloneError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/clone`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCloneResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.UpdateCloneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCloneRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainClone202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainClone202111Request` | `opensearchDomainClone202111RequestSchema` | `src/models/opensearch-domain-clone202111-request.ts` |
| `UpdateCloneResponse` | `updateCloneResponseSchema` | `src/models/update-clone-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### updateClone1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateClone1(request: Operations.UpdateClone1Request, options?: RequestOptions): ApiPromise<UpdateCloneResponse, Operations.UpdateClone1Error>`
- **Wire**: `POST /2015-01-01/es/domain/{DomainName}/clone`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCloneResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.UpdateClone1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateClone1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `EsDomainClone201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomainClone201511Request` | `esDomainClone201511RequestSchema` | `src/models/es-domain-clone201511-request.ts` |
| `UpdateCloneResponse` | `updateCloneResponseSchema` | `src/models/update-clone-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### updateScheduledAction

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateScheduledAction(request: Operations.UpdateScheduledActionRequest, options?: RequestOptions): ApiPromise<UpdateScheduledActionResponse, Operations.UpdateScheduledActionError>`
- **Wire**: `PUT /2021-01-01/opensearch/domain/{DomainName}/scheduledAction/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateScheduledActionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Operations.UpdateScheduledActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateScheduledActionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainScheduledActionUpdate202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainScheduledActionUpdate202111Request` | `opensearchDomainScheduledActionUpdate202111RequestSchema` | `src/models/opensearch-domain-scheduled-action-update202111-request.ts` |
| `UpdateScheduledActionResponse` | `updateScheduledActionResponseSchema` | `src/models/update-scheduled-action-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |


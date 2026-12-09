<!-- Generated file — do not edit; regenerated with the SDK. -->

# Es — operations

Accessor: `client.es` · Source: `src/resources/es.ts` · 45 operations · Request and error types: namespace `Es`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptInboundCrossClusterSearchConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `acceptInboundCrossClusterSearchConnection(request: Es.AcceptInboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise<AcceptInboundCrossClusterSearchConnectionResponse, Es.AcceptInboundCrossClusterSearchConnectionError>`
- **Wire**: `PUT /2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}/accept`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcceptInboundCrossClusterSearchConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.AcceptInboundCrossClusterSearchConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.AcceptInboundCrossClusterSearchConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `crossClusterSearchConnectionId` | `path` | `CrossClusterSearchConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AcceptInboundCrossClusterSearchConnectionResponse` | `acceptInboundCrossClusterSearchConnectionResponseSchema` | `src/models/accept-inbound-cross-cluster-search-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### authorizeVpcEndpointAccess

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `authorizeVpcEndpointAccess(request: Es.AuthorizeVpcEndpointAccessRequest, options?: RequestOptions): ApiPromise<AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccessError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/authorizeVpcEndpointAccess`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorizeVpcEndpointAccessResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.AuthorizeVpcEndpointAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.AuthorizeVpcEndpointAccessRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainAuthorizeVpcEndpointAccess202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainAuthorizeVpcEndpointAccess202111Request` | `opensearchDomainAuthorizeVpcEndpointAccess202111RequestSchema` | `src/models/opensearch-domain-authorize-vpc-endpoint-access202111-request.ts` |
| `AuthorizeVpcEndpointAccessResponse` | `authorizeVpcEndpointAccessResponseSchema` | `src/models/authorize-vpc-endpoint-access-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### authorizeVpcEndpointAccess1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `authorizeVpcEndpointAccess1(request: Es.AuthorizeVpcEndpointAccess1Request, options?: RequestOptions): ApiPromise<AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccess1Error>`
- **Wire**: `POST /2015-01-01/es/domain/{DomainName}/authorizeVpcEndpointAccess`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorizeVpcEndpointAccessResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.AuthorizeVpcEndpointAccess1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.AuthorizeVpcEndpointAccess1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `EsDomainAuthorizeVpcEndpointAccess201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomainAuthorizeVpcEndpointAccess201511Request` | `esDomainAuthorizeVpcEndpointAccess201511RequestSchema` | `src/models/es-domain-authorize-vpc-endpoint-access201511-request.ts` |
| `AuthorizeVpcEndpointAccessResponse` | `authorizeVpcEndpointAccessResponseSchema` | `src/models/authorize-vpc-endpoint-access-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### cancelElasticsearchServiceSoftwareUpdate

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelElasticsearchServiceSoftwareUpdate(request?: Es.CancelElasticsearchServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise<CancelElasticsearchServiceSoftwareUpdateResponse, Es.CancelElasticsearchServiceSoftwareUpdateError>`
- **Wire**: `POST /2015-01-01/es/serviceSoftwareUpdate/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelElasticsearchServiceSoftwareUpdateResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.CancelElasticsearchServiceSoftwareUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.CancelElasticsearchServiceSoftwareUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsServiceSoftwareUpdateCancel201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsServiceSoftwareUpdateCancel201511Request` | `esServiceSoftwareUpdateCancel201511RequestSchema` | `src/models/es-service-software-update-cancel201511-request.ts` |
| `CancelElasticsearchServiceSoftwareUpdateResponse` | `cancelElasticsearchServiceSoftwareUpdateResponseSchema` | `src/models/cancel-elasticsearch-service-software-update-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### createElasticsearchDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createElasticsearchDomain(request?: Es.CreateElasticsearchDomainRequest, options?: RequestOptions): ApiPromise<CreateElasticsearchDomainResponse, Es.CreateElasticsearchDomainError>`
- **Wire**: `POST /2015-01-01/es/domain`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateElasticsearchDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.CreateElasticsearchDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.CreateElasticsearchDomainRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsDomain201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomain201511Request` | `esDomain201511RequestSchema` | `src/models/es-domain201511-request.ts` |
| `CreateElasticsearchDomainResponse` | `createElasticsearchDomainResponseSchema` | `src/models/create-elasticsearch-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### createOutboundCrossClusterSearchConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createOutboundCrossClusterSearchConnection(request?: Es.CreateOutboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise<CreateOutboundCrossClusterSearchConnectionResponse, Es.CreateOutboundCrossClusterSearchConnectionError>`
- **Wire**: `POST /2015-01-01/es/ccs/outboundConnection`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateOutboundCrossClusterSearchConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.CreateOutboundCrossClusterSearchConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.CreateOutboundCrossClusterSearchConnectionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsCcsOutboundConnection201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsCcsOutboundConnection201511Request` | `esCcsOutboundConnection201511RequestSchema` | `src/models/es-ccs-outbound-connection201511-request.ts` |
| `CreateOutboundCrossClusterSearchConnectionResponse` | `createOutboundCrossClusterSearchConnectionResponseSchema` | `src/models/create-outbound-cross-cluster-search-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### createVpcEndpoint

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createVpcEndpoint(request?: Es.CreateVpcEndpointRequest, options?: RequestOptions): ApiPromise<CreateVpcEndpointResponse, Es.CreateVpcEndpointError>`
- **Wire**: `POST /2015-01-01/es/vpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVpcEndpointResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.CreateVpcEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.CreateVpcEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsVpcEndpoints201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsVpcEndpoints201511Request` | `esVpcEndpoints201511RequestSchema` | `src/models/es-vpc-endpoints201511-request.ts` |
| `CreateVpcEndpointResponse` | `createVpcEndpointResponseSchema` | `src/models/create-vpc-endpoint-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### deleteElasticsearchDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteElasticsearchDomain(request: Es.DeleteElasticsearchDomainRequest, options?: RequestOptions): ApiPromise<DeleteElasticsearchDomainResponse, Es.DeleteElasticsearchDomainError>`
- **Wire**: `DELETE /2015-01-01/es/domain/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteElasticsearchDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DeleteElasticsearchDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DeleteElasticsearchDomainRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteElasticsearchDomainResponse` | `deleteElasticsearchDomainResponseSchema` | `src/models/delete-elasticsearch-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteElasticsearchServiceRole

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteElasticsearchServiceRole(options?: RequestOptions): ApiPromise<string, Es.DeleteElasticsearchServiceRoleError>`
- **Wire**: `DELETE /2015-01-01/es/role`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DeleteElasticsearchServiceRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### deleteInboundCrossClusterSearchConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInboundCrossClusterSearchConnection(request: Es.DeleteInboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise<DeleteInboundCrossClusterSearchConnectionResponse, Es.DeleteInboundCrossClusterSearchConnectionError>`
- **Wire**: `DELETE /2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteInboundCrossClusterSearchConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DeleteInboundCrossClusterSearchConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DeleteInboundCrossClusterSearchConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `crossClusterSearchConnectionId` | `path` | `CrossClusterSearchConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteInboundCrossClusterSearchConnectionResponse` | `deleteInboundCrossClusterSearchConnectionResponseSchema` | `src/models/delete-inbound-cross-cluster-search-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### deleteOutboundCrossClusterSearchConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteOutboundCrossClusterSearchConnection(request: Es.DeleteOutboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise<DeleteOutboundCrossClusterSearchConnectionResponse, Es.DeleteOutboundCrossClusterSearchConnectionError>`
- **Wire**: `DELETE /2015-01-01/es/ccs/outboundConnection/{CrossClusterSearchConnectionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteOutboundCrossClusterSearchConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DeleteOutboundCrossClusterSearchConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DeleteOutboundCrossClusterSearchConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `crossClusterSearchConnectionId` | `path` | `CrossClusterSearchConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteOutboundCrossClusterSearchConnectionResponse` | `deleteOutboundCrossClusterSearchConnectionResponseSchema` | `src/models/delete-outbound-cross-cluster-search-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### deleteVpcEndpoint

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteVpcEndpoint(request: Es.DeleteVpcEndpointRequest, options?: RequestOptions): ApiPromise<DeleteVpcEndpointResponse, Es.DeleteVpcEndpointError>`
- **Wire**: `DELETE /2015-01-01/es/vpcEndpoints/{VpcEndpointId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteVpcEndpointResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DeleteVpcEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DeleteVpcEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `vpcEndpointId` | `path` | `VpcEndpointId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteVpcEndpointResponse` | `deleteVpcEndpointResponseSchema` | `src/models/delete-vpc-endpoint-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeDomainAutoTunes

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainAutoTunes(request: Es.DescribeDomainAutoTunesRequest, options?: RequestOptions): ApiPromise<DescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunesError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/autoTunes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainAutoTunesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeDomainAutoTunesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeDomainAutoTunesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainAutoTunesResponse` | `describeDomainAutoTunesResponseSchema` | `src/models/describe-domain-auto-tunes-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeDomainAutoTunes1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainAutoTunes1(request: Es.DescribeDomainAutoTunes1Request, options?: RequestOptions): ApiPromise<EsDescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunes1Error>`
- **Wire**: `GET /2015-01-01/es/domain/{DomainName}/autoTunes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsDescribeDomainAutoTunesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeDomainAutoTunes1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeDomainAutoTunes1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDescribeDomainAutoTunesResponse` | `esDescribeDomainAutoTunesResponseSchema` | `src/models/es-describe-domain-auto-tunes-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeDomainChangeProgress

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainChangeProgress(request: Es.DescribeDomainChangeProgressRequest, options?: RequestOptions): ApiPromise<DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgressError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/progress`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainChangeProgressResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeDomainChangeProgressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeDomainChangeProgressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `changeid` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainChangeProgressResponse` | `describeDomainChangeProgressResponseSchema` | `src/models/describe-domain-change-progress-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeDomainChangeProgress1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainChangeProgress1(request: Es.DescribeDomainChangeProgress1Request, options?: RequestOptions): ApiPromise<DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgress1Error>`
- **Wire**: `GET /2015-01-01/es/domain/{DomainName}/progress`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainChangeProgressResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeDomainChangeProgress1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeDomainChangeProgress1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `changeid` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainChangeProgressResponse` | `describeDomainChangeProgressResponseSchema` | `src/models/describe-domain-change-progress-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeElasticsearchDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeElasticsearchDomain(request: Es.DescribeElasticsearchDomainRequest, options?: RequestOptions): ApiPromise<DescribeElasticsearchDomainResponse, Es.DescribeElasticsearchDomainError>`
- **Wire**: `GET /2015-01-01/es/domain/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeElasticsearchDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeElasticsearchDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeElasticsearchDomainRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeElasticsearchDomainResponse` | `describeElasticsearchDomainResponseSchema` | `src/models/describe-elasticsearch-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeElasticsearchDomainConfig2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeElasticsearchDomainConfig2(request: Es.DescribeElasticsearchDomainConfig2Request, options?: RequestOptions): ApiPromise<DescribeElasticsearchDomainConfigResponse, Es.DescribeElasticsearchDomainConfig2Error>`
- **Wire**: `GET /2015-01-01/es/domain/{DomainName}/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeElasticsearchDomainConfigResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeElasticsearchDomainConfig2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeElasticsearchDomainConfig2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeElasticsearchDomainConfigResponse` | `describeElasticsearchDomainConfigResponseSchema` | `src/models/describe-elasticsearch-domain-config-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeElasticsearchDomains

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeElasticsearchDomains(request?: Es.DescribeElasticsearchDomainsRequest, options?: RequestOptions): ApiPromise<DescribeElasticsearchDomainsResponse, Es.DescribeElasticsearchDomainsError>`
- **Wire**: `POST /2015-01-01/es/domain-info`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeElasticsearchDomainsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeElasticsearchDomainsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeElasticsearchDomainsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsDomainInfo201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomainInfo201511Request` | `esDomainInfo201511RequestSchema` | `src/models/es-domain-info201511-request.ts` |
| `DescribeElasticsearchDomainsResponse` | `describeElasticsearchDomainsResponseSchema` | `src/models/describe-elasticsearch-domains-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeElasticsearchInstanceTypeLimits

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeElasticsearchInstanceTypeLimits(request: Es.DescribeElasticsearchInstanceTypeLimitsRequest, options?: RequestOptions): ApiPromise<DescribeElasticsearchInstanceTypeLimitsResponse, Es.DescribeElasticsearchInstanceTypeLimitsError>`
- **Wire**: `GET /2015-01-01/es/instanceTypeLimits/{ElasticsearchVersion}/{InstanceType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeElasticsearchInstanceTypeLimitsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeElasticsearchInstanceTypeLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"invalidTypeException"` [409] `InvalidTypeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeElasticsearchInstanceTypeLimitsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceType` | `path` | `InstanceType` | `InstanceTypeDescribeElasticsearchInstanceTypeLimits` | yes |
| `elasticsearchVersion` | `path` | `ElasticsearchVersion` | `string` | yes |
| `domainName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InstanceTypeDescribeElasticsearchInstanceTypeLimits` | `instanceTypeDescribeElasticsearchInstanceTypeLimitsSchema` | `src/models/instance-type-describe-elasticsearch-instance-type-limits.ts` |
| `DescribeElasticsearchInstanceTypeLimitsResponse` | `describeElasticsearchInstanceTypeLimitsResponseSchema` | `src/models/describe-elasticsearch-instance-type-limits-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidTypeException` | `invalidTypeExceptionSchema` | `src/models/invalid-type-exception.ts` |

### describeInboundCrossClusterSearchConnections

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeInboundCrossClusterSearchConnections(request?: Es.DescribeInboundCrossClusterSearchConnectionsRequest, options?: RequestOptions): ApiPromise<DescribeInboundCrossClusterSearchConnectionsResponse, Es.DescribeInboundCrossClusterSearchConnectionsError>`
- **Wire**: `POST /2015-01-01/es/ccs/inboundConnection/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeInboundCrossClusterSearchConnectionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeInboundCrossClusterSearchConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"invalidPaginationTokenException"` [400] `InvalidPaginationTokenException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeInboundCrossClusterSearchConnectionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsCcsInboundConnectionSearch201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsCcsInboundConnectionSearch201511Request` | `esCcsInboundConnectionSearch201511RequestSchema` | `src/models/es-ccs-inbound-connection-search201511-request.ts` |
| `DescribeInboundCrossClusterSearchConnectionsResponse` | `describeInboundCrossClusterSearchConnectionsResponseSchema` | `src/models/describe-inbound-cross-cluster-search-connections-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InvalidPaginationTokenException` | `invalidPaginationTokenExceptionSchema` | `src/models/invalid-pagination-token-exception.ts` |

### describeOutboundCrossClusterSearchConnections

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeOutboundCrossClusterSearchConnections(request?: Es.DescribeOutboundCrossClusterSearchConnectionsRequest, options?: RequestOptions): ApiPromise<DescribeOutboundCrossClusterSearchConnectionsResponse, Es.DescribeOutboundCrossClusterSearchConnectionsError>`
- **Wire**: `POST /2015-01-01/es/ccs/outboundConnection/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeOutboundCrossClusterSearchConnectionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeOutboundCrossClusterSearchConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"invalidPaginationTokenException"` [400] `InvalidPaginationTokenException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeOutboundCrossClusterSearchConnectionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsCcsOutboundConnectionSearch201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsCcsOutboundConnectionSearch201511Request` | `esCcsOutboundConnectionSearch201511RequestSchema` | `src/models/es-ccs-outbound-connection-search201511-request.ts` |
| `DescribeOutboundCrossClusterSearchConnectionsResponse` | `describeOutboundCrossClusterSearchConnectionsResponseSchema` | `src/models/describe-outbound-cross-cluster-search-connections-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InvalidPaginationTokenException` | `invalidPaginationTokenExceptionSchema` | `src/models/invalid-pagination-token-exception.ts` |

### describeReservedElasticsearchInstanceOfferings

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeReservedElasticsearchInstanceOfferings(request?: Es.DescribeReservedElasticsearchInstanceOfferingsRequest, options?: RequestOptions): ApiPromise<DescribeReservedElasticsearchInstanceOfferingsResponse, Es.DescribeReservedElasticsearchInstanceOfferingsError>`
- **Wire**: `GET /2015-01-01/es/reservedInstanceOfferings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeReservedElasticsearchInstanceOfferingsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeReservedElasticsearchInstanceOfferingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeReservedElasticsearchInstanceOfferingsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `offeringId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReservedElasticsearchInstanceOfferingsResponse` | `describeReservedElasticsearchInstanceOfferingsResponseSchema` | `src/models/describe-reserved-elasticsearch-instance-offerings-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeReservedElasticsearchInstances

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeReservedElasticsearchInstances(request?: Es.DescribeReservedElasticsearchInstancesRequest, options?: RequestOptions): ApiPromise<DescribeReservedElasticsearchInstancesResponse, Es.DescribeReservedElasticsearchInstancesError>`
- **Wire**: `GET /2015-01-01/es/reservedInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeReservedElasticsearchInstancesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeReservedElasticsearchInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeReservedElasticsearchInstancesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `reservationId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReservedElasticsearchInstancesResponse` | `describeReservedElasticsearchInstancesResponseSchema` | `src/models/describe-reserved-elasticsearch-instances-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeVpcEndpoints

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeVpcEndpoints(request?: Es.DescribeVpcEndpointsRequest, options?: RequestOptions): ApiPromise<DescribeVpcEndpointsResponse, Es.DescribeVpcEndpointsError>`
- **Wire**: `POST /2015-01-01/es/vpcEndpoints/describe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeVpcEndpointsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.DescribeVpcEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.DescribeVpcEndpointsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsVpcEndpointsDescribe201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsVpcEndpointsDescribe201511Request` | `esVpcEndpointsDescribe201511RequestSchema` | `src/models/es-vpc-endpoints-describe201511-request.ts` |
| `DescribeVpcEndpointsResponse` | `describeVpcEndpointsResponseSchema` | `src/models/describe-vpc-endpoints-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getCompatibleElasticsearchVersions

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCompatibleElasticsearchVersions(request?: Es.GetCompatibleElasticsearchVersionsRequest, options?: RequestOptions): ApiPromise<GetCompatibleElasticsearchVersionsResponse, Es.GetCompatibleElasticsearchVersionsError>`
- **Wire**: `GET /2015-01-01/es/compatibleVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCompatibleElasticsearchVersionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.GetCompatibleElasticsearchVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.GetCompatibleElasticsearchVersionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCompatibleElasticsearchVersionsResponse` | `getCompatibleElasticsearchVersionsResponseSchema` | `src/models/get-compatible-elasticsearch-versions-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getUpgradeHistory

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUpgradeHistory(request: Es.GetUpgradeHistoryRequest, options?: RequestOptions): ApiPromise<GetUpgradeHistoryResponse, Es.GetUpgradeHistoryError>`
- **Wire**: `GET /2021-01-01/opensearch/upgradeDomain/{DomainName}/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUpgradeHistoryResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.GetUpgradeHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.GetUpgradeHistoryRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetUpgradeHistoryResponse` | `getUpgradeHistoryResponseSchema` | `src/models/get-upgrade-history-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getUpgradeHistory1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUpgradeHistory1(request: Es.GetUpgradeHistory1Request, options?: RequestOptions): ApiPromise<EsGetUpgradeHistoryResponse, Es.GetUpgradeHistory1Error>`
- **Wire**: `GET /2015-01-01/es/upgradeDomain/{DomainName}/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsGetUpgradeHistoryResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.GetUpgradeHistory1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.GetUpgradeHistory1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsGetUpgradeHistoryResponse` | `esGetUpgradeHistoryResponseSchema` | `src/models/es-get-upgrade-history-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getUpgradeStatus

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUpgradeStatus(request: Es.GetUpgradeStatusRequest, options?: RequestOptions): ApiPromise<GetUpgradeStatusResponse, Es.GetUpgradeStatusError>`
- **Wire**: `GET /2021-01-01/opensearch/upgradeDomain/{DomainName}/status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUpgradeStatusResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.GetUpgradeStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.GetUpgradeStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetUpgradeStatusResponse` | `getUpgradeStatusResponseSchema` | `src/models/get-upgrade-status-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getUpgradeStatus1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getUpgradeStatus1(request: Es.GetUpgradeStatus1Request, options?: RequestOptions): ApiPromise<EsGetUpgradeStatusResponse, Es.GetUpgradeStatus1Error>`
- **Wire**: `GET /2015-01-01/es/upgradeDomain/{DomainName}/status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsGetUpgradeStatusResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.GetUpgradeStatus1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.GetUpgradeStatus1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsGetUpgradeStatusResponse` | `esGetUpgradeStatusResponseSchema` | `src/models/es-get-upgrade-status-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listElasticsearchInstanceTypes

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listElasticsearchInstanceTypes(request: Es.ListElasticsearchInstanceTypesRequest, options?: RequestOptions): ApiPromise<ListElasticsearchInstanceTypesResponse, Es.ListElasticsearchInstanceTypesError>`
- **Wire**: `GET /2015-01-01/es/instanceTypes/{ElasticsearchVersion}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListElasticsearchInstanceTypesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.ListElasticsearchInstanceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.ListElasticsearchInstanceTypesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `elasticsearchVersion` | `path` | `ElasticsearchVersion` | `string` | yes |
| `domainName` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListElasticsearchInstanceTypesResponse` | `listElasticsearchInstanceTypesResponseSchema` | `src/models/list-elasticsearch-instance-types-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listElasticsearchVersions

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listElasticsearchVersions(request?: Es.ListElasticsearchVersionsRequest, options?: RequestOptions): ApiPromise<ListElasticsearchVersionsResponse, Es.ListElasticsearchVersionsError>`
- **Wire**: `GET /2015-01-01/es/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListElasticsearchVersionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.ListElasticsearchVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.ListElasticsearchVersionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListElasticsearchVersionsResponse` | `listElasticsearchVersionsResponseSchema` | `src/models/list-elasticsearch-versions-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listVpcEndpointAccess

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVpcEndpointAccess(request: Es.ListVpcEndpointAccessRequest, options?: RequestOptions): ApiPromise<ListVpcEndpointAccessResponse, Es.ListVpcEndpointAccessError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/listVpcEndpointAccess`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVpcEndpointAccessResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.ListVpcEndpointAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.ListVpcEndpointAccessRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVpcEndpointAccessResponse` | `listVpcEndpointAccessResponseSchema` | `src/models/list-vpc-endpoint-access-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listVpcEndpointAccess1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVpcEndpointAccess1(request: Es.ListVpcEndpointAccess1Request, options?: RequestOptions): ApiPromise<EsListVpcEndpointAccessResponse, Es.ListVpcEndpointAccess1Error>`
- **Wire**: `GET /2015-01-01/es/domain/{DomainName}/listVpcEndpointAccess`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListVpcEndpointAccessResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.ListVpcEndpointAccess1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.ListVpcEndpointAccess1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsListVpcEndpointAccessResponse` | `esListVpcEndpointAccessResponseSchema` | `src/models/es-list-vpc-endpoint-access-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listVpcEndpoints

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVpcEndpoints(request?: Es.ListVpcEndpointsRequest, options?: RequestOptions): ApiPromise<EsListVpcEndpointsResponse, Es.ListVpcEndpointsError>`
- **Wire**: `GET /2015-01-01/es/vpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListVpcEndpointsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.ListVpcEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.ListVpcEndpointsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsListVpcEndpointsResponse` | `esListVpcEndpointsResponseSchema` | `src/models/es-list-vpc-endpoints-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listVpcEndpointsForDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVpcEndpointsForDomain(request: Es.ListVpcEndpointsForDomainRequest, options?: RequestOptions): ApiPromise<ListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomainError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/vpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVpcEndpointsForDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.ListVpcEndpointsForDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.ListVpcEndpointsForDomainRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVpcEndpointsForDomainResponse` | `listVpcEndpointsForDomainResponseSchema` | `src/models/list-vpc-endpoints-for-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listVpcEndpointsForDomain1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVpcEndpointsForDomain1(request: Es.ListVpcEndpointsForDomain1Request, options?: RequestOptions): ApiPromise<EsListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomain1Error>`
- **Wire**: `GET /2015-01-01/es/domain/{DomainName}/vpcEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListVpcEndpointsForDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.ListVpcEndpointsForDomain1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.ListVpcEndpointsForDomain1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsListVpcEndpointsForDomainResponse` | `esListVpcEndpointsForDomainResponseSchema` | `src/models/es-list-vpc-endpoints-for-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### purchaseReservedElasticsearchInstanceOffering

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `purchaseReservedElasticsearchInstanceOffering(request?: Es.PurchaseReservedElasticsearchInstanceOfferingRequest, options?: RequestOptions): ApiPromise<PurchaseReservedElasticsearchInstanceOfferingResponse, Es.PurchaseReservedElasticsearchInstanceOfferingError>`
- **Wire**: `POST /2015-01-01/es/purchaseReservedInstanceOffering`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PurchaseReservedElasticsearchInstanceOfferingResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.PurchaseReservedElasticsearchInstanceOfferingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.PurchaseReservedElasticsearchInstanceOfferingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsPurchaseReservedInstanceOffering201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsPurchaseReservedInstanceOffering201511Request` | `esPurchaseReservedInstanceOffering201511RequestSchema` | `src/models/es-purchase-reserved-instance-offering201511-request.ts` |
| `PurchaseReservedElasticsearchInstanceOfferingResponse` | `purchaseReservedElasticsearchInstanceOfferingResponseSchema` | `src/models/purchase-reserved-elasticsearch-instance-offering-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### rejectInboundCrossClusterSearchConnection

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `rejectInboundCrossClusterSearchConnection(request: Es.RejectInboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise<RejectInboundCrossClusterSearchConnectionResponse, Es.RejectInboundCrossClusterSearchConnectionError>`
- **Wire**: `PUT /2015-01-01/es/ccs/inboundConnection/{CrossClusterSearchConnectionId}/reject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RejectInboundCrossClusterSearchConnectionResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.RejectInboundCrossClusterSearchConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.RejectInboundCrossClusterSearchConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `crossClusterSearchConnectionId` | `path` | `CrossClusterSearchConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RejectInboundCrossClusterSearchConnectionResponse` | `rejectInboundCrossClusterSearchConnectionResponseSchema` | `src/models/reject-inbound-cross-cluster-search-connection-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |

### revokeVpcEndpointAccess

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `revokeVpcEndpointAccess(request: Es.RevokeVpcEndpointAccessRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Es.RevokeVpcEndpointAccessError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/revokeVpcEndpointAccess`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.RevokeVpcEndpointAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.RevokeVpcEndpointAccessRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainRevokeVpcEndpointAccess202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainRevokeVpcEndpointAccess202111Request` | `opensearchDomainRevokeVpcEndpointAccess202111RequestSchema` | `src/models/opensearch-domain-revoke-vpc-endpoint-access202111-request.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### revokeVpcEndpointAccess1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `revokeVpcEndpointAccess1(request: Es.RevokeVpcEndpointAccess1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Es.RevokeVpcEndpointAccess1Error>`
- **Wire**: `POST /2015-01-01/es/domain/{DomainName}/revokeVpcEndpointAccess`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.RevokeVpcEndpointAccess1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.RevokeVpcEndpointAccess1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `EsDomainRevokeVpcEndpointAccess201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomainRevokeVpcEndpointAccess201511Request` | `esDomainRevokeVpcEndpointAccess201511RequestSchema` | `src/models/es-domain-revoke-vpc-endpoint-access201511-request.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### startElasticsearchServiceSoftwareUpdate

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startElasticsearchServiceSoftwareUpdate(request?: Es.StartElasticsearchServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise<StartElasticsearchServiceSoftwareUpdateResponse, Es.StartElasticsearchServiceSoftwareUpdateError>`
- **Wire**: `POST /2015-01-01/es/serviceSoftwareUpdate/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartElasticsearchServiceSoftwareUpdateResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.StartElasticsearchServiceSoftwareUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.StartElasticsearchServiceSoftwareUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsServiceSoftwareUpdateStart201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsServiceSoftwareUpdateStart201511Request` | `esServiceSoftwareUpdateStart201511RequestSchema` | `src/models/es-service-software-update-start201511-request.ts` |
| `StartElasticsearchServiceSoftwareUpdateResponse` | `startElasticsearchServiceSoftwareUpdateResponseSchema` | `src/models/start-elasticsearch-service-software-update-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateElasticsearchDomainConfig2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateElasticsearchDomainConfig2(request: Es.UpdateElasticsearchDomainConfig2Request, options?: RequestOptions): ApiPromise<UpdateElasticsearchDomainConfigResponse, Es.UpdateElasticsearchDomainConfig2Error>`
- **Wire**: `POST /2015-01-01/es/domain/{DomainName}/config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateElasticsearchDomainConfigResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.UpdateElasticsearchDomainConfig2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"invalidTypeException"` [409] `InvalidTypeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.UpdateElasticsearchDomainConfig2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi` | `esDomainConfig201511RequestAmazonOpenSearchServiceEsApiSchema` | `src/models/es-domain-config201511-request-amazon-open-search-service-es-api.ts` |
| `UpdateElasticsearchDomainConfigResponse` | `updateElasticsearchDomainConfigResponseSchema` | `src/models/update-elasticsearch-domain-config-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidTypeException` | `invalidTypeExceptionSchema` | `src/models/invalid-type-exception.ts` |

### updateVpcEndpoint

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateVpcEndpoint(request?: Es.UpdateVpcEndpointRequest, options?: RequestOptions): ApiPromise<UpdateVpcEndpointResponse, Es.UpdateVpcEndpointError>`
- **Wire**: `POST /2015-01-01/es/vpcEndpoints/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVpcEndpointResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.UpdateVpcEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.UpdateVpcEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsVpcEndpointsUpdate201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsVpcEndpointsUpdate201511Request` | `esVpcEndpointsUpdate201511RequestSchema` | `src/models/es-vpc-endpoints-update201511-request.ts` |
| `UpdateVpcEndpointResponse` | `updateVpcEndpointResponseSchema` | `src/models/update-vpc-endpoint-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### upgradeElasticsearchDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `upgradeElasticsearchDomain(request?: Es.UpgradeElasticsearchDomainRequest, options?: RequestOptions): ApiPromise<UpgradeElasticsearchDomainResponse, Es.UpgradeElasticsearchDomainError>`
- **Wire**: `POST /2015-01-01/es/upgradeDomain`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpgradeElasticsearchDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Es.UpgradeElasticsearchDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Es.UpgradeElasticsearchDomainRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EsUpgradeDomain201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsUpgradeDomain201511Request` | `esUpgradeDomain201511RequestSchema` | `src/models/es-upgrade-domain201511-request.ts` |
| `UpgradeElasticsearchDomainResponse` | `upgradeElasticsearchDomainResponseSchema` | `src/models/upgrade-elasticsearch-domain-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |


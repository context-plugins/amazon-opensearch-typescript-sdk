<!-- Generated file — do not edit; regenerated with the SDK. -->

# Config — operations

Accessor: `client.config` · Source: `src/resources/config.ts` · 6 operations · Request and error types: namespace `Config`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelDomainConfigChange

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelDomainConfigChange(request: Config.CancelDomainConfigChangeRequest, options?: RequestOptions): ApiPromise<CancelDomainConfigChangeResponse, Config.CancelDomainConfigChangeError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/config/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelDomainConfigChangeResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Config.CancelDomainConfigChangeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.CancelDomainConfigChangeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainConfigCancel202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainConfigCancel202111Request` | `opensearchDomainConfigCancel202111RequestSchema` | `src/models/opensearch-domain-config-cancel202111-request.ts` |
| `CancelDomainConfigChangeResponse` | `cancelDomainConfigChangeResponseSchema` | `src/models/cancel-domain-config-change-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### cancelDomainConfigChange1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelDomainConfigChange1(request: Config.CancelDomainConfigChange1Request, options?: RequestOptions): ApiPromise<CancelDomainConfigChangeResponse, Config.CancelDomainConfigChange1Error>`
- **Wire**: `POST /2015-01-01/es/domain/{DomainName}/config/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelDomainConfigChangeResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Config.CancelDomainConfigChange1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.CancelDomainConfigChange1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `EsDomainConfigCancel201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomainConfigCancel201511Request` | `esDomainConfigCancel201511RequestSchema` | `src/models/es-domain-config-cancel201511-request.ts` |
| `CancelDomainConfigChangeResponse` | `cancelDomainConfigChangeResponseSchema` | `src/models/cancel-domain-config-change-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describeDomainConfig

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainConfig(request: Config.DescribeDomainConfigRequest, options?: RequestOptions): ApiPromise<DescribeDomainConfigResponse, Config.DescribeDomainConfigError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainConfigResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Config.DescribeDomainConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.DescribeDomainConfigRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainConfigResponse` | `describeDomainConfigResponseSchema` | `src/models/describe-domain-config-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describeElasticsearchDomainConfig

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeElasticsearchDomainConfig(request: Config.DescribeElasticsearchDomainConfigRequest, options?: RequestOptions): ApiPromise<DescribeElasticsearchDomainConfigResponse, Config.DescribeElasticsearchDomainConfigError>`
- **Wire**: `GET /2015-01-01/es/domain/{DomainName}/config`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeElasticsearchDomainConfigResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Config.DescribeElasticsearchDomainConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.DescribeElasticsearchDomainConfigRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeElasticsearchDomainConfigResponse` | `describeElasticsearchDomainConfigResponseSchema` | `src/models/describe-elasticsearch-domain-config-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateDomainConfig

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDomainConfig(request: Config.UpdateDomainConfigRequest, options?: RequestOptions): ApiPromise<UpdateDomainConfigResponse, Config.UpdateDomainConfigError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainConfigResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Config.UpdateDomainConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"invalidTypeException"` [409] `InvalidTypeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.UpdateDomainConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainConfig202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainConfig202111Request` | `opensearchDomainConfig202111RequestSchema` | `src/models/opensearch-domain-config202111-request.ts` |
| `UpdateDomainConfigResponse` | `updateDomainConfigResponseSchema` | `src/models/update-domain-config-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidTypeException` | `invalidTypeExceptionSchema` | `src/models/invalid-type-exception.ts` |

### updateElasticsearchDomainConfig

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateElasticsearchDomainConfig(request: Config.UpdateElasticsearchDomainConfigRequest, options?: RequestOptions): ApiPromise<UpdateElasticsearchDomainConfigResponse, Config.UpdateElasticsearchDomainConfigError>`
- **Wire**: `POST /2015-01-01/es/domain/{DomainName}/config`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateElasticsearchDomainConfigResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Config.UpdateElasticsearchDomainConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"invalidTypeException"` [409] `InvalidTypeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Config.UpdateElasticsearchDomainConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `EsDomainConfig201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsDomainConfig201511Request` | `esDomainConfig201511RequestSchema` | `src/models/es-domain-config201511-request.ts` |
| `UpdateElasticsearchDomainConfigResponse` | `updateElasticsearchDomainConfigResponseSchema` | `src/models/update-elasticsearch-domain-config-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidTypeException` | `invalidTypeExceptionSchema` | `src/models/invalid-type-exception.ts` |


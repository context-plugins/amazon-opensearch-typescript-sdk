<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataSourceApi — operations

Accessor: `client.dataSourceApi` · Source: `src/resources/data-source-api.ts` · 5 operations · Request and error types: namespace `DataSourceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addDataSource(request: DataSourceApi.AddDataSourceRequest, options?: RequestOptions): ApiPromise<AddDataSourceResponse, DataSourceApi.AddDataSourceError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/dataSource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `DataSourceApi.AddDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceApi.AddDataSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainDataSource202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainDataSource202111Request` | `opensearchDomainDataSource202111RequestSchema` | `src/models/opensearch-domain-data-source202111-request.ts` |
| `AddDataSourceResponse` | `addDataSourceResponseSchema` | `src/models/add-data-source-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### deleteDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDataSource(request: DataSourceApi.DeleteDataSourceRequest, options?: RequestOptions): ApiPromise<DeleteDataSourceResponse, DataSourceApi.DeleteDataSourceError>`
- **Wire**: `DELETE /2021-01-01/opensearch/domain/{DomainName}/dataSource/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `DataSourceApi.DeleteDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceApi.DeleteDataSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDataSourceResponse` | `deleteDataSourceResponseSchema` | `src/models/delete-data-source-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDataSource(request: DataSourceApi.GetDataSourceRequest, options?: RequestOptions): ApiPromise<GetDataSourceResponse, DataSourceApi.GetDataSourceError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/dataSource/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `DataSourceApi.GetDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceApi.GetDataSourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataSourceResponse` | `getDataSourceResponseSchema` | `src/models/get-data-source-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### listDataSources

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataSources(request: DataSourceApi.ListDataSourcesRequest, options?: RequestOptions): ApiPromise<ListDataSourcesResponse, DataSourceApi.ListDataSourcesError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/dataSource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSourcesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `DataSourceApi.ListDataSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceApi.ListDataSourcesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataSourcesResponse` | `listDataSourcesResponseSchema` | `src/models/list-data-sources-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### updateDataSource

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDataSource(request: DataSourceApi.UpdateDataSourceRequest, options?: RequestOptions): ApiPromise<UpdateDataSourceResponse, DataSourceApi.UpdateDataSourceError>`
- **Wire**: `PUT /2021-01-01/opensearch/domain/{DomainName}/dataSource/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDataSourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `DataSourceApi.UpdateDataSourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSourceApi.UpdateDataSourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainDataSource202111RequestUpdateDataSource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainDataSource202111RequestUpdateDataSource` | `opensearchDomainDataSource202111RequestUpdateDataSourceSchema` | `src/models/opensearch-domain-data-source202111-request-update-data-source.ts` |
| `UpdateDataSourceResponse` | `updateDataSourceResponseSchema` | `src/models/update-data-source-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |


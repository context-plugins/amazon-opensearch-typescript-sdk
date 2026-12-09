<!-- Generated file — do not edit; regenerated with the SDK. -->

# Index — operations

Accessor: `client.index` · Source: `src/resources/index.ts` · 8 operations · Request and error types: namespace `Index`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIndex

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createIndex(request: Index.CreateIndexRequestParams, options?: RequestOptions): ApiPromise<CreateIndexResponse, Index.CreateIndexError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/index`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIndexResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.CreateIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.CreateIndexRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainIndex202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainIndex202111Request` | `opensearchDomainIndex202111RequestSchema` | `src/models/opensearch-domain-index202111-request.ts` |
| `CreateIndexResponse` | `createIndexResponseSchema` | `src/models/create-index-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createIndexAmazonOpenSearchServiceIndexApi

- **Signature**: `createIndexAmazonOpenSearchServiceIndexApi(request: Index.CreateIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise<undefined, Index.CreateIndexAmazonOpenSearchServiceIndexApiError>`
- **Wire**: `POST /#CreateIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.CreateIndexAmazonOpenSearchServiceIndexApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.CreateIndexAmazonOpenSearchServiceIndexApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceIndexApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceIndexApi` | `xAmzTargetAmazonOpenSearchServiceIndexApiSchema` | `src/models/xamz-target-amazon-open-search-service-index-api.ts` |

### deleteIndex

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteIndex(request: Index.DeleteIndexRequestParams, options?: RequestOptions): ApiPromise<DeleteIndexResponse, Index.DeleteIndexError>`
- **Wire**: `DELETE /2021-01-01/opensearch/domain/{DomainName}/index/{IndexName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteIndexResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.DeleteIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.DeleteIndexRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `indexName` | `path` | `IndexName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteIndexResponse` | `deleteIndexResponseSchema` | `src/models/delete-index-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteIndexAmazonOpenSearchServiceIndexApi

- **Signature**: `deleteIndexAmazonOpenSearchServiceIndexApi(request: Index.DeleteIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise<undefined, Index.DeleteIndexAmazonOpenSearchServiceIndexApiError>`
- **Wire**: `POST /#DeleteIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.DeleteIndexAmazonOpenSearchServiceIndexApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.DeleteIndexAmazonOpenSearchServiceIndexApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteIndex` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteIndex` | `xAmzTargetDeleteIndexSchema` | `src/models/xamz-target-delete-index.ts` |

### getIndex

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIndex(request: Index.GetIndexRequestParams, options?: RequestOptions): ApiPromise<GetIndexResponse, Index.GetIndexError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/index/{IndexName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIndexResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.GetIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.GetIndexRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `indexName` | `path` | `IndexName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIndexResponse` | `getIndexResponseSchema` | `src/models/get-index-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIndexAmazonOpenSearchServiceIndexApi

- **Signature**: `getIndexAmazonOpenSearchServiceIndexApi(request: Index.GetIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise<undefined, Index.GetIndexAmazonOpenSearchServiceIndexApiError>`
- **Wire**: `POST /#GetIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.GetIndexAmazonOpenSearchServiceIndexApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.GetIndexAmazonOpenSearchServiceIndexApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetIndex` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetIndex` | `xAmzTargetGetIndexSchema` | `src/models/xamz-target-get-index.ts` |

### updateIndex

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateIndex(request: Index.UpdateIndexRequestParams, options?: RequestOptions): ApiPromise<UpdateIndexResponse, Index.UpdateIndexError>`
- **Wire**: `PUT /2021-01-01/opensearch/domain/{DomainName}/index/{IndexName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIndexResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.UpdateIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"dependencyFailureException"` [424] `DependencyFailureException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.UpdateIndexRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `indexName` | `path` | `IndexName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainIndex202111RequestUpdateIndex` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainIndex202111RequestUpdateIndex` | `opensearchDomainIndex202111RequestUpdateIndexSchema` | `src/models/opensearch-domain-index202111-request-update-index.ts` |
| `UpdateIndexResponse` | `updateIndexResponseSchema` | `src/models/update-index-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DependencyFailureException` | `dependencyFailureExceptionSchema` | `src/models/dependency-failure-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIndexAmazonOpenSearchServiceIndexApi

- **Signature**: `updateIndexAmazonOpenSearchServiceIndexApi(request: Index.UpdateIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise<undefined, Index.UpdateIndexAmazonOpenSearchServiceIndexApiError>`
- **Wire**: `POST /#UpdateIndex`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Index.UpdateIndexAmazonOpenSearchServiceIndexApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Index.UpdateIndexAmazonOpenSearchServiceIndexApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateIndex` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateIndex` | `xAmzTargetUpdateIndexSchema` | `src/models/xamz-target-update-index.ts` |


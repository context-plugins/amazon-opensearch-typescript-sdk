<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 5 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTags

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addTags(request?: Tags.AddTagsRequest, options?: RequestOptions): ApiPromise<string, Tags.AddTagsError>`
- **Wire**: `POST /2021-01-01/tags`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Tags.AddTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"limitExceededException"` [409] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.AddTagsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Tags202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Tags202111Request` | `tags202111RequestSchema` | `src/models/tags202111-request.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### addTags1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addTags1(request?: Tags.AddTags1Request, options?: RequestOptions): ApiPromise<string, Tags.AddTags1Error>`
- **Wire**: `POST /2015-01-01/tags`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Tags.AddTags1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"limitExceededException"` [409] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.AddTags1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Tags201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Tags201511Request` | `tags201511RequestSchema` | `src/models/tags201511-request.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### listTags

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTags(request: Tags.ListTagsRequest, options?: RequestOptions): ApiPromise<ListTagsResponse, Tags.ListTagsError>`
- **Wire**: `GET /2021-01-01/tags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Tags.ListTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsResponse` | `listTagsResponseSchema` | `src/models/list-tags-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listTags1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTags1(request: Tags.ListTags1Request, options?: RequestOptions): ApiPromise<EsListTagsResponse, Tags.ListTags1Error>`
- **Wire**: `GET /2015-01-01/tags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListTagsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Tags.ListTags1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTags1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsListTagsResponse` | `esListTagsResponseSchema` | `src/models/es-list-tags-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listTagsForResource2

- **Signature**: `listTagsForResource2(request: Tags.ListTagsForResource2Request, options?: RequestOptions): ApiPromise<undefined, Tags.ListTagsForResource2Error>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Tags.ListTagsForResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceTagsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceTagsApi` | `xAmzTargetAmazonOpenSearchServiceTagsApiSchema` | `src/models/xamz-target-amazon-open-search-service-tags-api.ts` |


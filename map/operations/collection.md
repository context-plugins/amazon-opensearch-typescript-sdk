<!-- Generated file — do not edit; regenerated with the SDK. -->

# Collection — operations

Accessor: `client.collection` · Source: `src/resources/collection.ts` · 5 operations · Request and error types: namespace `Collection`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetCollection

- **Signature**: `batchGetCollection(request: Collection.BatchGetCollectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Collection.BatchGetCollectionError>`
- **Wire**: `POST /#BatchGetCollection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Collection.BatchGetCollectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collection.BatchGetCollectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceCollectionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceCollectionApi` | `xAmzTargetAmazonOpenSearchServiceCollectionApiSchema` | `src/models/xamz-target-amazon-open-search-service-collection-api.ts` |

### createCollection

- **Signature**: `createCollection(request: Collection.CreateCollectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Collection.CreateCollectionError>`
- **Wire**: `POST /#CreateCollection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Collection.CreateCollectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collection.CreateCollectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCollection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCollection` | `xAmzTargetCreateCollectionSchema` | `src/models/xamz-target-create-collection.ts` |

### deleteCollection

- **Signature**: `deleteCollection(request: Collection.DeleteCollectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Collection.DeleteCollectionError>`
- **Wire**: `POST /#DeleteCollection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Collection.DeleteCollectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collection.DeleteCollectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCollection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCollection` | `xAmzTargetDeleteCollectionSchema` | `src/models/xamz-target-delete-collection.ts` |

### listCollections

- **Signature**: `listCollections(request: Collection.ListCollectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Collection.ListCollectionsError>`
- **Wire**: `POST /#ListCollections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Collection.ListCollectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collection.ListCollectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCollections` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCollections` | `xAmzTargetListCollectionsSchema` | `src/models/xamz-target-list-collections.ts` |

### updateCollection

- **Signature**: `updateCollection(request: Collection.UpdateCollectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Collection.UpdateCollectionError>`
- **Wire**: `POST /#UpdateCollection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Collection.UpdateCollectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collection.UpdateCollectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCollection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCollection` | `xAmzTargetUpdateCollectionSchema` | `src/models/xamz-target-update-collection.ts` |


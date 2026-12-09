<!-- Generated file — do not edit; regenerated with the SDK. -->

# CollectionGroup — operations

Accessor: `client.collectionGroup` · Source: `src/resources/collection-group.ts` · 5 operations · Request and error types: namespace `CollectionGroup`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetCollectionGroup

- **Signature**: `batchGetCollectionGroup(request: CollectionGroup.BatchGetCollectionGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, CollectionGroup.BatchGetCollectionGroupError>`
- **Wire**: `POST /#BatchGetCollectionGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `CollectionGroup.BatchGetCollectionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CollectionGroup.BatchGetCollectionGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceCollectionGroupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceCollectionGroupApi` | `xAmzTargetAmazonOpenSearchServiceCollectionGroupApiSchema` | `src/models/xamz-target-amazon-open-search-service-collection-group-api.ts` |

### createCollectionGroup

- **Signature**: `createCollectionGroup(request: CollectionGroup.CreateCollectionGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, CollectionGroup.CreateCollectionGroupError>`
- **Wire**: `POST /#CreateCollectionGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `CollectionGroup.CreateCollectionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CollectionGroup.CreateCollectionGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCollectionGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCollectionGroup` | `xAmzTargetCreateCollectionGroupSchema` | `src/models/xamz-target-create-collection-group.ts` |

### deleteCollectionGroup

- **Signature**: `deleteCollectionGroup(request: CollectionGroup.DeleteCollectionGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, CollectionGroup.DeleteCollectionGroupError>`
- **Wire**: `POST /#DeleteCollectionGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `CollectionGroup.DeleteCollectionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CollectionGroup.DeleteCollectionGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCollectionGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCollectionGroup` | `xAmzTargetDeleteCollectionGroupSchema` | `src/models/xamz-target-delete-collection-group.ts` |

### listCollectionGroups

- **Signature**: `listCollectionGroups(request: CollectionGroup.ListCollectionGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, CollectionGroup.ListCollectionGroupsError>`
- **Wire**: `POST /#ListCollectionGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `CollectionGroup.ListCollectionGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CollectionGroup.ListCollectionGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCollectionGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCollectionGroups` | `xAmzTargetListCollectionGroupsSchema` | `src/models/xamz-target-list-collection-groups.ts` |

### updateCollectionGroup

- **Signature**: `updateCollectionGroup(request: CollectionGroup.UpdateCollectionGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, CollectionGroup.UpdateCollectionGroupError>`
- **Wire**: `POST /#UpdateCollectionGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `CollectionGroup.UpdateCollectionGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CollectionGroup.UpdateCollectionGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCollectionGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCollectionGroup` | `xAmzTargetUpdateCollectionGroupSchema` | `src/models/xamz-target-update-collection-group.ts` |


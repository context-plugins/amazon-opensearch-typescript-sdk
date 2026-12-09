<!-- Generated file — do not edit; regenerated with the SDK. -->

# IngestionStream — operations

Accessor: `client.ingestionStream` · Source: `src/resources/ingestion-stream.ts` · 4 operations · Request and error types: namespace `IngestionStream`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIngestionStream

- **Signature**: `createIngestionStream(request: IngestionStream.CreateIngestionStreamRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionStream.CreateIngestionStreamError>`
- **Wire**: `POST /#CreateIngestionStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionStream.CreateIngestionStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionStream.CreateIngestionStreamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceIngestionStreamApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceIngestionStreamApi` | `xAmzTargetAmazonOpenSearchServiceIngestionStreamApiSchema` | `src/models/xamz-target-amazon-open-search-service-ingestion-stream-api.ts` |

### deleteIngestionStream

- **Signature**: `deleteIngestionStream(request: IngestionStream.DeleteIngestionStreamRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionStream.DeleteIngestionStreamError>`
- **Wire**: `POST /#DeleteIngestionStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionStream.DeleteIngestionStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionStream.DeleteIngestionStreamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteIngestionStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteIngestionStream` | `xAmzTargetDeleteIngestionStreamSchema` | `src/models/xamz-target-delete-ingestion-stream.ts` |

### getIngestionStream

- **Signature**: `getIngestionStream(request: IngestionStream.GetIngestionStreamRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionStream.GetIngestionStreamError>`
- **Wire**: `POST /#GetIngestionStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionStream.GetIngestionStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionStream.GetIngestionStreamRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetIngestionStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetIngestionStream` | `xAmzTargetGetIngestionStreamSchema` | `src/models/xamz-target-get-ingestion-stream.ts` |

### listIngestionStreams

- **Signature**: `listIngestionStreams(request: IngestionStream.ListIngestionStreamsRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionStream.ListIngestionStreamsError>`
- **Wire**: `POST /#ListIngestionStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionStream.ListIngestionStreamsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionStream.ListIngestionStreamsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIngestionStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIngestionStreams` | `xAmzTargetListIngestionStreamsSchema` | `src/models/xamz-target-list-ingestion-streams.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# IngestionJob — operations

Accessor: `client.ingestionJob` · Source: `src/resources/ingestion-job.ts` · 4 operations · Request and error types: namespace `IngestionJob`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelIngestionJob

- **Signature**: `cancelIngestionJob(request: IngestionJob.CancelIngestionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionJob.CancelIngestionJobError>`
- **Wire**: `POST /#CancelIngestionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionJob.CancelIngestionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionJob.CancelIngestionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceIngestionJobApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceIngestionJobApi` | `xAmzTargetAmazonOpenSearchServiceIngestionJobApiSchema` | `src/models/xamz-target-amazon-open-search-service-ingestion-job-api.ts` |

### createIngestionJob

- **Signature**: `createIngestionJob(request: IngestionJob.CreateIngestionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionJob.CreateIngestionJobError>`
- **Wire**: `POST /#CreateIngestionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionJob.CreateIngestionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionJob.CreateIngestionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateIngestionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateIngestionJob` | `xAmzTargetCreateIngestionJobSchema` | `src/models/xamz-target-create-ingestion-job.ts` |

### getIngestionJob

- **Signature**: `getIngestionJob(request: IngestionJob.GetIngestionJobRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionJob.GetIngestionJobError>`
- **Wire**: `POST /#GetIngestionJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionJob.GetIngestionJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionJob.GetIngestionJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetIngestionJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetIngestionJob` | `xAmzTargetGetIngestionJobSchema` | `src/models/xamz-target-get-ingestion-job.ts` |

### listIngestionJobs

- **Signature**: `listIngestionJobs(request: IngestionJob.ListIngestionJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, IngestionJob.ListIngestionJobsError>`
- **Wire**: `POST /#ListIngestionJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `IngestionJob.ListIngestionJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `IngestionJob.ListIngestionJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIngestionJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIngestionJobs` | `xAmzTargetListIngestionJobsSchema` | `src/models/xamz-target-list-ingestion-jobs.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# LifecyclePolicy — operations

Accessor: `client.lifecyclePolicy` · Source: `src/resources/lifecycle-policy.ts` · 5 operations · Request and error types: namespace `LifecyclePolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetLifecyclePolicy

- **Signature**: `batchGetLifecyclePolicy(request: LifecyclePolicy.BatchGetLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.BatchGetLifecyclePolicyError>`
- **Wire**: `POST /#BatchGetLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `LifecyclePolicy.BatchGetLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.BatchGetLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi` | `xAmzTargetAmazonOpenSearchServiceLifecyclePolicyApiSchema` | `src/models/xamz-target-amazon-open-search-service-lifecycle-policy-api.ts` |

### createLifecyclePolicy

- **Signature**: `createLifecyclePolicy(request: LifecyclePolicy.CreateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.CreateLifecyclePolicyError>`
- **Wire**: `POST /#CreateLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `LifecyclePolicy.CreateLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.CreateLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateLifecyclePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateLifecyclePolicy` | `xAmzTargetCreateLifecyclePolicySchema` | `src/models/xamz-target-create-lifecycle-policy.ts` |

### deleteLifecyclePolicy

- **Signature**: `deleteLifecyclePolicy(request: LifecyclePolicy.DeleteLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.DeleteLifecyclePolicyError>`
- **Wire**: `POST /#DeleteLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `LifecyclePolicy.DeleteLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.DeleteLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLifecyclePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLifecyclePolicy` | `xAmzTargetDeleteLifecyclePolicySchema` | `src/models/xamz-target-delete-lifecycle-policy.ts` |

### listLifecyclePolicies

- **Signature**: `listLifecyclePolicies(request: LifecyclePolicy.ListLifecyclePoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.ListLifecyclePoliciesError>`
- **Wire**: `POST /#ListLifecyclePolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `LifecyclePolicy.ListLifecyclePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.ListLifecyclePoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLifecyclePolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLifecyclePolicies` | `xAmzTargetListLifecyclePoliciesSchema` | `src/models/xamz-target-list-lifecycle-policies.ts` |

### updateLifecyclePolicy

- **Signature**: `updateLifecyclePolicy(request: LifecyclePolicy.UpdateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, LifecyclePolicy.UpdateLifecyclePolicyError>`
- **Wire**: `POST /#UpdateLifecyclePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `LifecyclePolicy.UpdateLifecyclePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecyclePolicy.UpdateLifecyclePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLifecyclePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLifecyclePolicy` | `xAmzTargetUpdateLifecyclePolicySchema` | `src/models/xamz-target-update-lifecycle-policy.ts` |


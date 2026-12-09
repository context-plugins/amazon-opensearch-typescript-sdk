<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessPolicy — operations

Accessor: `client.accessPolicy` · Source: `src/resources/access-policy.ts` · 5 operations · Request and error types: namespace `AccessPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessPolicy

- **Signature**: `createAccessPolicy(request: AccessPolicy.CreateAccessPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessPolicy.CreateAccessPolicyError>`
- **Wire**: `POST /#CreateAccessPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `AccessPolicy.CreateAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicy.CreateAccessPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteAccessPolicy

- **Signature**: `deleteAccessPolicy(request: AccessPolicy.DeleteAccessPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessPolicy.DeleteAccessPolicyError>`
- **Wire**: `POST /#DeleteAccessPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `AccessPolicy.DeleteAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicy.DeleteAccessPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAccessPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAccessPolicy` | `xAmzTargetDeleteAccessPolicySchema` | `src/models/xamz-target-delete-access-policy.ts` |

### getAccessPolicy

- **Signature**: `getAccessPolicy(request: AccessPolicy.GetAccessPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessPolicy.GetAccessPolicyError>`
- **Wire**: `POST /#GetAccessPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `AccessPolicy.GetAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicy.GetAccessPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccessPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccessPolicy` | `xAmzTargetGetAccessPolicySchema` | `src/models/xamz-target-get-access-policy.ts` |

### listAccessPolicies

- **Signature**: `listAccessPolicies(request: AccessPolicy.ListAccessPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessPolicy.ListAccessPoliciesError>`
- **Wire**: `POST /#ListAccessPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `AccessPolicy.ListAccessPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicy.ListAccessPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccessPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccessPolicies` | `xAmzTargetListAccessPoliciesSchema` | `src/models/xamz-target-list-access-policies.ts` |

### updateAccessPolicy

- **Signature**: `updateAccessPolicy(request: AccessPolicy.UpdateAccessPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessPolicy.UpdateAccessPolicyError>`
- **Wire**: `POST /#UpdateAccessPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `AccessPolicy.UpdateAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicy.UpdateAccessPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAccessPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAccessPolicy` | `xAmzTargetUpdateAccessPolicySchema` | `src/models/xamz-target-update-access-policy.ts` |


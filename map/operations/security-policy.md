<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityPolicy — operations

Accessor: `client.securityPolicy` · Source: `src/resources/security-policy.ts` · 5 operations · Request and error types: namespace `SecurityPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSecurityPolicy

- **Signature**: `createSecurityPolicy(request: SecurityPolicy.CreateSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityPolicy.CreateSecurityPolicyError>`
- **Wire**: `POST /#CreateSecurityPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityPolicy.CreateSecurityPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityPolicy.CreateSecurityPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi` | `xAmzTargetAmazonOpenSearchServiceSecurityPolicyApiSchema` | `src/models/xamz-target-amazon-open-search-service-security-policy-api.ts` |

### deleteSecurityPolicy

- **Signature**: `deleteSecurityPolicy(request: SecurityPolicy.DeleteSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityPolicy.DeleteSecurityPolicyError>`
- **Wire**: `POST /#DeleteSecurityPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityPolicy.DeleteSecurityPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityPolicy.DeleteSecurityPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSecurityPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSecurityPolicy` | `xAmzTargetDeleteSecurityPolicySchema` | `src/models/xamz-target-delete-security-policy.ts` |

### getSecurityPolicy

- **Signature**: `getSecurityPolicy(request: SecurityPolicy.GetSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityPolicy.GetSecurityPolicyError>`
- **Wire**: `POST /#GetSecurityPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityPolicy.GetSecurityPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityPolicy.GetSecurityPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSecurityPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSecurityPolicy` | `xAmzTargetGetSecurityPolicySchema` | `src/models/xamz-target-get-security-policy.ts` |

### listSecurityPolicies

- **Signature**: `listSecurityPolicies(request: SecurityPolicy.ListSecurityPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityPolicy.ListSecurityPoliciesError>`
- **Wire**: `POST /#ListSecurityPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityPolicy.ListSecurityPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityPolicy.ListSecurityPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSecurityPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSecurityPolicies` | `xAmzTargetListSecurityPoliciesSchema` | `src/models/xamz-target-list-security-policies.ts` |

### updateSecurityPolicy

- **Signature**: `updateSecurityPolicy(request: SecurityPolicy.UpdateSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityPolicy.UpdateSecurityPolicyError>`
- **Wire**: `POST /#UpdateSecurityPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityPolicy.UpdateSecurityPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityPolicy.UpdateSecurityPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSecurityPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSecurityPolicy` | `xAmzTargetUpdateSecurityPolicySchema` | `src/models/xamz-target-update-security-policy.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityConfig — operations

Accessor: `client.securityConfig` · Source: `src/resources/security-config.ts` · 5 operations · Request and error types: namespace `SecurityConfig`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSecurityConfig

- **Signature**: `createSecurityConfig(request: SecurityConfig.CreateSecurityConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityConfig.CreateSecurityConfigError>`
- **Wire**: `POST /#CreateSecurityConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityConfig.CreateSecurityConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfig.CreateSecurityConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonOpenSearchServiceSecurityConfigApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonOpenSearchServiceSecurityConfigApi` | `xAmzTargetAmazonOpenSearchServiceSecurityConfigApiSchema` | `src/models/xamz-target-amazon-open-search-service-security-config-api.ts` |

### deleteSecurityConfig

- **Signature**: `deleteSecurityConfig(request: SecurityConfig.DeleteSecurityConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityConfig.DeleteSecurityConfigError>`
- **Wire**: `POST /#DeleteSecurityConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityConfig.DeleteSecurityConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfig.DeleteSecurityConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSecurityConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSecurityConfig` | `xAmzTargetDeleteSecurityConfigSchema` | `src/models/xamz-target-delete-security-config.ts` |

### getSecurityConfig

- **Signature**: `getSecurityConfig(request: SecurityConfig.GetSecurityConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityConfig.GetSecurityConfigError>`
- **Wire**: `POST /#GetSecurityConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityConfig.GetSecurityConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfig.GetSecurityConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSecurityConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSecurityConfig` | `xAmzTargetGetSecurityConfigSchema` | `src/models/xamz-target-get-security-config.ts` |

### listSecurityConfigs

- **Signature**: `listSecurityConfigs(request: SecurityConfig.ListSecurityConfigsRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityConfig.ListSecurityConfigsError>`
- **Wire**: `POST /#ListSecurityConfigs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityConfig.ListSecurityConfigsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfig.ListSecurityConfigsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSecurityConfigs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSecurityConfigs` | `xAmzTargetListSecurityConfigsSchema` | `src/models/xamz-target-list-security-configs.ts` |

### updateSecurityConfig

- **Signature**: `updateSecurityConfig(request: SecurityConfig.UpdateSecurityConfigRequestParams, options?: RequestOptions): ApiPromise<undefined, SecurityConfig.UpdateSecurityConfigError>`
- **Wire**: `POST /#UpdateSecurityConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `SecurityConfig.UpdateSecurityConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfig.UpdateSecurityConfigRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSecurityConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSecurityConfig` | `xAmzTargetUpdateSecurityConfigSchema` | `src/models/xamz-target-update-security-config.ts` |


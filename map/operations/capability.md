<!-- Generated file — do not edit; regenerated with the SDK. -->

# Capability — operations

Accessor: `client.capability` · Source: `src/resources/capability.ts` · 3 operations · Request and error types: namespace `Capability`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterCapability

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deregisterCapability(request: Capability.DeregisterCapabilityRequest, options?: RequestOptions): ApiPromise<DeregisterCapabilityResponse, Capability.DeregisterCapabilityError>`
- **Wire**: `DELETE /2021-01-01/opensearch/application/{applicationId}/capability/deregister/{capabilityName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeregisterCapabilityResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Capability.DeregisterCapabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capability.DeregisterCapabilityRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `capabilityName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeregisterCapabilityResponse` | `deregisterCapabilityResponseSchema` | `src/models/deregister-capability-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCapability

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCapability(request: Capability.GetCapabilityRequest, options?: RequestOptions): ApiPromise<GetCapabilityResponse, Capability.GetCapabilityError>`
- **Wire**: `GET /2021-01-01/opensearch/application/{applicationId}/capability/{capabilityName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCapabilityResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Capability.GetCapabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capability.GetCapabilityRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `capabilityName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCapabilityResponse` | `getCapabilityResponseSchema` | `src/models/get-capability-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### registerCapability

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `registerCapability(request: Capability.RegisterCapabilityRequest, options?: RequestOptions): ApiPromise<RegisterCapabilityResponse, Capability.RegisterCapabilityError>`
- **Wire**: `POST /2021-01-01/opensearch/application/{applicationId}/capability/register`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterCapabilityResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Capability.RegisterCapabilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capability.RegisterCapabilityRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `OpensearchApplicationCapabilityRegister202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchApplicationCapabilityRegister202111Request` | `opensearchApplicationCapabilityRegister202111RequestSchema` | `src/models/opensearch-application-capability-register202111-request.ts` |
| `RegisterCapabilityResponse` | `registerCapabilityResponseSchema` | `src/models/register-capability-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |


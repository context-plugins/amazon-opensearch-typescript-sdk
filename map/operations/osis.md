<!-- Generated file — do not edit; regenerated with the SDK. -->

# Osis — operations

Accessor: `client.osis` · Source: `src/resources/osis.ts` · 22 operations · Request and error types: namespace `Osis`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPipeline

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPipeline(request?: Osis.CreatePipelineRequest, options?: RequestOptions): ApiPromise<CreatePipelineResponse, Osis.CreatePipelineError>`
- **Wire**: `POST /2022-01-01/osis/createPipeline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePipelineResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.CreatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.CreatePipelineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OsisCreatePipeline202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisCreatePipeline202211Request` | `osisCreatePipeline202211RequestSchema` | `src/models/osis-create-pipeline202211-request.ts` |
| `CreatePipelineResponse` | `createPipelineResponseSchema` | `src/models/create-pipeline-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### createPipelineEndpoint

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPipelineEndpoint(request?: Osis.CreatePipelineEndpointRequest, options?: RequestOptions): ApiPromise<CreatePipelineEndpointResponse, Osis.CreatePipelineEndpointError>`
- **Wire**: `POST /2022-01-01/osis/createPipelineEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePipelineEndpointResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.CreatePipelineEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.CreatePipelineEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OsisCreatePipelineEndpoint202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisCreatePipelineEndpoint202211Request` | `osisCreatePipelineEndpoint202211RequestSchema` | `src/models/osis-create-pipeline-endpoint202211-request.ts` |
| `CreatePipelineEndpointResponse` | `createPipelineEndpointResponseSchema` | `src/models/create-pipeline-endpoint-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### deletePipeline

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePipeline(request: Osis.DeletePipelineRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Osis.DeletePipelineError>`
- **Wire**: `DELETE /2022-01-01/osis/deletePipeline/{PipelineName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.DeletePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisConflictException"` [409] `OsisConflictException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.DeletePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineName` | `path` | `PipelineName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisConflictException` | `osisConflictExceptionSchema` | `src/models/osis-conflict-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### deletePipelineEndpoint

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePipelineEndpoint(request: Osis.DeletePipelineEndpointRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Osis.DeletePipelineEndpointError>`
- **Wire**: `DELETE /2022-01-01/osis/deletePipelineEndpoint/{EndpointId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.DeletePipelineEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.DeletePipelineEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `endpointId` | `path` | `EndpointId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### deleteResourcePolicy

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteResourcePolicy(request: Osis.DeleteResourcePolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Osis.DeleteResourcePolicyError>`
- **Wire**: `DELETE /2022-01-01/osis/resourcePolicy/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.DeleteResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.DeleteResourcePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### getPipeline

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPipeline(request: Osis.GetPipelineRequest, options?: RequestOptions): ApiPromise<GetPipelineResponse, Osis.GetPipelineError>`
- **Wire**: `GET /2022-01-01/osis/getPipeline/{PipelineName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPipelineResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.GetPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.GetPipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineName` | `path` | `PipelineName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPipelineResponse` | `getPipelineResponseSchema` | `src/models/get-pipeline-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### getPipelineBlueprint

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPipelineBlueprint(request: Osis.GetPipelineBlueprintRequest, options?: RequestOptions): ApiPromise<GetPipelineBlueprintResponse, Osis.GetPipelineBlueprintError>`
- **Wire**: `GET /2022-01-01/osis/getPipelineBlueprint/{BlueprintName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPipelineBlueprintResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.GetPipelineBlueprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.GetPipelineBlueprintRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `blueprintName` | `path` | `BlueprintName` | `string` | yes |
| `format` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPipelineBlueprintResponse` | `getPipelineBlueprintResponseSchema` | `src/models/get-pipeline-blueprint-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### getPipelineChangeProgress

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPipelineChangeProgress(request: Osis.GetPipelineChangeProgressRequest, options?: RequestOptions): ApiPromise<GetPipelineChangeProgressResponse, Osis.GetPipelineChangeProgressError>`
- **Wire**: `GET /2022-01-01/osis/getPipelineChangeProgress/{PipelineName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPipelineChangeProgressResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.GetPipelineChangeProgressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.GetPipelineChangeProgressRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineName` | `path` | `PipelineName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPipelineChangeProgressResponse` | `getPipelineChangeProgressResponseSchema` | `src/models/get-pipeline-change-progress-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### getResourcePolicy

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourcePolicy(request: Osis.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise<GetResourcePolicyResponse, Osis.GetResourcePolicyError>`
- **Wire**: `GET /2022-01-01/osis/resourcePolicy/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourcePolicyResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.GetResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.GetResourcePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourcePolicyResponse` | `getResourcePolicyResponseSchema` | `src/models/get-resource-policy-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### listPipelineBlueprints

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPipelineBlueprints(options?: RequestOptions): ApiPromise<ListPipelineBlueprintsResponse, Osis.ListPipelineBlueprintsError>`
- **Wire**: `POST /2022-01-01/osis/listPipelineBlueprints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPipelineBlueprintsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.ListPipelineBlueprintsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisInvalidPaginationTokenException"` [400] `OsisInvalidPaginationTokenException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPipelineBlueprintsResponse` | `listPipelineBlueprintsResponseSchema` | `src/models/list-pipeline-blueprints-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisInvalidPaginationTokenException` | `osisInvalidPaginationTokenExceptionSchema` | `src/models/osis-invalid-pagination-token-exception.ts` |

### listPipelineEndpointConnections

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPipelineEndpointConnections(request?: Osis.ListPipelineEndpointConnectionsRequest, options?: RequestOptions): ApiPromise<ListPipelineEndpointConnectionsResponse, Osis.ListPipelineEndpointConnectionsError>`
- **Wire**: `GET /2022-01-01/osis/listPipelineEndpointConnections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPipelineEndpointConnectionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.ListPipelineEndpointConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.ListPipelineEndpointConnectionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPipelineEndpointConnectionsResponse` | `listPipelineEndpointConnectionsResponseSchema` | `src/models/list-pipeline-endpoint-connections-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### listPipelineEndpoints

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPipelineEndpoints(request?: Osis.ListPipelineEndpointsRequest, options?: RequestOptions): ApiPromise<ListPipelineEndpointsResponse, Osis.ListPipelineEndpointsError>`
- **Wire**: `GET /2022-01-01/osis/listPipelineEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPipelineEndpointsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.ListPipelineEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.ListPipelineEndpointsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPipelineEndpointsResponse` | `listPipelineEndpointsResponseSchema` | `src/models/list-pipeline-endpoints-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### listPipelines

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPipelines(request?: Osis.ListPipelinesRequest, options?: RequestOptions): ApiPromise<ListPipelinesResponse, Osis.ListPipelinesError>`
- **Wire**: `GET /2022-01-01/osis/listPipelines`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPipelinesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.ListPipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisInvalidPaginationTokenException"` [400] `OsisInvalidPaginationTokenException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.ListPipelinesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPipelinesResponse` | `listPipelinesResponseSchema` | `src/models/list-pipelines-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisInvalidPaginationTokenException` | `osisInvalidPaginationTokenExceptionSchema` | `src/models/osis-invalid-pagination-token-exception.ts` |

### listTagsForResource

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource(request: Osis.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<OsisListTagsForResourceResponse, Osis.ListTagsForResourceError>`
- **Wire**: `GET /2022-01-01/osis/listTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `OsisListTagsForResourceResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.ListTagsForResourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisListTagsForResourceResponse` | `osisListTagsForResourceResponseSchema` | `src/models/osis-list-tags-for-resource-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### putResourcePolicy

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putResourcePolicy(request: Osis.PutResourcePolicyRequest, options?: RequestOptions): ApiPromise<PutResourcePolicyResponse, Osis.PutResourcePolicyError>`
- **Wire**: `PUT /2022-01-01/osis/resourcePolicy/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutResourcePolicyResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.PutResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.PutResourcePolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `OsisResourcePolicy202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisResourcePolicy202211Request` | `osisResourcePolicy202211RequestSchema` | `src/models/osis-resource-policy202211-request.ts` |
| `PutResourcePolicyResponse` | `putResourcePolicyResponseSchema` | `src/models/put-resource-policy-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### revokePipelineEndpointConnections

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `revokePipelineEndpointConnections(request?: Osis.RevokePipelineEndpointConnectionsRequest, options?: RequestOptions): ApiPromise<RevokePipelineEndpointConnectionsResponse, Osis.RevokePipelineEndpointConnectionsError>`
- **Wire**: `POST /2022-01-01/osis/revokePipelineEndpointConnections`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RevokePipelineEndpointConnectionsResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.RevokePipelineEndpointConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.RevokePipelineEndpointConnectionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OsisRevokePipelineEndpointConnections202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisRevokePipelineEndpointConnections202211Request` | `osisRevokePipelineEndpointConnections202211RequestSchema` | `src/models/osis-revoke-pipeline-endpoint-connections202211-request.ts` |
| `RevokePipelineEndpointConnectionsResponse` | `revokePipelineEndpointConnectionsResponseSchema` | `src/models/revoke-pipeline-endpoint-connections-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### startPipeline

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startPipeline(request: Osis.StartPipelineRequest, options?: RequestOptions): ApiPromise<StartPipelineResponse, Osis.StartPipelineError>`
- **Wire**: `PUT /2022-01-01/osis/startPipeline/{PipelineName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartPipelineResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.StartPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisConflictException"` [409] `OsisConflictException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.StartPipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineName` | `path` | `PipelineName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartPipelineResponse` | `startPipelineResponseSchema` | `src/models/start-pipeline-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisConflictException` | `osisConflictExceptionSchema` | `src/models/osis-conflict-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### stopPipeline

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopPipeline(request: Osis.StopPipelineRequest, options?: RequestOptions): ApiPromise<StopPipelineResponse, Osis.StopPipelineError>`
- **Wire**: `PUT /2022-01-01/osis/stopPipeline/{PipelineName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopPipelineResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.StopPipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisConflictException"` [409] `OsisConflictException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.StopPipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineName` | `path` | `PipelineName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopPipelineResponse` | `stopPipelineResponseSchema` | `src/models/stop-pipeline-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisConflictException` | `osisConflictExceptionSchema` | `src/models/osis-conflict-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### tagResource2

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource2(request: Osis.TagResource2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Osis.TagResource2Error>`
- **Wire**: `POST /2022-01-01/osis/tagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.TagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.TagResource2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |
| `body` | `body` | `OsisTagResource202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisTagResource202211Request` | `osisTagResource202211RequestSchema` | `src/models/osis-tag-resource202211-request.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### untagResource2

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource2(request: Osis.UntagResource2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Osis.UntagResource2Error>`
- **Wire**: `POST /2022-01-01/osis/untagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.UntagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.UntagResource2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |
| `body` | `body` | `OsisUntagResource202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisUntagResource202211Request` | `osisUntagResource202211RequestSchema` | `src/models/osis-untag-resource202211-request.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### updatePipeline

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePipeline(request: Osis.UpdatePipelineRequest, options?: RequestOptions): ApiPromise<UpdatePipelineResponse, Osis.UpdatePipelineError>`
- **Wire**: `PUT /2022-01-01/osis/updatePipeline/{PipelineName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePipelineResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.UpdatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisConflictException"` [409] `OsisConflictException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisResourceNotFoundException"` [404] `OsisResourceNotFoundException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.UpdatePipelineRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pipelineName` | `path` | `PipelineName` | `string` | yes |
| `body` | `body` | — | `OsisUpdatePipeline202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisUpdatePipeline202211Request` | `osisUpdatePipeline202211RequestSchema` | `src/models/osis-update-pipeline202211-request.ts` |
| `UpdatePipelineResponse` | `updatePipelineResponseSchema` | `src/models/update-pipeline-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisConflictException` | `osisConflictExceptionSchema` | `src/models/osis-conflict-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisResourceNotFoundException` | `osisResourceNotFoundExceptionSchema` | `src/models/osis-resource-not-found-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |

### validatePipeline

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `validatePipeline(request?: Osis.ValidatePipelineRequest, options?: RequestOptions): ApiPromise<ValidatePipelineResponse, Osis.ValidatePipelineError>`
- **Wire**: `POST /2022-01-01/osis/validatePipeline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ValidatePipelineResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Osis.ValidatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"osisAccessDeniedException"` [403] `OsisAccessDeniedException` · `"osisDisabledOperationException"` [409] `OsisDisabledOperationException` · `"osisInternalException"` [500] `OsisInternalException` · `"osisValidationException"` [400] `OsisValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Osis.ValidatePipelineRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OsisValidatePipeline202211Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OsisValidatePipeline202211Request` | `osisValidatePipeline202211RequestSchema` | `src/models/osis-validate-pipeline202211-request.ts` |
| `ValidatePipelineResponse` | `validatePipelineResponseSchema` | `src/models/validate-pipeline-response.ts` |
| `OsisAccessDeniedException` | `osisAccessDeniedExceptionSchema` | `src/models/osis-access-denied-exception.ts` |
| `OsisDisabledOperationException` | `osisDisabledOperationExceptionSchema` | `src/models/osis-disabled-operation-exception.ts` |
| `OsisInternalException` | `osisInternalExceptionSchema` | `src/models/osis-internal-exception.ts` |
| `OsisValidationException` | `osisValidationExceptionSchema` | `src/models/osis-validation-exception.ts` |


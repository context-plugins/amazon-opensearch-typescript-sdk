<!-- Generated file — do not edit; regenerated with the SDK. -->

# Domain — operations

Accessor: `client.domain` · Source: `src/resources/domain.ts` · 6 operations · Request and error types: namespace `Domain`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listDomainNames

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainNames(request?: Domain.ListDomainNamesRequest, options?: RequestOptions): ApiPromise<ListDomainNamesResponse, Domain.ListDomainNamesError>`
- **Wire**: `GET /2021-01-01/domain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainNamesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Domain.ListDomainNamesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domain.ListDomainNamesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `engineType` | `query` | `EngineTypeListDomainNames` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EngineTypeListDomainNames` | `engineTypeListDomainNamesSchema` | `src/models/engine-type-list-domain-names.ts` |
| `ListDomainNamesResponse` | `listDomainNamesResponseSchema` | `src/models/list-domain-names-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |

### listDomainNames1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainNames1(request?: Domain.ListDomainNames1Request, options?: RequestOptions): ApiPromise<EsListDomainNamesResponse, Domain.ListDomainNames1Error>`
- **Wire**: `GET /2015-01-01/domain`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListDomainNamesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Domain.ListDomainNames1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domain.ListDomainNames1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `engineType` | `query` | `EngineTypeListDomainNames` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EngineTypeListDomainNames` | `engineTypeListDomainNamesSchema` | `src/models/engine-type-list-domain-names.ts` |
| `EsListDomainNamesResponse` | `esListDomainNamesResponseSchema` | `src/models/es-list-domain-names-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |

### listDomainsForPackage

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainsForPackage(request: Domain.ListDomainsForPackageRequest, options?: RequestOptions): ApiPromise<ListDomainsForPackageResponse, Domain.ListDomainsForPackageError>`
- **Wire**: `GET /2021-01-01/packages/{PackageID}/domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainsForPackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Domain.ListDomainsForPackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domain.ListDomainsForPackageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDomainsForPackageResponse` | `listDomainsForPackageResponseSchema` | `src/models/list-domains-for-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listDomainsForPackage1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainsForPackage1(request: Domain.ListDomainsForPackage1Request, options?: RequestOptions): ApiPromise<EsListDomainsForPackageResponse, Domain.ListDomainsForPackage1Error>`
- **Wire**: `GET /2015-01-01/packages/{PackageID}/domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListDomainsForPackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Domain.ListDomainsForPackage1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domain.ListDomainsForPackage1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsListDomainsForPackageResponse` | `esListDomainsForPackageResponseSchema` | `src/models/es-list-domains-for-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listPackagesForDomain

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPackagesForDomain(request: Domain.ListPackagesForDomainRequest, options?: RequestOptions): ApiPromise<ListPackagesForDomainResponse, Domain.ListPackagesForDomainError>`
- **Wire**: `GET /2021-01-01/domain/{DomainName}/packages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPackagesForDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Domain.ListPackagesForDomainError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domain.ListPackagesForDomainRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPackagesForDomainResponse` | `listPackagesForDomainResponseSchema` | `src/models/list-packages-for-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listPackagesForDomain1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPackagesForDomain1(request: Domain.ListPackagesForDomain1Request, options?: RequestOptions): ApiPromise<EsListPackagesForDomainResponse, Domain.ListPackagesForDomain1Error>`
- **Wire**: `GET /2015-01-01/domain/{DomainName}/packages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListPackagesForDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Domain.ListPackagesForDomain1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domain.ListPackagesForDomain1Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsListPackagesForDomainResponse` | `esListPackagesForDomainResponseSchema` | `src/models/es-list-packages-for-domain-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |


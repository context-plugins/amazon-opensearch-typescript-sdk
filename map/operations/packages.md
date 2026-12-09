<!-- Generated file — do not edit; regenerated with the SDK. -->

# Packages — operations

Accessor: `client.packages` · Source: `src/resources/packages.ts` · 21 operations · Request and error types: namespace `Packages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associatePackage

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associatePackage(request: Packages.AssociatePackageRequest, options?: RequestOptions): ApiPromise<AssociatePackageResponse, Packages.AssociatePackageError>`
- **Wire**: `POST /2021-01-01/packages/associate/{PackageID}/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.AssociatePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.AssociatePackageRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `PackagesAssociate202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesAssociate202111Request` | `packagesAssociate202111RequestSchema` | `src/models/packages-associate202111-request.ts` |
| `AssociatePackageResponse` | `associatePackageResponseSchema` | `src/models/associate-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### associatePackageAmazonOpenSearchServicePackagesApi

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associatePackageAmazonOpenSearchServicePackagesApi(request: Packages.AssociatePackageAmazonOpenSearchServicePackagesApiRequest, options?: RequestOptions): ApiPromise<AssociatePackageResponse, Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError>`
- **Wire**: `POST /2015-01-01/packages/associate/{PackageID}/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.AssociatePackageAmazonOpenSearchServicePackagesApiRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssociatePackageResponse` | `associatePackageResponseSchema` | `src/models/associate-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### associatePackages

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associatePackages(request?: Packages.AssociatePackagesRequest, options?: RequestOptions): ApiPromise<AssociatePackagesResponse, Packages.AssociatePackagesError>`
- **Wire**: `POST /2021-01-01/packages/associateMultiple`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociatePackagesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.AssociatePackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.AssociatePackagesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PackagesAssociateMultiple202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesAssociateMultiple202111Request` | `packagesAssociateMultiple202111RequestSchema` | `src/models/packages-associate-multiple202111-request.ts` |
| `AssociatePackagesResponse` | `associatePackagesResponseSchema` | `src/models/associate-packages-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### createPackage

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPackage(request?: Packages.CreatePackageRequest, options?: RequestOptions): ApiPromise<CreatePackageResponse, Packages.CreatePackageError>`
- **Wire**: `POST /2021-01-01/packages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.CreatePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"invalidTypeException"` [409] `InvalidTypeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.CreatePackageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Packages202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Packages202111Request` | `packages202111RequestSchema` | `src/models/packages202111-request.ts` |
| `CreatePackageResponse` | `createPackageResponseSchema` | `src/models/create-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidTypeException` | `invalidTypeExceptionSchema` | `src/models/invalid-type-exception.ts` |

### createPackage1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPackage1(request?: Packages.CreatePackage1Request, options?: RequestOptions): ApiPromise<CreatePackageResponse, Packages.CreatePackage1Error>`
- **Wire**: `POST /2015-01-01/packages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.CreatePackage1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"invalidTypeException"` [409] `InvalidTypeException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.CreatePackage1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Packages201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Packages201511Request` | `packages201511RequestSchema` | `src/models/packages201511-request.ts` |
| `CreatePackageResponse` | `createPackageResponseSchema` | `src/models/create-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `InvalidTypeException` | `invalidTypeExceptionSchema` | `src/models/invalid-type-exception.ts` |

### deletePackage

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePackage(request: Packages.DeletePackageRequest, options?: RequestOptions): ApiPromise<DeletePackageResponse, Packages.DeletePackageError>`
- **Wire**: `DELETE /2021-01-01/packages/{PackageID}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.DeletePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DeletePackageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePackageResponse` | `deletePackageResponseSchema` | `src/models/delete-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### deletePackage1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePackage1(request: Packages.DeletePackage1Request, options?: RequestOptions): ApiPromise<DeletePackageResponse, Packages.DeletePackage1Error>`
- **Wire**: `DELETE /2015-01-01/packages/{PackageID}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.DeletePackage1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DeletePackage1Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePackageResponse` | `deletePackageResponseSchema` | `src/models/delete-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### describePackages

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describePackages(request?: Packages.DescribePackagesRequest, options?: RequestOptions): ApiPromise<DescribePackagesResponse, Packages.DescribePackagesError>`
- **Wire**: `POST /2021-01-01/packages/describe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribePackagesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.DescribePackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DescribePackagesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PackagesDescribe202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesDescribe202111Request` | `packagesDescribe202111RequestSchema` | `src/models/packages-describe202111-request.ts` |
| `DescribePackagesResponse` | `describePackagesResponseSchema` | `src/models/describe-packages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### describePackages1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describePackages1(request?: Packages.DescribePackages1Request, options?: RequestOptions): ApiPromise<EsDescribePackagesResponse, Packages.DescribePackages1Error>`
- **Wire**: `POST /2015-01-01/packages/describe`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EsDescribePackagesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.DescribePackages1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DescribePackages1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PackagesDescribe201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesDescribe201511Request` | `packagesDescribe201511RequestSchema` | `src/models/packages-describe201511-request.ts` |
| `EsDescribePackagesResponse` | `esDescribePackagesResponseSchema` | `src/models/es-describe-packages-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### dissociatePackage

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `dissociatePackage(request: Packages.DissociatePackageRequest, options?: RequestOptions): ApiPromise<DissociatePackageResponse, Packages.DissociatePackageError>`
- **Wire**: `POST /2021-01-01/packages/dissociate/{PackageID}/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DissociatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.DissociatePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DissociatePackageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DissociatePackageResponse` | `dissociatePackageResponseSchema` | `src/models/dissociate-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### dissociatePackage1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `dissociatePackage1(request: Packages.DissociatePackage1Request, options?: RequestOptions): ApiPromise<DissociatePackageResponse, Packages.DissociatePackage1Error>`
- **Wire**: `POST /2015-01-01/packages/dissociate/{PackageID}/{DomainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DissociatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.DissociatePackage1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DissociatePackage1Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DissociatePackageResponse` | `dissociatePackageResponseSchema` | `src/models/dissociate-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### dissociatePackages

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `dissociatePackages(request?: Packages.DissociatePackagesRequest, options?: RequestOptions): ApiPromise<DissociatePackagesResponse, Packages.DissociatePackagesError>`
- **Wire**: `POST /2021-01-01/packages/dissociateMultiple`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DissociatePackagesResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.DissociatePackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"conflictException"` [409] `ConflictException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.DissociatePackagesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PackagesDissociateMultiple202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesDissociateMultiple202111Request` | `packagesDissociateMultiple202111RequestSchema` | `src/models/packages-dissociate-multiple202111-request.ts` |
| `DissociatePackagesResponse` | `dissociatePackagesResponseSchema` | `src/models/dissociate-packages-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### getPackageVersionHistory12

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPackageVersionHistory12(request: Packages.GetPackageVersionHistory12Request, options?: RequestOptions): ApiPromise<EsGetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory12Error>`
- **Wire**: `GET /2015-01-01/packages/{PackageID}/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsGetPackageVersionHistoryResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.GetPackageVersionHistory12Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.GetPackageVersionHistory12Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EsGetPackageVersionHistoryResponse` | `esGetPackageVersionHistoryResponseSchema` | `src/models/es-get-package-version-history-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getPackageVersionHistory2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPackageVersionHistory2(request: Packages.GetPackageVersionHistory2Request, options?: RequestOptions): ApiPromise<GetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory2Error>`
- **Wire**: `GET /2021-01-01/packages/{PackageID}/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPackageVersionHistoryResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.GetPackageVersionHistory2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.GetPackageVersionHistory2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `packageId` | `path` | `PackageID` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPackageVersionHistoryResponse` | `getPackageVersionHistoryResponseSchema` | `src/models/get-package-version-history-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listDomainsForPackage12

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainsForPackage12(request: Packages.ListDomainsForPackage12Request, options?: RequestOptions): ApiPromise<EsListDomainsForPackageResponse, Packages.ListDomainsForPackage12Error>`
- **Wire**: `GET /2015-01-01/packages/{PackageID}/domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListDomainsForPackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.ListDomainsForPackage12Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.ListDomainsForPackage12Request` (3):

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

### listDomainsForPackage2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainsForPackage2(request: Packages.ListDomainsForPackage2Request, options?: RequestOptions): ApiPromise<ListDomainsForPackageResponse, Packages.ListDomainsForPackage2Error>`
- **Wire**: `GET /2021-01-01/packages/{PackageID}/domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainsForPackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.ListDomainsForPackage2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.ListDomainsForPackage2Request` (3):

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

### listPackagesForDomain12

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPackagesForDomain12(request: Packages.ListPackagesForDomain12Request, options?: RequestOptions): ApiPromise<EsListPackagesForDomainResponse, Packages.ListPackagesForDomain12Error>`
- **Wire**: `GET /2015-01-01/domain/{DomainName}/packages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EsListPackagesForDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.ListPackagesForDomain12Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.ListPackagesForDomain12Request` (3):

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

### listPackagesForDomain2

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPackagesForDomain2(request: Packages.ListPackagesForDomain2Request, options?: RequestOptions): ApiPromise<ListPackagesForDomainResponse, Packages.ListPackagesForDomain2Error>`
- **Wire**: `GET /2021-01-01/domain/{DomainName}/packages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPackagesForDomainResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.ListPackagesForDomain2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"resourceNotFoundException"` [409] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.ListPackagesForDomain2Request` (3):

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

### updatePackage

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePackage(request?: Packages.UpdatePackageRequest, options?: RequestOptions): ApiPromise<UpdatePackageResponse, Packages.UpdatePackageError>`
- **Wire**: `POST /2021-01-01/packages/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.UpdatePackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"limitExceededException"` [409] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.UpdatePackageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PackagesUpdate202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesUpdate202111Request` | `packagesUpdate202111RequestSchema` | `src/models/packages-update202111-request.ts` |
| `UpdatePackageResponse` | `updatePackageResponseSchema` | `src/models/update-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### updatePackage1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePackage1(request?: Packages.UpdatePackage1Request, options?: RequestOptions): ApiPromise<UpdatePackageResponse, Packages.UpdatePackage1Error>`
- **Wire**: `POST /2015-01-01/packages/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePackageResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.UpdatePackage1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"limitExceededException"` [409] `LimitExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.UpdatePackage1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PackagesUpdate201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesUpdate201511Request` | `packagesUpdate201511RequestSchema` | `src/models/packages-update201511-request.ts` |
| `UpdatePackageResponse` | `updatePackageResponseSchema` | `src/models/update-package-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |

### updatePackageScope

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePackageScope(request?: Packages.UpdatePackageScopeRequest, options?: RequestOptions): ApiPromise<UpdatePackageScopeResponse, Packages.UpdatePackageScopeError>`
- **Wire**: `POST /2021-01-01/packages/updateScope`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePackageScopeResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Packages.UpdatePackageScopeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Packages.UpdatePackageScopeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PackagesUpdateScope202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PackagesUpdateScope202111Request` | `packagesUpdateScope202111RequestSchema` | `src/models/packages-update-scope202111-request.ts` |
| `UpdatePackageScopeResponse` | `updatePackageScopeResponseSchema` | `src/models/update-package-scope-response.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |


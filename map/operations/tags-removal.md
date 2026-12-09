<!-- Generated file — do not edit; regenerated with the SDK. -->

# TagsRemoval — operations

Accessor: `client.tagsRemoval` · Source: `src/resources/tags-removal.ts` · 2 operations · Request and error types: namespace `TagsRemoval`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### removeTags

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeTags(request?: TagsRemoval.RemoveTagsRequest, options?: RequestOptions): ApiPromise<string, TagsRemoval.RemoveTagsError>`
- **Wire**: `POST /2021-01-01/tags-removal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `TagsRemoval.RemoveTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagsRemoval.RemoveTagsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagsRemoval202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRemoval202111Request` | `tagsRemoval202111RequestSchema` | `src/models/tags-removal202111-request.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |

### removeTags1

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeTags1(request?: TagsRemoval.RemoveTags1Request, options?: RequestOptions): ApiPromise<string, TagsRemoval.RemoveTags1Error>`
- **Wire**: `POST /2015-01-01/tags-removal`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `TagsRemoval.RemoveTags1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"baseException"` [400] `BaseException` · `"internalException"` [500] `InternalException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagsRemoval.RemoveTags1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagsRemoval201511Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRemoval201511Request` | `tagsRemoval201511RequestSchema` | `src/models/tags-removal201511-request.ts` |
| `BaseException` | `baseExceptionSchema` | `src/models/base-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |


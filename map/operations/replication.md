<!-- Generated file — do not edit; regenerated with the SDK. -->

# Replication — operations

Accessor: `client.replication` · Source: `src/resources/replication.ts` · 5 operations · Request and error types: namespace `Replication`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-opensearch`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addReplicationPeer

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addReplicationPeer(request: Replication.AddReplicationPeerRequest, options?: RequestOptions): ApiPromise<AddReplicationPeerResponse, Replication.AddReplicationPeerError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/replication/addPeer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddReplicationPeerResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Replication.AddReplicationPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.AddReplicationPeerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainReplicationAddPeer202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainReplicationAddPeer202111Request` | `opensearchDomainReplicationAddPeer202111RequestSchema` | `src/models/opensearch-domain-replication-add-peer202111-request.ts` |
| `AddReplicationPeerResponse` | `addReplicationPeerResponseSchema` | `src/models/add-replication-peer-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeDomainReplication

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDomainReplication(request: Replication.DescribeDomainReplicationRequest, options?: RequestOptions): ApiPromise<DescribeDomainReplicationResponse, Replication.DescribeDomainReplicationError>`
- **Wire**: `GET /2021-01-01/opensearch/domain/{DomainName}/replication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDomainReplicationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Replication.DescribeDomainReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.DescribeDomainReplicationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDomainReplicationResponse` | `describeDomainReplicationResponseSchema` | `src/models/describe-domain-replication-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### failoverReplication

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `failoverReplication(request: Replication.FailoverReplicationRequest, options?: RequestOptions): ApiPromise<FailoverReplicationResponse, Replication.FailoverReplicationError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/replication/failover`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FailoverReplicationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Replication.FailoverReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.FailoverReplicationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainReplicationFailover202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainReplicationFailover202111Request` | `opensearchDomainReplicationFailover202111RequestSchema` | `src/models/opensearch-domain-replication-failover202111-request.ts` |
| `FailoverReplicationResponse` | `failoverReplicationResponseSchema` | `src/models/failover-replication-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### removeReplicationPeer

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeReplicationPeer(request: Replication.RemoveReplicationPeerRequest, options?: RequestOptions): ApiPromise<RemoveReplicationPeerResponse, Replication.RemoveReplicationPeerError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/replication/removePeer`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveReplicationPeerResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Replication.RemoveReplicationPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.RemoveReplicationPeerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainReplicationRemovePeer202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainReplicationRemovePeer202111Request` | `opensearchDomainReplicationRemovePeer202111RequestSchema` | `src/models/opensearch-domain-replication-remove-peer202111-request.ts` |
| `RemoveReplicationPeerResponse` | `removeReplicationPeerResponseSchema` | `src/models/remove-replication-peer-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### switchoverReplication

- **Server**: `defaultAmazonOpenSearchServiceCapabilityApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `switchoverReplication(request: Replication.SwitchoverReplicationRequest, options?: RequestOptions): ApiPromise<SwitchoverReplicationResponse, Replication.SwitchoverReplicationError>`
- **Wire**: `POST /2021-01-01/opensearch/domain/{DomainName}/replication/switchover`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SwitchoverReplicationResponse`
- **Error**: `AmazonOpensearchError` with `kind: "api"`, an instance of `Replication.SwitchoverReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"disabledOperationException"` [409] `DisabledOperationException` · `"internalException"` [500] `InternalException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Replication.SwitchoverReplicationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `OpensearchDomainReplicationSwitchover202111Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpensearchDomainReplicationSwitchover202111Request` | `opensearchDomainReplicationSwitchover202111RequestSchema` | `src/models/opensearch-domain-replication-switchover202111-request.ts` |
| `SwitchoverReplicationResponse` | `switchoverReplicationResponseSchema` | `src/models/switchover-replication-response.ts` |
| `DisabledOperationException` | `disabledOperationExceptionSchema` | `src/models/disabled-operation-exception.ts` |
| `InternalException` | `internalExceptionSchema` | `src/models/internal-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |


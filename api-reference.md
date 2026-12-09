# Reference

> Source: [AmazonOpensearchClient](src/client.ts)

## AccessPolicy

> Source: [AccessPolicy](src/resources/access-policy.ts)

<details>
<summary><code>createAccessPolicy(request: AccessPolicy.CreateAccessPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicy.CreateAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data access policy for OpenSearch Serverless. Access policies limit access to collections and the resources within them, and allow a user to access that data irrespective of the access mechanism or network source. For more information, see Data access control for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicy.createAccessPolicy({
    xAmzTarget: XAmzTarget.OpenSearchServerlessCreateAccessPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicy.CreateAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicy
  .createAccessPolicy({ xAmzTarget: XAmzTarget.OpenSearchServerlessCreateAccessPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicy.createAccessPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicy.CreateAccessPolicyError](src/resources/access-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicy.createAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicy.CreateAccessPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccessPolicy(request: AccessPolicy.DeleteAccessPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicy.DeleteAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicy.deleteAccessPolicy({
    xAmzTarget: XAmzTargetDeleteAccessPolicy.OpenSearchServerlessDeleteAccessPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicy.DeleteAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicy
  .deleteAccessPolicy({ xAmzTarget: XAmzTargetDeleteAccessPolicy.OpenSearchServerlessDeleteAccessPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAccessPolicy](src/models/xamz-target-delete-access-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicy.deleteAccessPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicy.DeleteAccessPolicyError](src/resources/access-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicy.deleteAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicy.DeleteAccessPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPolicy(request: AccessPolicy.GetAccessPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicy.GetAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicy.getAccessPolicy({
    xAmzTarget: XAmzTargetGetAccessPolicy.OpenSearchServerlessGetAccessPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicy.GetAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicy
  .getAccessPolicy({ xAmzTarget: XAmzTargetGetAccessPolicy.OpenSearchServerlessGetAccessPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAccessPolicy](src/models/xamz-target-get-access-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicy.getAccessPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicy.GetAccessPolicyError](src/resources/access-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicy.getAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicy.GetAccessPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccessPolicies(request: AccessPolicy.ListAccessPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicy.ListAccessPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a list of OpenSearch Serverless access policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicy.listAccessPolicies({
    xAmzTarget: XAmzTargetListAccessPolicies.OpenSearchServerlessListAccessPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicy.ListAccessPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicy
  .listAccessPolicies({ xAmzTarget: XAmzTargetListAccessPolicies.OpenSearchServerlessListAccessPolicies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccessPolicies](src/models/xamz-target-list-access-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicy.listAccessPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicy.ListAccessPoliciesError](src/resources/access-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicy.listAccessPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicy.ListAccessPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccessPolicy(request: AccessPolicy.UpdateAccessPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessPolicy.UpdateAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessPolicy.updateAccessPolicy({
    xAmzTarget: XAmzTargetUpdateAccessPolicy.OpenSearchServerlessUpdateAccessPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicy.UpdateAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicy
  .updateAccessPolicy({ xAmzTarget: XAmzTargetUpdateAccessPolicy.OpenSearchServerlessUpdateAccessPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAccessPolicy](src/models/xamz-target-update-access-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicy.updateAccessPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessPolicy.UpdateAccessPolicyError](src/resources/access-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicy.updateAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessPolicy.UpdateAccessPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Capability

> Source: [Capability](src/resources/capability.ts)

<details>
<summary><code>deregisterCapability(request: Capability.DeregisterCapabilityRequest, options?: RequestOptions): ApiPromise&lt;DeregisterCapabilityResponse, Capability.DeregisterCapabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters a capability from an OpenSearch UI application. This operation removes the capability and its associated configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.capability.deregisterCapability({
    applicationId: "some example string",
    capabilityName: "some example string",
  });
  // TODO: Handle 'response' of type DeregisterCapabilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Capability.DeregisterCapabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capability
  .deregisterCapability({ applicationId: "some example string", capabilityName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeregisterCapabilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the OpenSearch UI application to deregister the capability from. |
| <code>capabilityName</code> | <code>string</code> | The name of the capability to deregister. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capability.deregisterCapability(request)`

- **OnSuccess**: <code>[DeregisterCapabilityResponse](src/models/deregister-capability-response.ts)</code>
- **OnError**: throws <code>[Capability.DeregisterCapabilityError](src/resources/capability.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capability.deregisterCapability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeregisterCapabilityResponse, Capability.DeregisterCapabilityError&gt;</code>, with `result.value` of type <code>[DeregisterCapabilityResponse](src/models/deregister-capability-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCapability(request: Capability.GetCapabilityRequest, options?: RequestOptions): ApiPromise&lt;GetCapabilityResponse, Capability.GetCapabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a registered capability for an OpenSearch UI application, including its configuration and current status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.capability.getCapability({
    applicationId: "some example string",
    capabilityName: "some example string",
  });
  // TODO: Handle 'response' of type GetCapabilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Capability.GetCapabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capability
  .getCapability({ applicationId: "some example string", capabilityName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCapabilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the OpenSearch UI application. |
| <code>capabilityName</code> | <code>string</code> | The name of the capability to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capability.getCapability(request)`

- **OnSuccess**: <code>[GetCapabilityResponse](src/models/get-capability-response.ts)</code>
- **OnError**: throws <code>[Capability.GetCapabilityError](src/resources/capability.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capability.getCapability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCapabilityResponse, Capability.GetCapabilityError&gt;</code>, with `result.value` of type <code>[GetCapabilityResponse](src/models/get-capability-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerCapability(request: Capability.RegisterCapabilityRequest, options?: RequestOptions): ApiPromise&lt;RegisterCapabilityResponse, Capability.RegisterCapabilityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a capability for an OpenSearch UI application. Use this operation to enable specific capabilities, such as AI features, for a given application. The capability configuration defines the type and settings of the capability to register. For more information about the AI features, see Agentic AI for OpenSearch UI.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.capability.registerCapability({ applicationId: "some example string" });
  // TODO: Handle 'response' of type RegisterCapabilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Capability.RegisterCapabilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capability
  .registerCapability({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterCapabilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the OpenSearch UI application to register the capability for. |
| <code>body?</code> | <code>[OpensearchApplicationCapabilityRegister202111Request](src/models/opensearch-application-capability-register202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capability.registerCapability(request)`

- **OnSuccess**: <code>[RegisterCapabilityResponse](src/models/register-capability-response.ts)</code>
- **OnError**: throws <code>[Capability.RegisterCapabilityError](src/resources/capability.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capability.registerCapability(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterCapabilityResponse, Capability.RegisterCapabilityError&gt;</code>, with `result.value` of type <code>[RegisterCapabilityResponse](src/models/register-capability-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Collection

> Source: [Collection](src/resources/collection.ts)

<details>
<summary><code>batchGetCollection(request: Collection.BatchGetCollectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Collection.BatchGetCollectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns attributes for one or more collections, including the collection endpoint, the OpenSearch Dashboards endpoint, and FIPS-compliant endpoints. For more information, see Creating and managing Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collection.batchGetCollection({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceCollectionApi.OpenSearchServerlessBatchGetCollection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Collection.BatchGetCollectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collection
  .batchGetCollection({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceCollectionApi.OpenSearchServerlessBatchGetCollection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceCollectionApi](src/models/xamz-target-amazon-open-search-service-collection-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collection.batchGetCollection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Collection.BatchGetCollectionError](src/resources/collection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collection.batchGetCollection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Collection.BatchGetCollectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCollection(request: Collection.CreateCollectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Collection.CreateCollectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new OpenSearch Serverless collection. For more information, see Creating and managing Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collection.createCollection({
    xAmzTarget: XAmzTargetCreateCollection.OpenSearchServerlessCreateCollection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Collection.CreateCollectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collection
  .createCollection({ xAmzTarget: XAmzTargetCreateCollection.OpenSearchServerlessCreateCollection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCollection](src/models/xamz-target-create-collection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collection.createCollection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Collection.CreateCollectionError](src/resources/collection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collection.createCollection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Collection.CreateCollectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCollection(request: Collection.DeleteCollectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Collection.DeleteCollectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an OpenSearch Serverless collection. For more information, see Creating and managing Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collection.deleteCollection({
    xAmzTarget: XAmzTargetDeleteCollection.OpenSearchServerlessDeleteCollection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Collection.DeleteCollectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collection
  .deleteCollection({ xAmzTarget: XAmzTargetDeleteCollection.OpenSearchServerlessDeleteCollection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCollection](src/models/xamz-target-delete-collection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collection.deleteCollection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Collection.DeleteCollectionError](src/resources/collection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collection.deleteCollection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Collection.DeleteCollectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollections(request: Collection.ListCollectionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Collection.ListCollectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all OpenSearch Serverless collections. For more information, see Creating and managing Amazon OpenSearch Serverless collections. Make sure to include an empty request body {} if you don't include any collection filters in the request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collection.listCollections({
    xAmzTarget: XAmzTargetListCollections.OpenSearchServerlessListCollections,
  });
} catch (err) {
  // TODO: Handle 'err' of type Collection.ListCollectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collection
  .listCollections({ xAmzTarget: XAmzTargetListCollections.OpenSearchServerlessListCollections })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCollections](src/models/xamz-target-list-collections.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collection.listCollections(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Collection.ListCollectionsError](src/resources/collection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collection.listCollections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Collection.ListCollectionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCollection(request: Collection.UpdateCollectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Collection.UpdateCollectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an OpenSearch Serverless collection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collection.updateCollection({
    xAmzTarget: XAmzTargetUpdateCollection.OpenSearchServerlessUpdateCollection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Collection.UpdateCollectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collection
  .updateCollection({ xAmzTarget: XAmzTargetUpdateCollection.OpenSearchServerlessUpdateCollection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCollection](src/models/xamz-target-update-collection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collection.updateCollection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Collection.UpdateCollectionError](src/resources/collection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collection.updateCollection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Collection.UpdateCollectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CollectionGroup

> Source: [CollectionGroup](src/resources/collection-group.ts)

<details>
<summary><code>batchGetCollectionGroup(request: CollectionGroup.BatchGetCollectionGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CollectionGroup.BatchGetCollectionGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns attributes for one or more collection groups, including capacity limits and the number of collections in each group. For more information, see Creating and managing Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collectionGroup.batchGetCollectionGroup({
    xAmzTarget:
      XAmzTargetAmazonOpenSearchServiceCollectionGroupApi.OpenSearchServerlessBatchGetCollectionGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type CollectionGroup.BatchGetCollectionGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collectionGroup
  .batchGetCollectionGroup({
    xAmzTarget:
      XAmzTargetAmazonOpenSearchServiceCollectionGroupApi.OpenSearchServerlessBatchGetCollectionGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceCollectionGroupApi](src/models/xamz-target-amazon-open-search-service-collection-group-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collectionGroup.batchGetCollectionGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CollectionGroup.BatchGetCollectionGroupError](src/resources/collection-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collectionGroup.batchGetCollectionGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CollectionGroup.BatchGetCollectionGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCollectionGroup(request: CollectionGroup.CreateCollectionGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CollectionGroup.CreateCollectionGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a collection group within OpenSearch Serverless. Collection groups let you manage OpenSearch Compute Units (OCUs) at a group level, with multiple collections sharing the group's capacity limits. For more information, see Managing collection groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collectionGroup.createCollectionGroup({
    xAmzTarget: XAmzTargetCreateCollectionGroup.OpenSearchServerlessCreateCollectionGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type CollectionGroup.CreateCollectionGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collectionGroup
  .createCollectionGroup({
    xAmzTarget: XAmzTargetCreateCollectionGroup.OpenSearchServerlessCreateCollectionGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCollectionGroup](src/models/xamz-target-create-collection-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collectionGroup.createCollectionGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CollectionGroup.CreateCollectionGroupError](src/resources/collection-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collectionGroup.createCollectionGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CollectionGroup.CreateCollectionGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCollectionGroup(request: CollectionGroup.DeleteCollectionGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CollectionGroup.DeleteCollectionGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a collection group. You can only delete empty collection groups that contain no collections. For more information, see Creating and managing Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collectionGroup.deleteCollectionGroup({
    xAmzTarget: XAmzTargetDeleteCollectionGroup.OpenSearchServerlessDeleteCollectionGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type CollectionGroup.DeleteCollectionGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collectionGroup
  .deleteCollectionGroup({
    xAmzTarget: XAmzTargetDeleteCollectionGroup.OpenSearchServerlessDeleteCollectionGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCollectionGroup](src/models/xamz-target-delete-collection-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collectionGroup.deleteCollectionGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CollectionGroup.DeleteCollectionGroupError](src/resources/collection-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collectionGroup.deleteCollectionGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CollectionGroup.DeleteCollectionGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollectionGroups(request: CollectionGroup.ListCollectionGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CollectionGroup.ListCollectionGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of collection groups. For more information, see Creating and managing Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collectionGroup.listCollectionGroups({
    xAmzTarget: XAmzTargetListCollectionGroups.OpenSearchServerlessListCollectionGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type CollectionGroup.ListCollectionGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collectionGroup
  .listCollectionGroups({
    xAmzTarget: XAmzTargetListCollectionGroups.OpenSearchServerlessListCollectionGroups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCollectionGroups](src/models/xamz-target-list-collection-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collectionGroup.listCollectionGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CollectionGroup.ListCollectionGroupsError](src/resources/collection-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collectionGroup.listCollectionGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CollectionGroup.ListCollectionGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCollectionGroup(request: CollectionGroup.UpdateCollectionGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CollectionGroup.UpdateCollectionGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description and capacity limits of a collection group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.collectionGroup.updateCollectionGroup({
    xAmzTarget: XAmzTargetUpdateCollectionGroup.OpenSearchServerlessUpdateCollectionGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type CollectionGroup.UpdateCollectionGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collectionGroup
  .updateCollectionGroup({
    xAmzTarget: XAmzTargetUpdateCollectionGroup.OpenSearchServerlessUpdateCollectionGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCollectionGroup](src/models/xamz-target-update-collection-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collectionGroup.updateCollectionGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CollectionGroup.UpdateCollectionGroupError](src/resources/collection-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collectionGroup.updateCollectionGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CollectionGroup.UpdateCollectionGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Config

> Source: [Config](src/resources/config.ts)

<details>
<summary><code>cancelDomainConfigChange(request: Config.CancelDomainConfigChangeRequest, options?: RequestOptions): ApiPromise&lt;CancelDomainConfigChangeResponse, Config.CancelDomainConfigChangeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a pending configuration change on an Amazon OpenSearch Service domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.cancelDomainConfigChange({ domainName: "some example string" });
  // TODO: Handle 'response' of type CancelDomainConfigChangeResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.CancelDomainConfigChangeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config
  .cancelDomainConfigChange({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelDomainConfigChangeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>body?</code> | <code>[OpensearchDomainConfigCancel202111Request](src/models/opensearch-domain-config-cancel202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.cancelDomainConfigChange(request)`

- **OnSuccess**: <code>[CancelDomainConfigChangeResponse](src/models/cancel-domain-config-change-response.ts)</code>
- **OnError**: throws <code>[Config.CancelDomainConfigChangeError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.cancelDomainConfigChange(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelDomainConfigChangeResponse, Config.CancelDomainConfigChangeError&gt;</code>, with `result.value` of type <code>[CancelDomainConfigChangeResponse](src/models/cancel-domain-config-change-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelDomainConfigChange1(request: Config.CancelDomainConfigChange1Request, options?: RequestOptions): ApiPromise&lt;CancelDomainConfigChangeResponse, Config.CancelDomainConfigChange1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a pending configuration change on an Amazon OpenSearch Service domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.cancelDomainConfigChange1({ domainName: "some example string" });
  // TODO: Handle 'response' of type CancelDomainConfigChangeResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.CancelDomainConfigChange1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config
  .cancelDomainConfigChange1({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelDomainConfigChangeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | Name of the OpenSearch Service domain configuration request to cancel. |
| <code>body?</code> | <code>[EsDomainConfigCancel201511Request](src/models/es-domain-config-cancel201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.cancelDomainConfigChange1(request)`

- **OnSuccess**: <code>[CancelDomainConfigChangeResponse](src/models/cancel-domain-config-change-response.ts)</code>
- **OnError**: throws <code>[Config.CancelDomainConfigChange1Error](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.cancelDomainConfigChange1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelDomainConfigChangeResponse, Config.CancelDomainConfigChange1Error&gt;</code>, with `result.value` of type <code>[CancelDomainConfigChangeResponse](src/models/cancel-domain-config-change-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainConfig(request: Config.DescribeDomainConfigRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainConfigResponse, Config.DescribeDomainConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the configuration of an Amazon OpenSearch Service domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.describeDomainConfig({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.DescribeDomainConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config.describeDomainConfig({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | Name of the OpenSearch Service domain configuration that you want to describe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.describeDomainConfig(request)`

- **OnSuccess**: <code>[DescribeDomainConfigResponse](src/models/describe-domain-config-response.ts)</code>
- **OnError**: throws <code>[Config.DescribeDomainConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.describeDomainConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainConfigResponse, Config.DescribeDomainConfigError&gt;</code>, with `result.value` of type <code>[DescribeDomainConfigResponse](src/models/describe-domain-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeElasticsearchDomainConfig(request: Config.DescribeElasticsearchDomainConfigRequest, options?: RequestOptions): ApiPromise&lt;DescribeElasticsearchDomainConfigResponse, Config.DescribeElasticsearchDomainConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.describeElasticsearchDomainConfig({
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeElasticsearchDomainConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.DescribeElasticsearchDomainConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config
  .describeElasticsearchDomainConfig({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeElasticsearchDomainConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The Elasticsearch domain that you want to get information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.describeElasticsearchDomainConfig(request)`

- **OnSuccess**: <code>[DescribeElasticsearchDomainConfigResponse](src/models/describe-elasticsearch-domain-config-response.ts)</code>
- **OnError**: throws <code>[Config.DescribeElasticsearchDomainConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.describeElasticsearchDomainConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeElasticsearchDomainConfigResponse, Config.DescribeElasticsearchDomainConfigError&gt;</code>, with `result.value` of type <code>[DescribeElasticsearchDomainConfigResponse](src/models/describe-elasticsearch-domain-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomainConfig(request: Config.UpdateDomainConfigRequest, options?: RequestOptions): ApiPromise&lt;UpdateDomainConfigResponse, Config.UpdateDomainConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the cluster configuration of the specified Amazon OpenSearch Service domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.updateDomainConfig({ domainName: "some example string" });
  // TODO: Handle 'response' of type UpdateDomainConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.UpdateDomainConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config.updateDomainConfig({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDomainConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain that you're updating. |
| <code>body?</code> | <code>[OpensearchDomainConfig202111Request](src/models/opensearch-domain-config202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.updateDomainConfig(request)`

- **OnSuccess**: <code>[UpdateDomainConfigResponse](src/models/update-domain-config-response.ts)</code>
- **OnError**: throws <code>[Config.UpdateDomainConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.updateDomainConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDomainConfigResponse, Config.UpdateDomainConfigError&gt;</code>, with `result.value` of type <code>[UpdateDomainConfigResponse](src/models/update-domain-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateElasticsearchDomainConfig(request: Config.UpdateElasticsearchDomainConfigRequest, options?: RequestOptions): ApiPromise&lt;UpdateElasticsearchDomainConfigResponse, Config.UpdateElasticsearchDomainConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.updateElasticsearchDomainConfig({ domainName: "some example string" });
  // TODO: Handle 'response' of type UpdateElasticsearchDomainConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.UpdateElasticsearchDomainConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config
  .updateElasticsearchDomainConfig({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateElasticsearchDomainConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the Elasticsearch domain that you are updating. |
| <code>body?</code> | <code>[EsDomainConfig201511Request](src/models/es-domain-config201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.updateElasticsearchDomainConfig(request)`

- **OnSuccess**: <code>[UpdateElasticsearchDomainConfigResponse](src/models/update-elasticsearch-domain-config-response.ts)</code>
- **OnError**: throws <code>[Config.UpdateElasticsearchDomainConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.updateElasticsearchDomainConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateElasticsearchDomainConfigResponse, Config.UpdateElasticsearchDomainConfigError&gt;</code>, with `result.value` of type <code>[UpdateElasticsearchDomainConfigResponse](src/models/update-elasticsearch-domain-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataSourceApi

> Source: [DataSourceApi](src/resources/data-source-api.ts)

<details>
<summary><code>addDataSource(request: DataSourceApi.AddDataSourceRequest, options?: RequestOptions): ApiPromise&lt;AddDataSourceResponse, DataSourceApi.AddDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new direct-query data source to the specified domain. For more information, see Creating Amazon OpenSearch Service data source integrations with Amazon S3.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSourceApi.addDataSource({ domainName: "some example string" });
  // TODO: Handle 'response' of type AddDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSourceApi.AddDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceApi.addDataSource({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain to add the data source to. |
| <code>body?</code> | <code>[OpensearchDomainDataSource202111Request](src/models/opensearch-domain-data-source202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceApi.addDataSource(request)`

- **OnSuccess**: <code>[AddDataSourceResponse](src/models/add-data-source-response.ts)</code>
- **OnError**: throws <code>[DataSourceApi.AddDataSourceError](src/resources/data-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceApi.addDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddDataSourceResponse, DataSourceApi.AddDataSourceError&gt;</code>, with `result.value` of type <code>[AddDataSourceResponse](src/models/add-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataSource(request: DataSourceApi.DeleteDataSourceRequest, options?: RequestOptions): ApiPromise&lt;DeleteDataSourceResponse, DataSourceApi.DeleteDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a direct-query data source. For more information, see Deleting an Amazon OpenSearch Service data source with Amazon S3.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSourceApi.deleteDataSource({
    domainName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSourceApi.DeleteDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceApi
  .deleteDataSource({ domainName: "some example string", name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>name</code> | <code>string</code> | The name of the data source to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceApi.deleteDataSource(request)`

- **OnSuccess**: <code>[DeleteDataSourceResponse](src/models/delete-data-source-response.ts)</code>
- **OnError**: throws <code>[DataSourceApi.DeleteDataSourceError](src/resources/data-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceApi.deleteDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDataSourceResponse, DataSourceApi.DeleteDataSourceError&gt;</code>, with `result.value` of type <code>[DeleteDataSourceResponse](src/models/delete-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataSource(request: DataSourceApi.GetDataSourceRequest, options?: RequestOptions): ApiPromise&lt;GetDataSourceResponse, DataSourceApi.GetDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a direct query data source.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSourceApi.getDataSource({
    domainName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type GetDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSourceApi.GetDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceApi
  .getDataSource({ domainName: "some example string", name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>name</code> | <code>string</code> | The name of the data source to get information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceApi.getDataSource(request)`

- **OnSuccess**: <code>[GetDataSourceResponse](src/models/get-data-source-response.ts)</code>
- **OnError**: throws <code>[DataSourceApi.GetDataSourceError](src/resources/data-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceApi.getDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataSourceResponse, DataSourceApi.GetDataSourceError&gt;</code>, with `result.value` of type <code>[GetDataSourceResponse](src/models/get-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSources(request: DataSourceApi.ListDataSourcesRequest, options?: RequestOptions): ApiPromise&lt;ListDataSourcesResponse, DataSourceApi.ListDataSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists direct-query data sources for a specific domain. For more information, see For more information, see Working with Amazon OpenSearch Service direct queries with Amazon S3.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSourceApi.listDataSources({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListDataSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSourceApi.ListDataSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceApi
  .listDataSources({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceApi.listDataSources(request)`

- **OnSuccess**: <code>[ListDataSourcesResponse](src/models/list-data-sources-response.ts)</code>
- **OnError**: throws <code>[DataSourceApi.ListDataSourcesError](src/resources/data-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceApi.listDataSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSourcesResponse, DataSourceApi.ListDataSourcesError&gt;</code>, with `result.value` of type <code>[ListDataSourcesResponse](src/models/list-data-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataSource(request: DataSourceApi.UpdateDataSourceRequest, options?: RequestOptions): ApiPromise&lt;UpdateDataSourceResponse, DataSourceApi.UpdateDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a direct-query data source. For more information, see Working with Amazon OpenSearch Service data source integrations with Amazon S3.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSourceApi.updateDataSource({
    domainName: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSourceApi.UpdateDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSourceApi
  .updateDataSource({ domainName: "some example string", name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>name</code> | <code>string</code> | The name of the data source to modify. |
| <code>body?</code> | <code>[OpensearchDomainDataSource202111RequestUpdateDataSource](src/models/opensearch-domain-data-source202111-request-update-data-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSourceApi.updateDataSource(request)`

- **OnSuccess**: <code>[UpdateDataSourceResponse](src/models/update-data-source-response.ts)</code>
- **OnError**: throws <code>[DataSourceApi.UpdateDataSourceError](src/resources/data-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSourceApi.updateDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDataSourceResponse, DataSourceApi.UpdateDataSourceError&gt;</code>, with `result.value` of type <code>[UpdateDataSourceResponse](src/models/update-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Domain

> Source: [Domain](src/resources/domain.ts)

<details>
<summary><code>listDomainNames(request?: Domain.ListDomainNamesRequest, options?: RequestOptions): ApiPromise&lt;ListDomainNamesResponse, Domain.ListDomainNamesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the names of all Amazon OpenSearch Service domains owned by the current user in the active Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domain.listDomainNames();
  // TODO: Handle 'response' of type ListDomainNamesResponse
} catch (err) {
  // TODO: Handle 'err' of type Domain.ListDomainNamesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domain.listDomainNames().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainNamesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>engineType?</code> | <code>[EngineTypeListDomainNames](src/models/engine-type-list-domain-names.ts)</code> | Filters the output by domain engine type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domain.listDomainNames(request)`

- **OnSuccess**: <code>[ListDomainNamesResponse](src/models/list-domain-names-response.ts)</code>
- **OnError**: throws <code>[Domain.ListDomainNamesError](src/resources/domain.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domain.listDomainNames(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainNamesResponse, Domain.ListDomainNamesError&gt;</code>, with `result.value` of type <code>[ListDomainNamesResponse](src/models/list-domain-names-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainNames1(request?: Domain.ListDomainNames1Request, options?: RequestOptions): ApiPromise&lt;EsListDomainNamesResponse, Domain.ListDomainNames1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the name of all Elasticsearch domains owned by the current user's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domain.listDomainNames1();
  // TODO: Handle 'response' of type EsListDomainNamesResponse
} catch (err) {
  // TODO: Handle 'err' of type Domain.ListDomainNames1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domain.listDomainNames1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListDomainNamesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>engineType?</code> | <code>[EngineTypeListDomainNames](src/models/engine-type-list-domain-names.ts)</code> | Optional parameter to filter the output by domain engine type. Acceptable values are 'Elasticsearch' and 'OpenSearch'. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domain.listDomainNames1(request)`

- **OnSuccess**: <code>[EsListDomainNamesResponse](src/models/es-list-domain-names-response.ts)</code>
- **OnError**: throws <code>[Domain.ListDomainNames1Error](src/resources/domain.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domain.listDomainNames1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListDomainNamesResponse, Domain.ListDomainNames1Error&gt;</code>, with `result.value` of type <code>[EsListDomainNamesResponse](src/models/es-list-domain-names-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainsForPackage(request: Domain.ListDomainsForPackageRequest, options?: RequestOptions): ApiPromise&lt;ListDomainsForPackageResponse, Domain.ListDomainsForPackageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all Amazon OpenSearch Service domains associated with a given package. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domain.listDomainsForPackage({ packageId: "some example string" });
  // TODO: Handle 'response' of type ListDomainsForPackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Domain.ListDomainsForPackageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domain.listDomainsForPackage({ packageId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainsForPackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | The unique identifier of the package for which to list associated domains. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListDomainsForPackage operation returns a nextToken, you can include the returned nextToken in subsequent ListDomainsForPackage operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domain.listDomainsForPackage(request)`

- **OnSuccess**: <code>[ListDomainsForPackageResponse](src/models/list-domains-for-package-response.ts)</code>
- **OnError**: throws <code>[Domain.ListDomainsForPackageError](src/resources/domain.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domain.listDomainsForPackage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainsForPackageResponse, Domain.ListDomainsForPackageError&gt;</code>, with `result.value` of type <code>[ListDomainsForPackageResponse](src/models/list-domains-for-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainsForPackage1(request: Domain.ListDomainsForPackage1Request, options?: RequestOptions): ApiPromise&lt;EsListDomainsForPackageResponse, Domain.ListDomainsForPackage1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all Amazon ES domains associated with the package.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domain.listDomainsForPackage1({ packageId: "some example string" });
  // TODO: Handle 'response' of type EsListDomainsForPackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Domain.ListDomainsForPackage1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domain.listDomainsForPackage1({ packageId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListDomainsForPackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | The package for which to list domains. |
| <code>maxResults?</code> | <code>number</code> | Limits results to a maximum number of domains. |
| <code>nextToken?</code> | <code>string</code> | Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domain.listDomainsForPackage1(request)`

- **OnSuccess**: <code>[EsListDomainsForPackageResponse](src/models/es-list-domains-for-package-response.ts)</code>
- **OnError**: throws <code>[Domain.ListDomainsForPackage1Error](src/resources/domain.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domain.listDomainsForPackage1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListDomainsForPackageResponse, Domain.ListDomainsForPackage1Error&gt;</code>, with `result.value` of type <code>[EsListDomainsForPackageResponse](src/models/es-list-domains-for-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPackagesForDomain(request: Domain.ListPackagesForDomainRequest, options?: RequestOptions): ApiPromise&lt;ListPackagesForDomainResponse, Domain.ListPackagesForDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all packages associated with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domain.listPackagesForDomain({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListPackagesForDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Domain.ListPackagesForDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domain.listPackagesForDomain({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPackagesForDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain for which you want to list associated packages. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListPackagesForDomain operation returns a nextToken, you can include the returned nextToken in subsequent ListPackagesForDomain operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domain.listPackagesForDomain(request)`

- **OnSuccess**: <code>[ListPackagesForDomainResponse](src/models/list-packages-for-domain-response.ts)</code>
- **OnError**: throws <code>[Domain.ListPackagesForDomainError](src/resources/domain.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domain.listPackagesForDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPackagesForDomainResponse, Domain.ListPackagesForDomainError&gt;</code>, with `result.value` of type <code>[ListPackagesForDomainResponse](src/models/list-packages-for-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPackagesForDomain1(request: Domain.ListPackagesForDomain1Request, options?: RequestOptions): ApiPromise&lt;EsListPackagesForDomainResponse, Domain.ListPackagesForDomain1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all packages associated with the Amazon ES domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domain.listPackagesForDomain1({ domainName: "some example string" });
  // TODO: Handle 'response' of type EsListPackagesForDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Domain.ListPackagesForDomain1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domain
  .listPackagesForDomain1({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListPackagesForDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain for which you want to list associated packages. |
| <code>maxResults?</code> | <code>number</code> | Limits results to a maximum number of packages. |
| <code>nextToken?</code> | <code>string</code> | Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domain.listPackagesForDomain1(request)`

- **OnSuccess**: <code>[EsListPackagesForDomainResponse](src/models/es-list-packages-for-domain-response.ts)</code>
- **OnError**: throws <code>[Domain.ListPackagesForDomain1Error](src/resources/domain.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domain.listPackagesForDomain1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListPackagesForDomainResponse, Domain.ListPackagesForDomain1Error&gt;</code>, with `result.value` of type <code>[EsListPackagesForDomainResponse](src/models/es-list-packages-for-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Es

> Source: [Es](src/resources/es.ts)

<details>
<summary><code>acceptInboundCrossClusterSearchConnection(request: Es.AcceptInboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise&lt;AcceptInboundCrossClusterSearchConnectionResponse, Es.AcceptInboundCrossClusterSearchConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the destination domain owner to accept an inbound cross-cluster search connection request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.acceptInboundCrossClusterSearchConnection({
    crossClusterSearchConnectionId: "some example string",
  });
  // TODO: Handle 'response' of type AcceptInboundCrossClusterSearchConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.AcceptInboundCrossClusterSearchConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .acceptInboundCrossClusterSearchConnection({ crossClusterSearchConnectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptInboundCrossClusterSearchConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crossClusterSearchConnectionId</code> | <code>string</code> | The id of the inbound connection that you want to accept. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.acceptInboundCrossClusterSearchConnection(request)`

- **OnSuccess**: <code>[AcceptInboundCrossClusterSearchConnectionResponse](src/models/accept-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: throws <code>[Es.AcceptInboundCrossClusterSearchConnectionError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.acceptInboundCrossClusterSearchConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptInboundCrossClusterSearchConnectionResponse, Es.AcceptInboundCrossClusterSearchConnectionError&gt;</code>, with `result.value` of type <code>[AcceptInboundCrossClusterSearchConnectionResponse](src/models/accept-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>authorizeVpcEndpointAccess(request: Es.AuthorizeVpcEndpointAccessRequest, options?: RequestOptions): ApiPromise&lt;AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.authorizeVpcEndpointAccess({ domainName: "some example string" });
  // TODO: Handle 'response' of type AuthorizeVpcEndpointAccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.AuthorizeVpcEndpointAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .authorizeVpcEndpointAccess({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorizeVpcEndpointAccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the OpenSearch Service domain to provide access to. |
| <code>body?</code> | <code>[OpensearchDomainAuthorizeVpcEndpointAccess202111Request](src/models/opensearch-domain-authorize-vpc-endpoint-access202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.authorizeVpcEndpointAccess(request)`

- **OnSuccess**: <code>[AuthorizeVpcEndpointAccessResponse](src/models/authorize-vpc-endpoint-access-response.ts)</code>
- **OnError**: throws <code>[Es.AuthorizeVpcEndpointAccessError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.authorizeVpcEndpointAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccessError&gt;</code>, with `result.value` of type <code>[AuthorizeVpcEndpointAccessResponse](src/models/authorize-vpc-endpoint-access-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>authorizeVpcEndpointAccess1(request: Es.AuthorizeVpcEndpointAccess1Request, options?: RequestOptions): ApiPromise&lt;AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccess1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.authorizeVpcEndpointAccess1({ domainName: "some example string" });
  // TODO: Handle 'response' of type AuthorizeVpcEndpointAccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.AuthorizeVpcEndpointAccess1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .authorizeVpcEndpointAccess1({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorizeVpcEndpointAccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the OpenSearch Service domain to provide access to. |
| <code>body?</code> | <code>[EsDomainAuthorizeVpcEndpointAccess201511Request](src/models/es-domain-authorize-vpc-endpoint-access201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.authorizeVpcEndpointAccess1(request)`

- **OnSuccess**: <code>[AuthorizeVpcEndpointAccessResponse](src/models/authorize-vpc-endpoint-access-response.ts)</code>
- **OnError**: throws <code>[Es.AuthorizeVpcEndpointAccess1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.authorizeVpcEndpointAccess1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorizeVpcEndpointAccessResponse, Es.AuthorizeVpcEndpointAccess1Error&gt;</code>, with `result.value` of type <code>[AuthorizeVpcEndpointAccessResponse](src/models/authorize-vpc-endpoint-access-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelElasticsearchServiceSoftwareUpdate(request?: Es.CancelElasticsearchServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise&lt;CancelElasticsearchServiceSoftwareUpdateResponse, Es.CancelElasticsearchServiceSoftwareUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the AutomatedUpdateDate and when the UpdateStatus is in the PENDING_UPDATE state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.cancelElasticsearchServiceSoftwareUpdate();
  // TODO: Handle 'response' of type CancelElasticsearchServiceSoftwareUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.CancelElasticsearchServiceSoftwareUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.cancelElasticsearchServiceSoftwareUpdate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelElasticsearchServiceSoftwareUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsServiceSoftwareUpdateCancel201511Request](src/models/es-service-software-update-cancel201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.cancelElasticsearchServiceSoftwareUpdate(request)`

- **OnSuccess**: <code>[CancelElasticsearchServiceSoftwareUpdateResponse](src/models/cancel-elasticsearch-service-software-update-response.ts)</code>
- **OnError**: throws <code>[Es.CancelElasticsearchServiceSoftwareUpdateError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.cancelElasticsearchServiceSoftwareUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelElasticsearchServiceSoftwareUpdateResponse, Es.CancelElasticsearchServiceSoftwareUpdateError&gt;</code>, with `result.value` of type <code>[CancelElasticsearchServiceSoftwareUpdateResponse](src/models/cancel-elasticsearch-service-software-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createElasticsearchDomain(request?: Es.CreateElasticsearchDomainRequest, options?: RequestOptions): ApiPromise&lt;CreateElasticsearchDomainResponse, Es.CreateElasticsearchDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Elasticsearch domain. For more information, see Creating Elasticsearch Domains in the Amazon Elasticsearch Service Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.createElasticsearchDomain();
  // TODO: Handle 'response' of type CreateElasticsearchDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.CreateElasticsearchDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.createElasticsearchDomain().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateElasticsearchDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsDomain201511Request](src/models/es-domain201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.createElasticsearchDomain(request)`

- **OnSuccess**: <code>[CreateElasticsearchDomainResponse](src/models/create-elasticsearch-domain-response.ts)</code>
- **OnError**: throws <code>[Es.CreateElasticsearchDomainError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.createElasticsearchDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateElasticsearchDomainResponse, Es.CreateElasticsearchDomainError&gt;</code>, with `result.value` of type <code>[CreateElasticsearchDomainResponse](src/models/create-elasticsearch-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createOutboundCrossClusterSearchConnection(request?: Es.CreateOutboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise&lt;CreateOutboundCrossClusterSearchConnectionResponse, Es.CreateOutboundCrossClusterSearchConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cross-cluster search connection from a source domain to a destination domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.createOutboundCrossClusterSearchConnection();
  // TODO: Handle 'response' of type CreateOutboundCrossClusterSearchConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.CreateOutboundCrossClusterSearchConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.createOutboundCrossClusterSearchConnection().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateOutboundCrossClusterSearchConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsCcsOutboundConnection201511Request](src/models/es-ccs-outbound-connection201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.createOutboundCrossClusterSearchConnection(request)`

- **OnSuccess**: <code>[CreateOutboundCrossClusterSearchConnectionResponse](src/models/create-outbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: throws <code>[Es.CreateOutboundCrossClusterSearchConnectionError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.createOutboundCrossClusterSearchConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateOutboundCrossClusterSearchConnectionResponse, Es.CreateOutboundCrossClusterSearchConnectionError&gt;</code>, with `result.value` of type <code>[CreateOutboundCrossClusterSearchConnectionResponse](src/models/create-outbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVpcEndpoint(request?: Es.CreateVpcEndpointRequest, options?: RequestOptions): ApiPromise&lt;CreateVpcEndpointResponse, Es.CreateVpcEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon OpenSearch Service-managed VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.createVpcEndpoint();
  // TODO: Handle 'response' of type CreateVpcEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.CreateVpcEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.createVpcEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateVpcEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsVpcEndpoints201511Request](src/models/es-vpc-endpoints201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.createVpcEndpoint(request)`

- **OnSuccess**: <code>[CreateVpcEndpointResponse](src/models/create-vpc-endpoint-response.ts)</code>
- **OnError**: throws <code>[Es.CreateVpcEndpointError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.createVpcEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateVpcEndpointResponse, Es.CreateVpcEndpointError&gt;</code>, with `result.value` of type <code>[CreateVpcEndpointResponse](src/models/create-vpc-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteElasticsearchDomain(request: Es.DeleteElasticsearchDomainRequest, options?: RequestOptions): ApiPromise&lt;DeleteElasticsearchDomainResponse, Es.DeleteElasticsearchDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.deleteElasticsearchDomain({ domainName: "some example string" });
  // TODO: Handle 'response' of type DeleteElasticsearchDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DeleteElasticsearchDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.deleteElasticsearchDomain({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteElasticsearchDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the Elasticsearch domain that you want to permanently delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.deleteElasticsearchDomain(request)`

- **OnSuccess**: <code>[DeleteElasticsearchDomainResponse](src/models/delete-elasticsearch-domain-response.ts)</code>
- **OnError**: throws <code>[Es.DeleteElasticsearchDomainError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.deleteElasticsearchDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteElasticsearchDomainResponse, Es.DeleteElasticsearchDomainError&gt;</code>, with `result.value` of type <code>[DeleteElasticsearchDomainResponse](src/models/delete-elasticsearch-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteElasticsearchServiceRole(options?: RequestOptions): ApiPromise&lt;string, Es.DeleteElasticsearchServiceRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See Deleting Elasticsearch Service Role in VPC Endpoints for Amazon Elasticsearch Service Domains.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.deleteElasticsearchServiceRole();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Es.DeleteElasticsearchServiceRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.deleteElasticsearchServiceRole().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.deleteElasticsearchServiceRole()`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Es.DeleteElasticsearchServiceRoleError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.deleteElasticsearchServiceRole().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Es.DeleteElasticsearchServiceRoleError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInboundCrossClusterSearchConnection(request: Es.DeleteInboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise&lt;DeleteInboundCrossClusterSearchConnectionResponse, Es.DeleteInboundCrossClusterSearchConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the destination domain owner to delete an existing inbound cross-cluster search connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.deleteInboundCrossClusterSearchConnection({
    crossClusterSearchConnectionId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteInboundCrossClusterSearchConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DeleteInboundCrossClusterSearchConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .deleteInboundCrossClusterSearchConnection({ crossClusterSearchConnectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteInboundCrossClusterSearchConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crossClusterSearchConnectionId</code> | <code>string</code> | The id of the inbound connection that you want to permanently delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.deleteInboundCrossClusterSearchConnection(request)`

- **OnSuccess**: <code>[DeleteInboundCrossClusterSearchConnectionResponse](src/models/delete-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: throws <code>[Es.DeleteInboundCrossClusterSearchConnectionError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.deleteInboundCrossClusterSearchConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteInboundCrossClusterSearchConnectionResponse, Es.DeleteInboundCrossClusterSearchConnectionError&gt;</code>, with `result.value` of type <code>[DeleteInboundCrossClusterSearchConnectionResponse](src/models/delete-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOutboundCrossClusterSearchConnection(request: Es.DeleteOutboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise&lt;DeleteOutboundCrossClusterSearchConnectionResponse, Es.DeleteOutboundCrossClusterSearchConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the source domain owner to delete an existing outbound cross-cluster search connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.deleteOutboundCrossClusterSearchConnection({
    crossClusterSearchConnectionId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteOutboundCrossClusterSearchConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DeleteOutboundCrossClusterSearchConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .deleteOutboundCrossClusterSearchConnection({ crossClusterSearchConnectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteOutboundCrossClusterSearchConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crossClusterSearchConnectionId</code> | <code>string</code> | The id of the outbound connection that you want to permanently delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.deleteOutboundCrossClusterSearchConnection(request)`

- **OnSuccess**: <code>[DeleteOutboundCrossClusterSearchConnectionResponse](src/models/delete-outbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: throws <code>[Es.DeleteOutboundCrossClusterSearchConnectionError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.deleteOutboundCrossClusterSearchConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteOutboundCrossClusterSearchConnectionResponse, Es.DeleteOutboundCrossClusterSearchConnectionError&gt;</code>, with `result.value` of type <code>[DeleteOutboundCrossClusterSearchConnectionResponse](src/models/delete-outbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpcEndpoint(request: Es.DeleteVpcEndpointRequest, options?: RequestOptions): ApiPromise&lt;DeleteVpcEndpointResponse, Es.DeleteVpcEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.deleteVpcEndpoint({ vpcEndpointId: "some example string" });
  // TODO: Handle 'response' of type DeleteVpcEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DeleteVpcEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.deleteVpcEndpoint({ vpcEndpointId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteVpcEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcEndpointId</code> | <code>string</code> | The unique identifier of the endpoint to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.deleteVpcEndpoint(request)`

- **OnSuccess**: <code>[DeleteVpcEndpointResponse](src/models/delete-vpc-endpoint-response.ts)</code>
- **OnError**: throws <code>[Es.DeleteVpcEndpointError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.deleteVpcEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteVpcEndpointResponse, Es.DeleteVpcEndpointError&gt;</code>, with `result.value` of type <code>[DeleteVpcEndpointResponse](src/models/delete-vpc-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainAutoTunes(request: Es.DescribeDomainAutoTunesRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of optimizations that Auto-Tune has made to an Amazon OpenSearch Service domain. For more information, see Auto-Tune for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeDomainAutoTunes({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainAutoTunesResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeDomainAutoTunesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeDomainAutoTunes({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainAutoTunesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | Name of the domain that you want Auto-Tune details about. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial DescribeDomainAutoTunes operation returns a nextToken, you can include the returned nextToken in subsequent DescribeDomainAutoTunes operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeDomainAutoTunes(request)`

- **OnSuccess**: <code>[DescribeDomainAutoTunesResponse](src/models/describe-domain-auto-tunes-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeDomainAutoTunesError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeDomainAutoTunes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunesError&gt;</code>, with `result.value` of type <code>[DescribeDomainAutoTunesResponse](src/models/describe-domain-auto-tunes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainAutoTunes1(request: Es.DescribeDomainAutoTunes1Request, options?: RequestOptions): ApiPromise&lt;EsDescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunes1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeDomainAutoTunes1({ domainName: "some example string" });
  // TODO: Handle 'response' of type EsDescribeDomainAutoTunesResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeDomainAutoTunes1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeDomainAutoTunes1({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsDescribeDomainAutoTunesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | Specifies the domain name for which you want Auto-Tune action details. |
| <code>maxResults?</code> | <code>number</code> | Set this value to limit the number of results returned. If not specified, defaults to 100. |
| <code>nextToken?</code> | <code>string</code> | NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeDomainAutoTunes1(request)`

- **OnSuccess**: <code>[EsDescribeDomainAutoTunesResponse](src/models/es-describe-domain-auto-tunes-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeDomainAutoTunes1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeDomainAutoTunes1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsDescribeDomainAutoTunesResponse, Es.DescribeDomainAutoTunes1Error&gt;</code>, with `result.value` of type <code>[EsDescribeDomainAutoTunesResponse](src/models/es-describe-domain-auto-tunes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainChangeProgress(request: Es.DescribeDomainChangeProgressRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the current blue/green deployment happening on an Amazon OpenSearch Service domain. For more information, see Making configuration changes in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeDomainChangeProgress({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainChangeProgressResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeDomainChangeProgressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .describeDomainChangeProgress({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainChangeProgressResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain to get progress information for. |
| <code>changeid?</code> | <code>string</code> | The specific change ID for which you want to get progress information. If omitted, the request returns information about the most recent configuration change. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeDomainChangeProgress(request)`

- **OnSuccess**: <code>[DescribeDomainChangeProgressResponse](src/models/describe-domain-change-progress-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeDomainChangeProgressError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeDomainChangeProgress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgressError&gt;</code>, with `result.value` of type <code>[DescribeDomainChangeProgressResponse](src/models/describe-domain-change-progress-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainChangeProgress1(request: Es.DescribeDomainChangeProgress1Request, options?: RequestOptions): ApiPromise&lt;DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgress1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeDomainChangeProgress1({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainChangeProgressResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeDomainChangeProgress1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .describeDomainChangeProgress1({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainChangeProgressResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain you want to get the progress information about. |
| <code>changeid?</code> | <code>string</code> | The specific change ID for which you want to get progress information. This is an optional parameter. If omitted, the service returns information about the most recent configuration change. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeDomainChangeProgress1(request)`

- **OnSuccess**: <code>[DescribeDomainChangeProgressResponse](src/models/describe-domain-change-progress-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeDomainChangeProgress1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeDomainChangeProgress1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainChangeProgressResponse, Es.DescribeDomainChangeProgress1Error&gt;</code>, with `result.value` of type <code>[DescribeDomainChangeProgressResponse](src/models/describe-domain-change-progress-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeElasticsearchDomain(request: Es.DescribeElasticsearchDomainRequest, options?: RequestOptions): ApiPromise&lt;DescribeElasticsearchDomainResponse, Es.DescribeElasticsearchDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeElasticsearchDomain({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeElasticsearchDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeElasticsearchDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .describeElasticsearchDomain({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeElasticsearchDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the Elasticsearch domain for which you want information. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeElasticsearchDomain(request)`

- **OnSuccess**: <code>[DescribeElasticsearchDomainResponse](src/models/describe-elasticsearch-domain-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeElasticsearchDomainError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeElasticsearchDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeElasticsearchDomainResponse, Es.DescribeElasticsearchDomainError&gt;</code>, with `result.value` of type <code>[DescribeElasticsearchDomainResponse](src/models/describe-elasticsearch-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeElasticsearchDomainConfig2(request: Es.DescribeElasticsearchDomainConfig2Request, options?: RequestOptions): ApiPromise&lt;DescribeElasticsearchDomainConfigResponse, Es.DescribeElasticsearchDomainConfig2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeElasticsearchDomainConfig2({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeElasticsearchDomainConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeElasticsearchDomainConfig2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .describeElasticsearchDomainConfig2({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeElasticsearchDomainConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The Elasticsearch domain that you want to get information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeElasticsearchDomainConfig2(request)`

- **OnSuccess**: <code>[DescribeElasticsearchDomainConfigResponse](src/models/describe-elasticsearch-domain-config-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeElasticsearchDomainConfig2Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeElasticsearchDomainConfig2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeElasticsearchDomainConfigResponse, Es.DescribeElasticsearchDomainConfig2Error&gt;</code>, with `result.value` of type <code>[DescribeElasticsearchDomainConfigResponse](src/models/describe-elasticsearch-domain-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeElasticsearchDomains(request?: Es.DescribeElasticsearchDomainsRequest, options?: RequestOptions): ApiPromise&lt;DescribeElasticsearchDomainsResponse, Es.DescribeElasticsearchDomainsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeElasticsearchDomains();
  // TODO: Handle 'response' of type DescribeElasticsearchDomainsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeElasticsearchDomainsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeElasticsearchDomains().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeElasticsearchDomainsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsDomainInfo201511Request](src/models/es-domain-info201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeElasticsearchDomains(request)`

- **OnSuccess**: <code>[DescribeElasticsearchDomainsResponse](src/models/describe-elasticsearch-domains-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeElasticsearchDomainsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeElasticsearchDomains(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeElasticsearchDomainsResponse, Es.DescribeElasticsearchDomainsError&gt;</code>, with `result.value` of type <code>[DescribeElasticsearchDomainsResponse](src/models/describe-elasticsearch-domains-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeElasticsearchInstanceTypeLimits(request: Es.DescribeElasticsearchInstanceTypeLimitsRequest, options?: RequestOptions): ApiPromise&lt;DescribeElasticsearchInstanceTypeLimitsResponse, Es.DescribeElasticsearchInstanceTypeLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the DomainName to know what Limits are supported for modifying.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeElasticsearchInstanceTypeLimits({
    instanceType: InstanceTypeDescribeElasticsearchInstanceTypeLimits.M3MediumElasticsearch,
    elasticsearchVersion: "some example string",
  });
  // TODO: Handle 'response' of type DescribeElasticsearchInstanceTypeLimitsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeElasticsearchInstanceTypeLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .describeElasticsearchInstanceTypeLimits({
    instanceType: InstanceTypeDescribeElasticsearchInstanceTypeLimits.M3MediumElasticsearch,
    elasticsearchVersion: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeElasticsearchInstanceTypeLimitsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>instanceType</code> | <code>[InstanceTypeDescribeElasticsearchInstanceTypeLimits](src/models/instance-type-describe-elasticsearch-instance-type-limits.ts)</code> | The instance type for an Elasticsearch cluster for which Elasticsearch Limits are needed. |
| <code>elasticsearchVersion</code> | <code>string</code> | Version of Elasticsearch for which Limits are needed. |
| <code>domainName?</code> | <code>string</code> | DomainName represents the name of the Domain that we are trying to modify. This should be present only if we are querying for Elasticsearch Limits for existing domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeElasticsearchInstanceTypeLimits(request)`

- **OnSuccess**: <code>[DescribeElasticsearchInstanceTypeLimitsResponse](src/models/describe-elasticsearch-instance-type-limits-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeElasticsearchInstanceTypeLimitsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeElasticsearchInstanceTypeLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeElasticsearchInstanceTypeLimitsResponse, Es.DescribeElasticsearchInstanceTypeLimitsError&gt;</code>, with `result.value` of type <code>[DescribeElasticsearchInstanceTypeLimitsResponse](src/models/describe-elasticsearch-instance-type-limits-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInboundCrossClusterSearchConnections(request?: Es.DescribeInboundCrossClusterSearchConnectionsRequest, options?: RequestOptions): ApiPromise&lt;DescribeInboundCrossClusterSearchConnectionsResponse, Es.DescribeInboundCrossClusterSearchConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the inbound cross-cluster search connections for a destination domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeInboundCrossClusterSearchConnections();
  // TODO: Handle 'response' of type DescribeInboundCrossClusterSearchConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeInboundCrossClusterSearchConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeInboundCrossClusterSearchConnections().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInboundCrossClusterSearchConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsCcsInboundConnectionSearch201511Request](src/models/es-ccs-inbound-connection-search201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeInboundCrossClusterSearchConnections(request)`

- **OnSuccess**: <code>[DescribeInboundCrossClusterSearchConnectionsResponse](src/models/describe-inbound-cross-cluster-search-connections-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeInboundCrossClusterSearchConnectionsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeInboundCrossClusterSearchConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInboundCrossClusterSearchConnectionsResponse, Es.DescribeInboundCrossClusterSearchConnectionsError&gt;</code>, with `result.value` of type <code>[DescribeInboundCrossClusterSearchConnectionsResponse](src/models/describe-inbound-cross-cluster-search-connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOutboundCrossClusterSearchConnections(request?: Es.DescribeOutboundCrossClusterSearchConnectionsRequest, options?: RequestOptions): ApiPromise&lt;DescribeOutboundCrossClusterSearchConnectionsResponse, Es.DescribeOutboundCrossClusterSearchConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the outbound cross-cluster search connections for a source domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeOutboundCrossClusterSearchConnections();
  // TODO: Handle 'response' of type DescribeOutboundCrossClusterSearchConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeOutboundCrossClusterSearchConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeOutboundCrossClusterSearchConnections().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOutboundCrossClusterSearchConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsCcsOutboundConnectionSearch201511Request](src/models/es-ccs-outbound-connection-search201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeOutboundCrossClusterSearchConnections(request)`

- **OnSuccess**: <code>[DescribeOutboundCrossClusterSearchConnectionsResponse](src/models/describe-outbound-cross-cluster-search-connections-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeOutboundCrossClusterSearchConnectionsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeOutboundCrossClusterSearchConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOutboundCrossClusterSearchConnectionsResponse, Es.DescribeOutboundCrossClusterSearchConnectionsError&gt;</code>, with `result.value` of type <code>[DescribeOutboundCrossClusterSearchConnectionsResponse](src/models/describe-outbound-cross-cluster-search-connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReservedElasticsearchInstanceOfferings(request?: Es.DescribeReservedElasticsearchInstanceOfferingsRequest, options?: RequestOptions): ApiPromise&lt;DescribeReservedElasticsearchInstanceOfferingsResponse, Es.DescribeReservedElasticsearchInstanceOfferingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists available reserved Elasticsearch instance offerings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeReservedElasticsearchInstanceOfferings();
  // TODO: Handle 'response' of type DescribeReservedElasticsearchInstanceOfferingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeReservedElasticsearchInstanceOfferingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeReservedElasticsearchInstanceOfferings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReservedElasticsearchInstanceOfferingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offeringId?</code> | <code>string</code> | The offering identifier filter value. Use this parameter to show only the available offering that matches the specified reservation identifier. |
| <code>maxResults?</code> | <code>number</code> | Set this value to limit the number of results returned. If not specified, defaults to 100. |
| <code>nextToken?</code> | <code>string</code> | NextToken should be sent in case if earlier API call produced result containing NextToken. It is used for pagination. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeReservedElasticsearchInstanceOfferings(request)`

- **OnSuccess**: <code>[DescribeReservedElasticsearchInstanceOfferingsResponse](src/models/describe-reserved-elasticsearch-instance-offerings-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeReservedElasticsearchInstanceOfferingsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeReservedElasticsearchInstanceOfferings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReservedElasticsearchInstanceOfferingsResponse, Es.DescribeReservedElasticsearchInstanceOfferingsError&gt;</code>, with `result.value` of type <code>[DescribeReservedElasticsearchInstanceOfferingsResponse](src/models/describe-reserved-elasticsearch-instance-offerings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReservedElasticsearchInstances(request?: Es.DescribeReservedElasticsearchInstancesRequest, options?: RequestOptions): ApiPromise&lt;DescribeReservedElasticsearchInstancesResponse, Es.DescribeReservedElasticsearchInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about reserved Elasticsearch instances for this account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeReservedElasticsearchInstances();
  // TODO: Handle 'response' of type DescribeReservedElasticsearchInstancesResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeReservedElasticsearchInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeReservedElasticsearchInstances().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReservedElasticsearchInstancesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reservationId?</code> | <code>string</code> | The reserved instance identifier filter value. Use this parameter to show only the reservation that matches the specified reserved Elasticsearch instance ID. |
| <code>maxResults?</code> | <code>number</code> | Set this value to limit the number of results returned. If not specified, defaults to 100. |
| <code>nextToken?</code> | <code>string</code> | NextToken should be sent in case if earlier API call produced result containing NextToken. It is used for pagination. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeReservedElasticsearchInstances(request)`

- **OnSuccess**: <code>[DescribeReservedElasticsearchInstancesResponse](src/models/describe-reserved-elasticsearch-instances-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeReservedElasticsearchInstancesError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeReservedElasticsearchInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReservedElasticsearchInstancesResponse, Es.DescribeReservedElasticsearchInstancesError&gt;</code>, with `result.value` of type <code>[DescribeReservedElasticsearchInstancesResponse](src/models/describe-reserved-elasticsearch-instances-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeVpcEndpoints(request?: Es.DescribeVpcEndpointsRequest, options?: RequestOptions): ApiPromise&lt;DescribeVpcEndpointsResponse, Es.DescribeVpcEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more Amazon OpenSearch Service-managed VPC endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.describeVpcEndpoints();
  // TODO: Handle 'response' of type DescribeVpcEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.DescribeVpcEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.describeVpcEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeVpcEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsVpcEndpointsDescribe201511Request](src/models/es-vpc-endpoints-describe201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.describeVpcEndpoints(request)`

- **OnSuccess**: <code>[DescribeVpcEndpointsResponse](src/models/describe-vpc-endpoints-response.ts)</code>
- **OnError**: throws <code>[Es.DescribeVpcEndpointsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.describeVpcEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeVpcEndpointsResponse, Es.DescribeVpcEndpointsError&gt;</code>, with `result.value` of type <code>[DescribeVpcEndpointsResponse](src/models/describe-vpc-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCompatibleElasticsearchVersions(request?: Es.GetCompatibleElasticsearchVersionsRequest, options?: RequestOptions): ApiPromise&lt;GetCompatibleElasticsearchVersionsResponse, Es.GetCompatibleElasticsearchVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a DomainName to get all upgrade compatible Elasticsearch versions for that specific domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.getCompatibleElasticsearchVersions();
  // TODO: Handle 'response' of type GetCompatibleElasticsearchVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.GetCompatibleElasticsearchVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.getCompatibleElasticsearchVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCompatibleElasticsearchVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.getCompatibleElasticsearchVersions(request)`

- **OnSuccess**: <code>[GetCompatibleElasticsearchVersionsResponse](src/models/get-compatible-elasticsearch-versions-response.ts)</code>
- **OnError**: throws <code>[Es.GetCompatibleElasticsearchVersionsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.getCompatibleElasticsearchVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCompatibleElasticsearchVersionsResponse, Es.GetCompatibleElasticsearchVersionsError&gt;</code>, with `result.value` of type <code>[GetCompatibleElasticsearchVersionsResponse](src/models/get-compatible-elasticsearch-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUpgradeHistory(request: Es.GetUpgradeHistoryRequest, options?: RequestOptions): ApiPromise&lt;GetUpgradeHistoryResponse, Es.GetUpgradeHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the complete history of the last 10 upgrades performed on an Amazon OpenSearch Service domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.getUpgradeHistory({ domainName: "some example string" });
  // TODO: Handle 'response' of type GetUpgradeHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.GetUpgradeHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.getUpgradeHistory({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUpgradeHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of an existing domain. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial GetUpgradeHistory operation returns a nextToken, you can include the returned nextToken in subsequent GetUpgradeHistory operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.getUpgradeHistory(request)`

- **OnSuccess**: <code>[GetUpgradeHistoryResponse](src/models/get-upgrade-history-response.ts)</code>
- **OnError**: throws <code>[Es.GetUpgradeHistoryError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.getUpgradeHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUpgradeHistoryResponse, Es.GetUpgradeHistoryError&gt;</code>, with `result.value` of type <code>[GetUpgradeHistoryResponse](src/models/get-upgrade-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUpgradeHistory1(request: Es.GetUpgradeHistory1Request, options?: RequestOptions): ApiPromise&lt;EsGetUpgradeHistoryResponse, Es.GetUpgradeHistory1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the complete history of the last 10 upgrades that were performed on the domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.getUpgradeHistory1({ domainName: "some example string" });
  // TODO: Handle 'response' of type EsGetUpgradeHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.GetUpgradeHistory1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.getUpgradeHistory1({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsGetUpgradeHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.getUpgradeHistory1(request)`

- **OnSuccess**: <code>[EsGetUpgradeHistoryResponse](src/models/es-get-upgrade-history-response.ts)</code>
- **OnError**: throws <code>[Es.GetUpgradeHistory1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.getUpgradeHistory1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsGetUpgradeHistoryResponse, Es.GetUpgradeHistory1Error&gt;</code>, with `result.value` of type <code>[EsGetUpgradeHistoryResponse](src/models/es-get-upgrade-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUpgradeStatus(request: Es.GetUpgradeStatusRequest, options?: RequestOptions): ApiPromise&lt;GetUpgradeStatusResponse, Es.GetUpgradeStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the most recent status of the last upgrade or upgrade eligibility check performed on an Amazon OpenSearch Service domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.getUpgradeStatus({ domainName: "some example string" });
  // TODO: Handle 'response' of type GetUpgradeStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.GetUpgradeStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.getUpgradeStatus({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUpgradeStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The domain of the domain to get upgrade status information for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.getUpgradeStatus(request)`

- **OnSuccess**: <code>[GetUpgradeStatusResponse](src/models/get-upgrade-status-response.ts)</code>
- **OnError**: throws <code>[Es.GetUpgradeStatusError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.getUpgradeStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUpgradeStatusResponse, Es.GetUpgradeStatusError&gt;</code>, with `result.value` of type <code>[GetUpgradeStatusResponse](src/models/get-upgrade-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUpgradeStatus1(request: Es.GetUpgradeStatus1Request, options?: RequestOptions): ApiPromise&lt;EsGetUpgradeStatusResponse, Es.GetUpgradeStatus1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.getUpgradeStatus1({ domainName: "some example string" });
  // TODO: Handle 'response' of type EsGetUpgradeStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.GetUpgradeStatus1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.getUpgradeStatus1({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsGetUpgradeStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.getUpgradeStatus1(request)`

- **OnSuccess**: <code>[EsGetUpgradeStatusResponse](src/models/es-get-upgrade-status-response.ts)</code>
- **OnError**: throws <code>[Es.GetUpgradeStatus1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.getUpgradeStatus1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsGetUpgradeStatusResponse, Es.GetUpgradeStatus1Error&gt;</code>, with `result.value` of type <code>[EsGetUpgradeStatusResponse](src/models/es-get-upgrade-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listElasticsearchInstanceTypes(request: Es.ListElasticsearchInstanceTypesRequest, options?: RequestOptions): ApiPromise&lt;ListElasticsearchInstanceTypesResponse, Es.ListElasticsearchInstanceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all Elasticsearch instance types that are supported for given ElasticsearchVersion

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.listElasticsearchInstanceTypes({
    elasticsearchVersion: "some example string",
  });
  // TODO: Handle 'response' of type ListElasticsearchInstanceTypesResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.ListElasticsearchInstanceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .listElasticsearchInstanceTypes({ elasticsearchVersion: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListElasticsearchInstanceTypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>elasticsearchVersion</code> | <code>string</code> | Version of Elasticsearch for which list of supported elasticsearch instance types are needed. |
| <code>domainName?</code> | <code>string</code> | DomainName represents the name of the Domain that we are trying to modify. This should be present only if we are querying for list of available Elasticsearch instance types when modifying existing domain. |
| <code>maxResults?</code> | <code>number</code> | Set this value to limit the number of results returned. Value provided must be greater than 30 else it wont be honored. |
| <code>nextToken?</code> | <code>string</code> | NextToken should be sent in case if earlier API call produced result containing NextToken. It is used for pagination. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.listElasticsearchInstanceTypes(request)`

- **OnSuccess**: <code>[ListElasticsearchInstanceTypesResponse](src/models/list-elasticsearch-instance-types-response.ts)</code>
- **OnError**: throws <code>[Es.ListElasticsearchInstanceTypesError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.listElasticsearchInstanceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListElasticsearchInstanceTypesResponse, Es.ListElasticsearchInstanceTypesError&gt;</code>, with `result.value` of type <code>[ListElasticsearchInstanceTypesResponse](src/models/list-elasticsearch-instance-types-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listElasticsearchVersions(request?: Es.ListElasticsearchVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListElasticsearchVersionsResponse, Es.ListElasticsearchVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all supported Elasticsearch versions

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.listElasticsearchVersions();
  // TODO: Handle 'response' of type ListElasticsearchVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.ListElasticsearchVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.listElasticsearchVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListElasticsearchVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Set this value to limit the number of results returned. Value provided must be greater than 10 else it wont be honored. |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.listElasticsearchVersions(request)`

- **OnSuccess**: <code>[ListElasticsearchVersionsResponse](src/models/list-elasticsearch-versions-response.ts)</code>
- **OnError**: throws <code>[Es.ListElasticsearchVersionsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.listElasticsearchVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListElasticsearchVersionsResponse, Es.ListElasticsearchVersionsError&gt;</code>, with `result.value` of type <code>[ListElasticsearchVersionsResponse](src/models/list-elasticsearch-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpcEndpointAccess(request: Es.ListVpcEndpointAccessRequest, options?: RequestOptions): ApiPromise&lt;ListVpcEndpointAccessResponse, Es.ListVpcEndpointAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about each Amazon Web Services principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.listVpcEndpointAccess({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListVpcEndpointAccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.ListVpcEndpointAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.listVpcEndpointAccess({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVpcEndpointAccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the OpenSearch Service domain to retrieve access information for. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListVpcEndpointAccess operation returns a nextToken, you can include the returned nextToken in subsequent ListVpcEndpointAccess operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.listVpcEndpointAccess(request)`

- **OnSuccess**: <code>[ListVpcEndpointAccessResponse](src/models/list-vpc-endpoint-access-response.ts)</code>
- **OnError**: throws <code>[Es.ListVpcEndpointAccessError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.listVpcEndpointAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVpcEndpointAccessResponse, Es.ListVpcEndpointAccessError&gt;</code>, with `result.value` of type <code>[ListVpcEndpointAccessResponse](src/models/list-vpc-endpoint-access-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpcEndpointAccess1(request: Es.ListVpcEndpointAccess1Request, options?: RequestOptions): ApiPromise&lt;EsListVpcEndpointAccessResponse, Es.ListVpcEndpointAccess1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.listVpcEndpointAccess1({ domainName: "some example string" });
  // TODO: Handle 'response' of type EsListVpcEndpointAccessResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.ListVpcEndpointAccess1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.listVpcEndpointAccess1({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListVpcEndpointAccessResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the OpenSearch Service domain to retrieve access information for. |
| <code>nextToken?</code> | <code>string</code> | Provides an identifier to allow retrieval of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.listVpcEndpointAccess1(request)`

- **OnSuccess**: <code>[EsListVpcEndpointAccessResponse](src/models/es-list-vpc-endpoint-access-response.ts)</code>
- **OnError**: throws <code>[Es.ListVpcEndpointAccess1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.listVpcEndpointAccess1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListVpcEndpointAccessResponse, Es.ListVpcEndpointAccess1Error&gt;</code>, with `result.value` of type <code>[EsListVpcEndpointAccessResponse](src/models/es-list-vpc-endpoint-access-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpcEndpoints(request?: Es.ListVpcEndpointsRequest, options?: RequestOptions): ApiPromise&lt;EsListVpcEndpointsResponse, Es.ListVpcEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.listVpcEndpoints();
  // TODO: Handle 'response' of type EsListVpcEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.ListVpcEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.listVpcEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListVpcEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | Identifier to allow retrieval of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.listVpcEndpoints(request)`

- **OnSuccess**: <code>[EsListVpcEndpointsResponse](src/models/es-list-vpc-endpoints-response.ts)</code>
- **OnError**: throws <code>[Es.ListVpcEndpointsError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.listVpcEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListVpcEndpointsResponse, Es.ListVpcEndpointsError&gt;</code>, with `result.value` of type <code>[EsListVpcEndpointsResponse](src/models/es-list-vpc-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpcEndpointsForDomain(request: Es.ListVpcEndpointsForDomainRequest, options?: RequestOptions): ApiPromise&lt;ListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.listVpcEndpointsForDomain({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListVpcEndpointsForDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.ListVpcEndpointsForDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.listVpcEndpointsForDomain({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVpcEndpointsForDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain to list associated VPC endpoints for. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListEndpointsForDomain operation returns a nextToken, you can include the returned nextToken in subsequent ListEndpointsForDomain operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.listVpcEndpointsForDomain(request)`

- **OnSuccess**: <code>[ListVpcEndpointsForDomainResponse](src/models/list-vpc-endpoints-for-domain-response.ts)</code>
- **OnError**: throws <code>[Es.ListVpcEndpointsForDomainError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.listVpcEndpointsForDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomainError&gt;</code>, with `result.value` of type <code>[ListVpcEndpointsForDomainResponse](src/models/list-vpc-endpoints-for-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpcEndpointsForDomain1(request: Es.ListVpcEndpointsForDomain1Request, options?: RequestOptions): ApiPromise&lt;EsListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomain1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.listVpcEndpointsForDomain1({ domainName: "some example string" });
  // TODO: Handle 'response' of type EsListVpcEndpointsForDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.ListVpcEndpointsForDomain1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .listVpcEndpointsForDomain1({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListVpcEndpointsForDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | Name of the ElasticSearch domain whose VPC endpoints are to be listed. |
| <code>nextToken?</code> | <code>string</code> | Provides an identifier to allow retrieval of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.listVpcEndpointsForDomain1(request)`

- **OnSuccess**: <code>[EsListVpcEndpointsForDomainResponse](src/models/es-list-vpc-endpoints-for-domain-response.ts)</code>
- **OnError**: throws <code>[Es.ListVpcEndpointsForDomain1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.listVpcEndpointsForDomain1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListVpcEndpointsForDomainResponse, Es.ListVpcEndpointsForDomain1Error&gt;</code>, with `result.value` of type <code>[EsListVpcEndpointsForDomainResponse](src/models/es-list-vpc-endpoints-for-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>purchaseReservedElasticsearchInstanceOffering(request?: Es.PurchaseReservedElasticsearchInstanceOfferingRequest, options?: RequestOptions): ApiPromise&lt;PurchaseReservedElasticsearchInstanceOfferingResponse, Es.PurchaseReservedElasticsearchInstanceOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to purchase reserved Elasticsearch instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.purchaseReservedElasticsearchInstanceOffering();
  // TODO: Handle 'response' of type PurchaseReservedElasticsearchInstanceOfferingResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.PurchaseReservedElasticsearchInstanceOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.purchaseReservedElasticsearchInstanceOffering().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PurchaseReservedElasticsearchInstanceOfferingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsPurchaseReservedInstanceOffering201511Request](src/models/es-purchase-reserved-instance-offering201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.purchaseReservedElasticsearchInstanceOffering(request)`

- **OnSuccess**: <code>[PurchaseReservedElasticsearchInstanceOfferingResponse](src/models/purchase-reserved-elasticsearch-instance-offering-response.ts)</code>
- **OnError**: throws <code>[Es.PurchaseReservedElasticsearchInstanceOfferingError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.purchaseReservedElasticsearchInstanceOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PurchaseReservedElasticsearchInstanceOfferingResponse, Es.PurchaseReservedElasticsearchInstanceOfferingError&gt;</code>, with `result.value` of type <code>[PurchaseReservedElasticsearchInstanceOfferingResponse](src/models/purchase-reserved-elasticsearch-instance-offering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectInboundCrossClusterSearchConnection(request: Es.RejectInboundCrossClusterSearchConnectionRequest, options?: RequestOptions): ApiPromise&lt;RejectInboundCrossClusterSearchConnectionResponse, Es.RejectInboundCrossClusterSearchConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the destination domain owner to reject an inbound cross-cluster search connection request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.rejectInboundCrossClusterSearchConnection({
    crossClusterSearchConnectionId: "some example string",
  });
  // TODO: Handle 'response' of type RejectInboundCrossClusterSearchConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.RejectInboundCrossClusterSearchConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .rejectInboundCrossClusterSearchConnection({ crossClusterSearchConnectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RejectInboundCrossClusterSearchConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crossClusterSearchConnectionId</code> | <code>string</code> | The id of the inbound connection that you want to reject. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.rejectInboundCrossClusterSearchConnection(request)`

- **OnSuccess**: <code>[RejectInboundCrossClusterSearchConnectionResponse](src/models/reject-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: throws <code>[Es.RejectInboundCrossClusterSearchConnectionError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.rejectInboundCrossClusterSearchConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RejectInboundCrossClusterSearchConnectionResponse, Es.RejectInboundCrossClusterSearchConnectionError&gt;</code>, with `result.value` of type <code>[RejectInboundCrossClusterSearchConnectionResponse](src/models/reject-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeVpcEndpointAccess(request: Es.RevokeVpcEndpointAccessRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Es.RevokeVpcEndpointAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.revokeVpcEndpointAccess({ domainName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Es.RevokeVpcEndpointAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.revokeVpcEndpointAccess({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the OpenSearch Service domain. |
| <code>body?</code> | <code>[OpensearchDomainRevokeVpcEndpointAccess202111Request](src/models/opensearch-domain-revoke-vpc-endpoint-access202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.revokeVpcEndpointAccess(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Es.RevokeVpcEndpointAccessError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.revokeVpcEndpointAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Es.RevokeVpcEndpointAccessError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeVpcEndpointAccess1(request: Es.RevokeVpcEndpointAccess1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Es.RevokeVpcEndpointAccess1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.revokeVpcEndpointAccess1({ domainName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Es.RevokeVpcEndpointAccess1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.revokeVpcEndpointAccess1({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the OpenSearch Service domain. |
| <code>body?</code> | <code>[EsDomainRevokeVpcEndpointAccess201511Request](src/models/es-domain-revoke-vpc-endpoint-access201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.revokeVpcEndpointAccess1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Es.RevokeVpcEndpointAccess1Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.revokeVpcEndpointAccess1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Es.RevokeVpcEndpointAccess1Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startElasticsearchServiceSoftwareUpdate(request?: Es.StartElasticsearchServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise&lt;StartElasticsearchServiceSoftwareUpdateResponse, Es.StartElasticsearchServiceSoftwareUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Schedules a service software update for an Amazon ES domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.startElasticsearchServiceSoftwareUpdate();
  // TODO: Handle 'response' of type StartElasticsearchServiceSoftwareUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.StartElasticsearchServiceSoftwareUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.startElasticsearchServiceSoftwareUpdate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartElasticsearchServiceSoftwareUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsServiceSoftwareUpdateStart201511Request](src/models/es-service-software-update-start201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.startElasticsearchServiceSoftwareUpdate(request)`

- **OnSuccess**: <code>[StartElasticsearchServiceSoftwareUpdateResponse](src/models/start-elasticsearch-service-software-update-response.ts)</code>
- **OnError**: throws <code>[Es.StartElasticsearchServiceSoftwareUpdateError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.startElasticsearchServiceSoftwareUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartElasticsearchServiceSoftwareUpdateResponse, Es.StartElasticsearchServiceSoftwareUpdateError&gt;</code>, with `result.value` of type <code>[StartElasticsearchServiceSoftwareUpdateResponse](src/models/start-elasticsearch-service-software-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateElasticsearchDomainConfig2(request: Es.UpdateElasticsearchDomainConfig2Request, options?: RequestOptions): ApiPromise&lt;UpdateElasticsearchDomainConfigResponse, Es.UpdateElasticsearchDomainConfig2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.updateElasticsearchDomainConfig2({ domainName: "some example string" });
  // TODO: Handle 'response' of type UpdateElasticsearchDomainConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.UpdateElasticsearchDomainConfig2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es
  .updateElasticsearchDomainConfig2({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateElasticsearchDomainConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the Elasticsearch domain that you are updating. |
| <code>body?</code> | <code>[EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi](src/models/es-domain-config201511-request-amazon-open-search-service-es-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.updateElasticsearchDomainConfig2(request)`

- **OnSuccess**: <code>[UpdateElasticsearchDomainConfigResponse](src/models/update-elasticsearch-domain-config-response.ts)</code>
- **OnError**: throws <code>[Es.UpdateElasticsearchDomainConfig2Error](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.updateElasticsearchDomainConfig2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateElasticsearchDomainConfigResponse, Es.UpdateElasticsearchDomainConfig2Error&gt;</code>, with `result.value` of type <code>[UpdateElasticsearchDomainConfigResponse](src/models/update-elasticsearch-domain-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVpcEndpoint(request?: Es.UpdateVpcEndpointRequest, options?: RequestOptions): ApiPromise&lt;UpdateVpcEndpointResponse, Es.UpdateVpcEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.updateVpcEndpoint();
  // TODO: Handle 'response' of type UpdateVpcEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.UpdateVpcEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.updateVpcEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVpcEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsVpcEndpointsUpdate201511Request](src/models/es-vpc-endpoints-update201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.updateVpcEndpoint(request)`

- **OnSuccess**: <code>[UpdateVpcEndpointResponse](src/models/update-vpc-endpoint-response.ts)</code>
- **OnError**: throws <code>[Es.UpdateVpcEndpointError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.updateVpcEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVpcEndpointResponse, Es.UpdateVpcEndpointError&gt;</code>, with `result.value` of type <code>[UpdateVpcEndpointResponse](src/models/update-vpc-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>upgradeElasticsearchDomain(request?: Es.UpgradeElasticsearchDomainRequest, options?: RequestOptions): ApiPromise&lt;UpgradeElasticsearchDomainResponse, Es.UpgradeElasticsearchDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.es.upgradeElasticsearchDomain();
  // TODO: Handle 'response' of type UpgradeElasticsearchDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Es.UpgradeElasticsearchDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.es.upgradeElasticsearchDomain().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpgradeElasticsearchDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EsUpgradeDomain201511Request](src/models/es-upgrade-domain201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.es.upgradeElasticsearchDomain(request)`

- **OnSuccess**: <code>[UpgradeElasticsearchDomainResponse](src/models/upgrade-elasticsearch-domain-response.ts)</code>
- **OnError**: throws <code>[Es.UpgradeElasticsearchDomainError](src/resources/es.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.es.upgradeElasticsearchDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpgradeElasticsearchDomainResponse, Es.UpgradeElasticsearchDomainError&gt;</code>, with `result.value` of type <code>[UpgradeElasticsearchDomainResponse](src/models/upgrade-elasticsearch-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Index

> Source: [Index](src/resources/index.ts)

<details>
<summary><code>createIndex(request: Index.CreateIndexRequestParams, options?: RequestOptions): ApiPromise&lt;CreateIndexResponse, Index.CreateIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an OpenSearch index with optional automatic semantic enrichment for specified text fields. Automatic semantic enrichment enables semantic search capabilities without requiring machine learning expertise, improving search relevance by up to 20% by understanding search intent and contextual meaning beyond keyword matching. The semantic enrichment process has zero impact on search latency as sparse encodings are stored directly within the index during indexing. For more information, see Automatic semantic enrichment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.index.createIndex({ domainName: "some example string" });
  // TODO: Handle 'response' of type CreateIndexResponse
} catch (err) {
  // TODO: Handle 'err' of type Index.CreateIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index.createIndex({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIndexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>body?</code> | <code>[OpensearchDomainIndex202111Request](src/models/opensearch-domain-index202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.createIndex(request)`

- **OnSuccess**: <code>[CreateIndexResponse](src/models/create-index-response.ts)</code>
- **OnError**: throws <code>[Index.CreateIndexError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.createIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIndexResponse, Index.CreateIndexError&gt;</code>, with `result.value` of type <code>[CreateIndexResponse](src/models/create-index-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createIndexAmazonOpenSearchServiceIndexApi(request: Index.CreateIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Index.CreateIndexAmazonOpenSearchServiceIndexApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an index within an OpenSearch Serverless collection. Unlike other OpenSearch indexes, indexes created by this API are automatically configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment in the OpenSearch User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.index.createIndexAmazonOpenSearchServiceIndexApi({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIndexApi.OpenSearchServerlessCreateIndex,
  });
} catch (err) {
  // TODO: Handle 'err' of type Index.CreateIndexAmazonOpenSearchServiceIndexApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index
  .createIndexAmazonOpenSearchServiceIndexApi({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIndexApi.OpenSearchServerlessCreateIndex,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceIndexApi](src/models/xamz-target-amazon-open-search-service-index-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.createIndexAmazonOpenSearchServiceIndexApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Index.CreateIndexAmazonOpenSearchServiceIndexApiError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.createIndexAmazonOpenSearchServiceIndexApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Index.CreateIndexAmazonOpenSearchServiceIndexApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIndex(request: Index.DeleteIndexRequestParams, options?: RequestOptions): ApiPromise&lt;DeleteIndexResponse, Index.DeleteIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an OpenSearch index. This operation permanently removes the index and cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.index.deleteIndex({
    domainName: "some example string",
    indexName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteIndexResponse
} catch (err) {
  // TODO: Handle 'err' of type Index.DeleteIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index
  .deleteIndex({ domainName: "some example string", indexName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteIndexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>indexName</code> | <code>string</code> | The name of the index to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.deleteIndex(request)`

- **OnSuccess**: <code>[DeleteIndexResponse](src/models/delete-index-response.ts)</code>
- **OnError**: throws <code>[Index.DeleteIndexError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.deleteIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteIndexResponse, Index.DeleteIndexError&gt;</code>, with `result.value` of type <code>[DeleteIndexResponse](src/models/delete-index-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIndexAmazonOpenSearchServiceIndexApi(request: Index.DeleteIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Index.DeleteIndexAmazonOpenSearchServiceIndexApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an index from an OpenSearch Serverless collection. Be aware that the index might be configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.index.deleteIndexAmazonOpenSearchServiceIndexApi({
    xAmzTarget: XAmzTargetDeleteIndex.OpenSearchServerlessDeleteIndex,
  });
} catch (err) {
  // TODO: Handle 'err' of type Index.DeleteIndexAmazonOpenSearchServiceIndexApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index
  .deleteIndexAmazonOpenSearchServiceIndexApi({
    xAmzTarget: XAmzTargetDeleteIndex.OpenSearchServerlessDeleteIndex,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteIndex](src/models/xamz-target-delete-index.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.deleteIndexAmazonOpenSearchServiceIndexApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Index.DeleteIndexAmazonOpenSearchServiceIndexApiError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.deleteIndexAmazonOpenSearchServiceIndexApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Index.DeleteIndexAmazonOpenSearchServiceIndexApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIndex(request: Index.GetIndexRequestParams, options?: RequestOptions): ApiPromise&lt;GetIndexResponse, Index.GetIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an OpenSearch index including its schema and semantic enrichment configuration. Use this operation to view the current index structure and semantic search settings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.index.getIndex({
    domainName: "some example string",
    indexName: "some example string",
  });
  // TODO: Handle 'response' of type GetIndexResponse
} catch (err) {
  // TODO: Handle 'err' of type Index.GetIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index
  .getIndex({ domainName: "some example string", indexName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIndexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>indexName</code> | <code>string</code> | The name of the index to retrieve information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.getIndex(request)`

- **OnSuccess**: <code>[GetIndexResponse](src/models/get-index-response.ts)</code>
- **OnError**: throws <code>[Index.GetIndexError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.getIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIndexResponse, Index.GetIndexError&gt;</code>, with `result.value` of type <code>[GetIndexResponse](src/models/get-index-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIndexAmazonOpenSearchServiceIndexApi(request: Index.GetIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Index.GetIndexAmazonOpenSearchServiceIndexApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an index in an OpenSearch Serverless collection, including its schema definition. The index might be configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.index.getIndexAmazonOpenSearchServiceIndexApi({
    xAmzTarget: XAmzTargetGetIndex.OpenSearchServerlessGetIndex,
  });
} catch (err) {
  // TODO: Handle 'err' of type Index.GetIndexAmazonOpenSearchServiceIndexApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index
  .getIndexAmazonOpenSearchServiceIndexApi({ xAmzTarget: XAmzTargetGetIndex.OpenSearchServerlessGetIndex })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetIndex](src/models/xamz-target-get-index.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.getIndexAmazonOpenSearchServiceIndexApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Index.GetIndexAmazonOpenSearchServiceIndexApiError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.getIndexAmazonOpenSearchServiceIndexApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Index.GetIndexAmazonOpenSearchServiceIndexApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIndex(request: Index.UpdateIndexRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateIndexResponse, Index.UpdateIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing OpenSearch index schema and semantic enrichment configuration. This operation allows modification of field mappings and semantic search settings for text fields. Changes to semantic enrichment configuration will apply to newly ingested documents.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.index.updateIndex({
    domainName: "some example string",
    indexName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateIndexResponse
} catch (err) {
  // TODO: Handle 'err' of type Index.UpdateIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index
  .updateIndex({ domainName: "some example string", indexName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIndexResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>indexName</code> | <code>string</code> | The name of the index to update. |
| <code>body?</code> | <code>[OpensearchDomainIndex202111RequestUpdateIndex](src/models/opensearch-domain-index202111-request-update-index.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.updateIndex(request)`

- **OnSuccess**: <code>[UpdateIndexResponse](src/models/update-index-response.ts)</code>
- **OnError**: throws <code>[Index.UpdateIndexError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.updateIndex(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIndexResponse, Index.UpdateIndexError&gt;</code>, with `result.value` of type <code>[UpdateIndexResponse](src/models/update-index-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIndexAmazonOpenSearchServiceIndexApi(request: Index.UpdateIndexAmazonOpenSearchServiceIndexApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Index.UpdateIndexAmazonOpenSearchServiceIndexApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing index in an OpenSearch Serverless collection. This operation allows you to modify the index schema, including adding new fields or changing field mappings. You can also enable automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.index.updateIndexAmazonOpenSearchServiceIndexApi({
    xAmzTarget: XAmzTargetUpdateIndex.OpenSearchServerlessUpdateIndex,
  });
} catch (err) {
  // TODO: Handle 'err' of type Index.UpdateIndexAmazonOpenSearchServiceIndexApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.index
  .updateIndexAmazonOpenSearchServiceIndexApi({
    xAmzTarget: XAmzTargetUpdateIndex.OpenSearchServerlessUpdateIndex,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateIndex](src/models/xamz-target-update-index.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.index.updateIndexAmazonOpenSearchServiceIndexApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Index.UpdateIndexAmazonOpenSearchServiceIndexApiError](src/resources/index.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.index.updateIndexAmazonOpenSearchServiceIndexApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Index.UpdateIndexAmazonOpenSearchServiceIndexApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## IngestionJob

> Source: [IngestionJob](src/resources/ingestion-job.ts)

<details>
<summary><code>cancelIngestionJob(request: IngestionJob.CancelIngestionJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionJob.CancelIngestionJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an in-progress ingestion job. Documents that were already indexed before the cancellation remain in the index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionJob.cancelIngestionJob({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIngestionJobApi.OpenSearchServerlessCancelIngestionJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionJob.CancelIngestionJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionJob
  .cancelIngestionJob({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIngestionJobApi.OpenSearchServerlessCancelIngestionJob,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceIngestionJobApi](src/models/xamz-target-amazon-open-search-service-ingestion-job-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionJob.cancelIngestionJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionJob.CancelIngestionJobError](src/resources/ingestion-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionJob.cancelIngestionJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionJob.CancelIngestionJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createIngestionJob(request: IngestionJob.CreateIngestionJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionJob.CreateIngestionJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an ingestion job that performs a one-time bulk ingestion of data from an Amazon S3 bucket into an index in an OpenSearch Serverless collection. An ingestion job scans the source bucket, indexes the documents it finds, and then completes. To continuously ingest new data as it arrives, use CreateIngestionStream instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionJob.createIngestionJob({
    xAmzTarget: XAmzTargetCreateIngestionJob.OpenSearchServerlessCreateIngestionJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionJob.CreateIngestionJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionJob
  .createIngestionJob({ xAmzTarget: XAmzTargetCreateIngestionJob.OpenSearchServerlessCreateIngestionJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateIngestionJob](src/models/xamz-target-create-ingestion-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionJob.createIngestionJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionJob.CreateIngestionJobError](src/resources/ingestion-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionJob.createIngestionJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionJob.CreateIngestionJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIngestionJob(request: IngestionJob.GetIngestionJobRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionJob.GetIngestionJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an ingestion job, including its configuration, status, and processing state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionJob.getIngestionJob({
    xAmzTarget: XAmzTargetGetIngestionJob.OpenSearchServerlessGetIngestionJob,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionJob.GetIngestionJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionJob
  .getIngestionJob({ xAmzTarget: XAmzTargetGetIngestionJob.OpenSearchServerlessGetIngestionJob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetIngestionJob](src/models/xamz-target-get-ingestion-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionJob.getIngestionJob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionJob.GetIngestionJobError](src/resources/ingestion-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionJob.getIngestionJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionJob.GetIngestionJobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIngestionJobs(request: IngestionJob.ListIngestionJobsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionJob.ListIngestionJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of ingestion jobs in a collection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionJob.listIngestionJobs({
    xAmzTarget: XAmzTargetListIngestionJobs.OpenSearchServerlessListIngestionJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionJob.ListIngestionJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionJob
  .listIngestionJobs({ xAmzTarget: XAmzTargetListIngestionJobs.OpenSearchServerlessListIngestionJobs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIngestionJobs](src/models/xamz-target-list-ingestion-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionJob.listIngestionJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionJob.ListIngestionJobsError](src/resources/ingestion-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionJob.listIngestionJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionJob.ListIngestionJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## IngestionStream

> Source: [IngestionStream](src/resources/ingestion-stream.ts)

<details>
<summary><code>createIngestionStream(request: IngestionStream.CreateIngestionStreamRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionStream.CreateIngestionStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an ingestion stream that continuously ingests data from an Amazon S3 bucket into an index in an OpenSearch Serverless collection. An ingestion stream processes Amazon S3 event notifications delivered to an Amazon SQS queue and ingests new objects as they arrive. The stream continues to ingest data until you delete it. To perform a one-time bulk ingestion instead, use CreateIngestionJob.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionStream.createIngestionStream({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIngestionStreamApi.OpenSearchServerlessCreateIngestionStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionStream.CreateIngestionStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionStream
  .createIngestionStream({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceIngestionStreamApi.OpenSearchServerlessCreateIngestionStream,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceIngestionStreamApi](src/models/xamz-target-amazon-open-search-service-ingestion-stream-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionStream.createIngestionStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionStream.CreateIngestionStreamError](src/resources/ingestion-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionStream.createIngestionStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionStream.CreateIngestionStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIngestionStream(request: IngestionStream.DeleteIngestionStreamRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionStream.DeleteIngestionStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an ingestion stream. Documents that were already indexed by the stream remain in the index.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionStream.deleteIngestionStream({
    xAmzTarget: XAmzTargetDeleteIngestionStream.OpenSearchServerlessDeleteIngestionStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionStream.DeleteIngestionStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionStream
  .deleteIngestionStream({
    xAmzTarget: XAmzTargetDeleteIngestionStream.OpenSearchServerlessDeleteIngestionStream,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteIngestionStream](src/models/xamz-target-delete-ingestion-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionStream.deleteIngestionStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionStream.DeleteIngestionStreamError](src/resources/ingestion-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionStream.deleteIngestionStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionStream.DeleteIngestionStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIngestionStream(request: IngestionStream.GetIngestionStreamRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionStream.GetIngestionStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an ingestion stream, including its configuration, status, and processing state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionStream.getIngestionStream({
    xAmzTarget: XAmzTargetGetIngestionStream.OpenSearchServerlessGetIngestionStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionStream.GetIngestionStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionStream
  .getIngestionStream({ xAmzTarget: XAmzTargetGetIngestionStream.OpenSearchServerlessGetIngestionStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetIngestionStream](src/models/xamz-target-get-ingestion-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionStream.getIngestionStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionStream.GetIngestionStreamError](src/resources/ingestion-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionStream.getIngestionStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionStream.GetIngestionStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIngestionStreams(request: IngestionStream.ListIngestionStreamsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, IngestionStream.ListIngestionStreamsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of ingestion streams in a collection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.ingestionStream.listIngestionStreams({
    xAmzTarget: XAmzTargetListIngestionStreams.OpenSearchServerlessListIngestionStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type IngestionStream.ListIngestionStreamsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ingestionStream
  .listIngestionStreams({
    xAmzTarget: XAmzTargetListIngestionStreams.OpenSearchServerlessListIngestionStreams,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIngestionStreams](src/models/xamz-target-list-ingestion-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ingestionStream.listIngestionStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[IngestionStream.ListIngestionStreamsError](src/resources/ingestion-stream.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ingestionStream.listIngestionStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, IngestionStream.ListIngestionStreamsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LifecyclePolicy

> Source: [LifecyclePolicy](src/resources/lifecycle-policy.ts)

<details>
<summary><code>batchGetLifecyclePolicy(request: LifecyclePolicy.BatchGetLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.BatchGetLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one or more configured OpenSearch Serverless lifecycle policies. For more information, see Viewing data lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.batchGetLifecyclePolicy({
    xAmzTarget:
      XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi.OpenSearchServerlessBatchGetLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.BatchGetLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .batchGetLifecyclePolicy({
    xAmzTarget:
      XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi.OpenSearchServerlessBatchGetLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi](src/models/xamz-target-amazon-open-search-service-lifecycle-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.batchGetLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.BatchGetLifecyclePolicyError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.batchGetLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.BatchGetLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLifecyclePolicy(request: LifecyclePolicy.CreateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.CreateLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a lifecyle policy to be applied to OpenSearch Serverless indexes. Lifecycle policies define the number of days or hours to retain the data on an OpenSearch Serverless index. For more information, see Creating data lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.createLifecyclePolicy({
    xAmzTarget: XAmzTargetCreateLifecyclePolicy.OpenSearchServerlessCreateLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.CreateLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .createLifecyclePolicy({
    xAmzTarget: XAmzTargetCreateLifecyclePolicy.OpenSearchServerlessCreateLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateLifecyclePolicy](src/models/xamz-target-create-lifecycle-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.createLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.CreateLifecyclePolicyError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.createLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.CreateLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLifecyclePolicy(request: LifecyclePolicy.DeleteLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.DeleteLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an OpenSearch Serverless lifecycle policy. For more information, see Deleting data lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.deleteLifecyclePolicy({
    xAmzTarget: XAmzTargetDeleteLifecyclePolicy.OpenSearchServerlessDeleteLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.DeleteLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .deleteLifecyclePolicy({
    xAmzTarget: XAmzTargetDeleteLifecyclePolicy.OpenSearchServerlessDeleteLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLifecyclePolicy](src/models/xamz-target-delete-lifecycle-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.deleteLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.DeleteLifecyclePolicyError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.deleteLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.DeleteLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLifecyclePolicies(request: LifecyclePolicy.ListLifecyclePoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.ListLifecyclePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of OpenSearch Serverless lifecycle policies. For more information, see Viewing data lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.listLifecyclePolicies({
    xAmzTarget: XAmzTargetListLifecyclePolicies.OpenSearchServerlessListLifecyclePolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.ListLifecyclePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .listLifecyclePolicies({
    xAmzTarget: XAmzTargetListLifecyclePolicies.OpenSearchServerlessListLifecyclePolicies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLifecyclePolicies](src/models/xamz-target-list-lifecycle-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.listLifecyclePolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.ListLifecyclePoliciesError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.listLifecyclePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.ListLifecyclePoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLifecyclePolicy(request: LifecyclePolicy.UpdateLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LifecyclePolicy.UpdateLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an OpenSearch Serverless access policy. For more information, see Updating data lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecyclePolicy.updateLifecyclePolicy({
    xAmzTarget: XAmzTargetUpdateLifecyclePolicy.OpenSearchServerlessUpdateLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecyclePolicy.UpdateLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecyclePolicy
  .updateLifecyclePolicy({
    xAmzTarget: XAmzTargetUpdateLifecyclePolicy.OpenSearchServerlessUpdateLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLifecyclePolicy](src/models/xamz-target-update-lifecycle-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecyclePolicy.updateLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecyclePolicy.UpdateLifecyclePolicyError](src/resources/lifecycle-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecyclePolicy.updateLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecyclePolicy.UpdateLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OpenSearch

> Source: [OpenSearch](src/resources/open-search.ts)

<details>
<summary><code>addDirectQueryDataSource(request?: OpenSearch.AddDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise&lt;AddDirectQueryDataSourceResponse, OpenSearch.AddDirectQueryDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a new data source in Amazon OpenSearch Service so that you can perform direct queries on external data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.addDirectQueryDataSource();
  // TODO: Handle 'response' of type AddDirectQueryDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.AddDirectQueryDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.addDirectQueryDataSource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddDirectQueryDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchDirectQueryDataSource202111Request](src/models/opensearch-direct-query-data-source202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.addDirectQueryDataSource(request)`

- **OnSuccess**: <code>[AddDirectQueryDataSourceResponse](src/models/add-direct-query-data-source-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.AddDirectQueryDataSourceError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.addDirectQueryDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddDirectQueryDataSourceResponse, OpenSearch.AddDirectQueryDataSourceError&gt;</code>, with `result.value` of type <code>[AddDirectQueryDataSourceResponse](src/models/add-direct-query-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelServiceSoftwareUpdate(request?: OpenSearch.CancelServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise&lt;CancelServiceSoftwareUpdateResponse, OpenSearch.CancelServiceSoftwareUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a scheduled service software update for an Amazon OpenSearch Service domain. You can only perform this operation before the AutomatedUpdateDate and when the domain's UpdateStatus is PENDING_UPDATE. For more information, see Service software updates in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.cancelServiceSoftwareUpdate();
  // TODO: Handle 'response' of type CancelServiceSoftwareUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.CancelServiceSoftwareUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.cancelServiceSoftwareUpdate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelServiceSoftwareUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchServiceSoftwareUpdateCancel202111Request](src/models/opensearch-service-software-update-cancel202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.cancelServiceSoftwareUpdate(request)`

- **OnSuccess**: <code>[CancelServiceSoftwareUpdateResponse](src/models/cancel-service-software-update-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.CancelServiceSoftwareUpdateError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.cancelServiceSoftwareUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelServiceSoftwareUpdateResponse, OpenSearch.CancelServiceSoftwareUpdateError&gt;</code>, with `result.value` of type <code>[CancelServiceSoftwareUpdateResponse](src/models/cancel-service-software-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>compareDomainConfiguration(request?: OpenSearch.CompareDomainConfigurationRequest, options?: RequestOptions): ApiPromise&lt;CompareDomainConfigurationResponse, OpenSearch.CompareDomainConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compares the metadata of two domains and reports where they differ. Use this operation to check that a secondary domain is configured consistently with its primary before you rely on it, because replication copies index data but does not copy domain metadata such as index templates, ingest pipelines, or security roles. You choose which categories to compare. The response reports, for each category, how many items match, how many exist on only one domain, and which fields diverge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.compareDomainConfiguration();
  // TODO: Handle 'response' of type CompareDomainConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.CompareDomainConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.compareDomainConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CompareDomainConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchCompareDomainConfiguration202111Request](src/models/opensearch-compare-domain-configuration202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.compareDomainConfiguration(request)`

- **OnSuccess**: <code>[CompareDomainConfigurationResponse](src/models/compare-domain-configuration-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.CompareDomainConfigurationError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.compareDomainConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CompareDomainConfigurationResponse, OpenSearch.CompareDomainConfigurationError&gt;</code>, with `result.value` of type <code>[CompareDomainConfigurationResponse](src/models/compare-domain-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createApplication(request?: OpenSearch.CreateApplicationRequest, options?: RequestOptions): ApiPromise&lt;CreateApplicationResponse, OpenSearch.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an OpenSearch UI application. For more information, see Using the OpenSearch user interface in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.createApplication();
  // TODO: Handle 'response' of type CreateApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.createApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchApplication202111Request](src/models/opensearch-application202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.createApplication(request)`

- **OnSuccess**: <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.CreateApplicationError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateApplicationResponse, OpenSearch.CreateApplicationError&gt;</code>, with `result.value` of type <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDomain(request?: OpenSearch.CreateDomainRequest, options?: RequestOptions): ApiPromise&lt;CreateDomainResponse, OpenSearch.CreateDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon OpenSearch Service domain. For more information, see Creating and managing Amazon OpenSearch Service domains.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.createDomain();
  // TODO: Handle 'response' of type CreateDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.CreateDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.createDomain().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchDomain202111Request](src/models/opensearch-domain202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.createDomain(request)`

- **OnSuccess**: <code>[CreateDomainResponse](src/models/create-domain-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.CreateDomainError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.createDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDomainResponse, OpenSearch.CreateDomainError&gt;</code>, with `result.value` of type <code>[CreateDomainResponse](src/models/create-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createOutboundConnection(request?: OpenSearch.CreateOutboundConnectionRequest, options?: RequestOptions): ApiPromise&lt;CreateOutboundConnectionResponse, OpenSearch.CreateOutboundConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cross-cluster search connection from a source Amazon OpenSearch Service domain to a destination domain. For more information, see Cross-cluster search for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.createOutboundConnection();
  // TODO: Handle 'response' of type CreateOutboundConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.CreateOutboundConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.createOutboundConnection().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateOutboundConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchCcOutboundConnection202111Request](src/models/opensearch-cc-outbound-connection202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.createOutboundConnection(request)`

- **OnSuccess**: <code>[CreateOutboundConnectionResponse](src/models/create-outbound-connection-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.CreateOutboundConnectionError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.createOutboundConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateOutboundConnectionResponse, OpenSearch.CreateOutboundConnectionError&gt;</code>, with `result.value` of type <code>[CreateOutboundConnectionResponse](src/models/create-outbound-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createVpcEndpoint2(request?: OpenSearch.CreateVpcEndpoint2Request, options?: RequestOptions): ApiPromise&lt;CreateVpcEndpointResponse, OpenSearch.CreateVpcEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon OpenSearch Service-managed VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.createVpcEndpoint2();
  // TODO: Handle 'response' of type CreateVpcEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.CreateVpcEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.createVpcEndpoint2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateVpcEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchVpcEndpoints202111Request](src/models/opensearch-vpc-endpoints202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.createVpcEndpoint2(request)`

- **OnSuccess**: <code>[CreateVpcEndpointResponse](src/models/create-vpc-endpoint-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.CreateVpcEndpoint2Error](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.createVpcEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateVpcEndpointResponse, OpenSearch.CreateVpcEndpoint2Error&gt;</code>, with `result.value` of type <code>[CreateVpcEndpointResponse](src/models/create-vpc-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request: OpenSearch.DeleteApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, OpenSearch.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified OpenSearch application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.deleteApplication({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.deleteApplication({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier of the OpenSearch application to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.deleteApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[OpenSearch.DeleteApplicationError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, OpenSearch.DeleteApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDirectQueryDataSource(request: OpenSearch.DeleteDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise&lt;string, OpenSearch.DeleteDirectQueryDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously configured direct query data source from Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.deleteDirectQueryDataSource({
    dataSourceName: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DeleteDirectQueryDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .deleteDirectQueryDataSource({ dataSourceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSourceName</code> | <code>string</code> | A unique, user-defined label to identify the data source within your OpenSearch Service environment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.deleteDirectQueryDataSource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[OpenSearch.DeleteDirectQueryDataSourceError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.deleteDirectQueryDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, OpenSearch.DeleteDirectQueryDataSourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomain(request: OpenSearch.DeleteDomainRequest, options?: RequestOptions): ApiPromise&lt;DeleteDomainResponse, OpenSearch.DeleteDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon OpenSearch Service domain and all of its data. You can't recover a domain after you delete it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.deleteDomain({ domainName: "some example string" });
  // TODO: Handle 'response' of type DeleteDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DeleteDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.deleteDomain({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain you want to permanently delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.deleteDomain(request)`

- **OnSuccess**: <code>[DeleteDomainResponse](src/models/delete-domain-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DeleteDomainError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.deleteDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDomainResponse, OpenSearch.DeleteDomainError&gt;</code>, with `result.value` of type <code>[DeleteDomainResponse](src/models/delete-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInboundConnection(request: OpenSearch.DeleteInboundConnectionRequest, options?: RequestOptions): ApiPromise&lt;DeleteInboundConnectionResponse, OpenSearch.DeleteInboundConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the destination Amazon OpenSearch Service domain owner to delete an existing inbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.deleteInboundConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type DeleteInboundConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DeleteInboundConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .deleteInboundConnection({ connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteInboundConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | The ID of the inbound connection to permanently delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.deleteInboundConnection(request)`

- **OnSuccess**: <code>[DeleteInboundConnectionResponse](src/models/delete-inbound-connection-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DeleteInboundConnectionError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.deleteInboundConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteInboundConnectionResponse, OpenSearch.DeleteInboundConnectionError&gt;</code>, with `result.value` of type <code>[DeleteInboundConnectionResponse](src/models/delete-inbound-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOutboundConnection(request: OpenSearch.DeleteOutboundConnectionRequest, options?: RequestOptions): ApiPromise&lt;DeleteOutboundConnectionResponse, OpenSearch.DeleteOutboundConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the source Amazon OpenSearch Service domain owner to delete an existing outbound cross-cluster search connection. For more information, see Cross-cluster search for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.deleteOutboundConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type DeleteOutboundConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DeleteOutboundConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .deleteOutboundConnection({ connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteOutboundConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | The ID of the outbound connection you want to permanently delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.deleteOutboundConnection(request)`

- **OnSuccess**: <code>[DeleteOutboundConnectionResponse](src/models/delete-outbound-connection-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DeleteOutboundConnectionError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.deleteOutboundConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteOutboundConnectionResponse, OpenSearch.DeleteOutboundConnectionError&gt;</code>, with `result.value` of type <code>[DeleteOutboundConnectionResponse](src/models/delete-outbound-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpcEndpoint2(request: OpenSearch.DeleteVpcEndpoint2Request, options?: RequestOptions): ApiPromise&lt;DeleteVpcEndpointResponse, OpenSearch.DeleteVpcEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.deleteVpcEndpoint2({ vpcEndpointId: "some example string" });
  // TODO: Handle 'response' of type DeleteVpcEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DeleteVpcEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .deleteVpcEndpoint2({ vpcEndpointId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteVpcEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>vpcEndpointId</code> | <code>string</code> | The unique identifier of the endpoint. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.deleteVpcEndpoint2(request)`

- **OnSuccess**: <code>[DeleteVpcEndpointResponse](src/models/delete-vpc-endpoint-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DeleteVpcEndpoint2Error](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.deleteVpcEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteVpcEndpointResponse, OpenSearch.DeleteVpcEndpoint2Error&gt;</code>, with `result.value` of type <code>[DeleteVpcEndpointResponse](src/models/delete-vpc-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomain(request: OpenSearch.DescribeDomainRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainResponse, OpenSearch.DescribeDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the domain configuration for the specified Amazon OpenSearch Service domain, including the domain ID, domain service endpoint, and domain ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeDomain({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeDomain({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain that you want information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeDomain(request)`

- **OnSuccess**: <code>[DescribeDomainResponse](src/models/describe-domain-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeDomainError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainResponse, OpenSearch.DescribeDomainError&gt;</code>, with `result.value` of type <code>[DescribeDomainResponse](src/models/describe-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomains(request?: OpenSearch.DescribeDomainsRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainsResponse, OpenSearch.DescribeDomainsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns domain configuration information about the specified Amazon OpenSearch Service domains.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeDomains();
  // TODO: Handle 'response' of type DescribeDomainsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeDomainsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeDomains().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchDomainInfo202111Request](src/models/opensearch-domain-info202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeDomains(request)`

- **OnSuccess**: <code>[DescribeDomainsResponse](src/models/describe-domains-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeDomainsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeDomains(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainsResponse, OpenSearch.DescribeDomainsError&gt;</code>, with `result.value` of type <code>[DescribeDomainsResponse](src/models/describe-domains-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInboundConnections(request?: OpenSearch.DescribeInboundConnectionsRequest, options?: RequestOptions): ApiPromise&lt;DescribeInboundConnectionsResponse, OpenSearch.DescribeInboundConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the inbound cross-cluster search connections for a destination (remote) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeInboundConnections();
  // TODO: Handle 'response' of type DescribeInboundConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeInboundConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeInboundConnections().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInboundConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchCcInboundConnectionSearch202111Request](src/models/opensearch-cc-inbound-connection-search202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeInboundConnections(request)`

- **OnSuccess**: <code>[DescribeInboundConnectionsResponse](src/models/describe-inbound-connections-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeInboundConnectionsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeInboundConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInboundConnectionsResponse, OpenSearch.DescribeInboundConnectionsError&gt;</code>, with `result.value` of type <code>[DescribeInboundConnectionsResponse](src/models/describe-inbound-connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInsightDetails(request?: OpenSearch.DescribeInsightDetailsRequest, options?: RequestOptions): ApiPromise&lt;DescribeInsightDetailsResponse, OpenSearch.DescribeInsightDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the details of an existing insight for an Amazon OpenSearch Service domain. Returns detailed fields associated with the specified insight, such as text descriptions and metric data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeInsightDetails();
  // TODO: Handle 'response' of type DescribeInsightDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeInsightDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeInsightDetails().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInsightDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchInsightDetails202111Request](src/models/opensearch-insight-details202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeInsightDetails(request)`

- **OnSuccess**: <code>[DescribeInsightDetailsResponse](src/models/describe-insight-details-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeInsightDetailsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeInsightDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInsightDetailsResponse, OpenSearch.DescribeInsightDetailsError&gt;</code>, with `result.value` of type <code>[DescribeInsightDetailsResponse](src/models/describe-insight-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInstanceTypeLimits(request: OpenSearch.DescribeInstanceTypeLimitsRequest, options?: RequestOptions): ApiPromise&lt;DescribeInstanceTypeLimitsResponse, OpenSearch.DescribeInstanceTypeLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the instance count, storage, and master node limits for a given OpenSearch or Elasticsearch version and instance type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeInstanceTypeLimits({
    instanceType: InstanceTypeDescribeInstanceTypeLimits.M3MediumSearch,
    engineVersion: "some example string",
  });
  // TODO: Handle 'response' of type DescribeInstanceTypeLimitsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeInstanceTypeLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .describeInstanceTypeLimits({
    instanceType: InstanceTypeDescribeInstanceTypeLimits.M3MediumSearch,
    engineVersion: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeInstanceTypeLimitsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>instanceType</code> | <code>[InstanceTypeDescribeInstanceTypeLimits](src/models/instance-type-describe-instance-type-limits.ts)</code> | The OpenSearch Service instance type for which you need limit information. |
| <code>engineVersion</code> | <code>string</code> | Version of OpenSearch or Elasticsearch, in the format Elasticsearch_X.Y or OpenSearch_X.Y. Defaults to the latest version of OpenSearch. |
| <code>domainName?</code> | <code>string</code> | The name of the domain. Only specify if you need the limits for an existing domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeInstanceTypeLimits(request)`

- **OnSuccess**: <code>[DescribeInstanceTypeLimitsResponse](src/models/describe-instance-type-limits-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeInstanceTypeLimitsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeInstanceTypeLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeInstanceTypeLimitsResponse, OpenSearch.DescribeInstanceTypeLimitsError&gt;</code>, with `result.value` of type <code>[DescribeInstanceTypeLimitsResponse](src/models/describe-instance-type-limits-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOutboundConnections(request?: OpenSearch.DescribeOutboundConnectionsRequest, options?: RequestOptions): ApiPromise&lt;DescribeOutboundConnectionsResponse, OpenSearch.DescribeOutboundConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the outbound cross-cluster connections for a local (source) Amazon OpenSearch Service domain. For more information, see Cross-cluster search for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeOutboundConnections();
  // TODO: Handle 'response' of type DescribeOutboundConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeOutboundConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeOutboundConnections().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOutboundConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchCcOutboundConnectionSearch202111Request](src/models/opensearch-cc-outbound-connection-search202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeOutboundConnections(request)`

- **OnSuccess**: <code>[DescribeOutboundConnectionsResponse](src/models/describe-outbound-connections-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeOutboundConnectionsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeOutboundConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOutboundConnectionsResponse, OpenSearch.DescribeOutboundConnectionsError&gt;</code>, with `result.value` of type <code>[DescribeOutboundConnectionsResponse](src/models/describe-outbound-connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReservedInstanceOfferings(request?: OpenSearch.DescribeReservedInstanceOfferingsRequest, options?: RequestOptions): ApiPromise&lt;DescribeReservedInstanceOfferingsResponse, OpenSearch.DescribeReservedInstanceOfferingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the available Amazon OpenSearch Service Reserved Instance offerings for a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeReservedInstanceOfferings();
  // TODO: Handle 'response' of type DescribeReservedInstanceOfferingsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeReservedInstanceOfferingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeReservedInstanceOfferings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReservedInstanceOfferingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>offeringId?</code> | <code>string</code> | The Reserved Instance identifier filter value. Use this parameter to show only the available instance types that match the specified reservation identifier. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial DescribeReservedInstanceOfferings operation returns a nextToken, you can include the returned nextToken in subsequent DescribeReservedInstanceOfferings operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeReservedInstanceOfferings(request)`

- **OnSuccess**: <code>[DescribeReservedInstanceOfferingsResponse](src/models/describe-reserved-instance-offerings-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeReservedInstanceOfferingsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeReservedInstanceOfferings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReservedInstanceOfferingsResponse, OpenSearch.DescribeReservedInstanceOfferingsError&gt;</code>, with `result.value` of type <code>[DescribeReservedInstanceOfferingsResponse](src/models/describe-reserved-instance-offerings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReservedInstances(request?: OpenSearch.DescribeReservedInstancesRequest, options?: RequestOptions): ApiPromise&lt;DescribeReservedInstancesResponse, OpenSearch.DescribeReservedInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the Amazon OpenSearch Service instances that you have reserved in a given Region. For more information, see Reserved Instances in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeReservedInstances();
  // TODO: Handle 'response' of type DescribeReservedInstancesResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeReservedInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeReservedInstances().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReservedInstancesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reservationId?</code> | <code>string</code> | The reserved instance identifier filter value. Use this parameter to show only the reservation that matches the specified reserved OpenSearch instance ID. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial DescribeReservedInstances operation returns a nextToken, you can include the returned nextToken in subsequent DescribeReservedInstances operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeReservedInstances(request)`

- **OnSuccess**: <code>[DescribeReservedInstancesResponse](src/models/describe-reserved-instances-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeReservedInstancesError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeReservedInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReservedInstancesResponse, OpenSearch.DescribeReservedInstancesError&gt;</code>, with `result.value` of type <code>[DescribeReservedInstancesResponse](src/models/describe-reserved-instances-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeVpcEndpoints2(request?: OpenSearch.DescribeVpcEndpoints2Request, options?: RequestOptions): ApiPromise&lt;DescribeVpcEndpointsResponse, OpenSearch.DescribeVpcEndpoints2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more Amazon OpenSearch Service-managed VPC endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.describeVpcEndpoints2();
  // TODO: Handle 'response' of type DescribeVpcEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.DescribeVpcEndpoints2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.describeVpcEndpoints2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeVpcEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchVpcEndpointsDescribe202111Request](src/models/opensearch-vpc-endpoints-describe202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.describeVpcEndpoints2(request)`

- **OnSuccess**: <code>[DescribeVpcEndpointsResponse](src/models/describe-vpc-endpoints-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.DescribeVpcEndpoints2Error](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.describeVpcEndpoints2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeVpcEndpointsResponse, OpenSearch.DescribeVpcEndpoints2Error&gt;</code>, with `result.value` of type <code>[DescribeVpcEndpointsResponse](src/models/describe-vpc-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplication(request: OpenSearch.GetApplicationRequest, options?: RequestOptions): ApiPromise&lt;GetApplicationResponse, OpenSearch.GetApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration and status of an existing OpenSearch application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.getApplication({ id: "some example string" });
  // TODO: Handle 'response' of type GetApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.GetApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.getApplication({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier of the OpenSearch application to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.getApplication(request)`

- **OnSuccess**: <code>[GetApplicationResponse](src/models/get-application-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.GetApplicationError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.getApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApplicationResponse, OpenSearch.GetApplicationError&gt;</code>, with `result.value` of type <code>[GetApplicationResponse](src/models/get-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCompatibleVersions(request?: OpenSearch.GetCompatibleVersionsRequest, options?: RequestOptions): ApiPromise&lt;GetCompatibleVersionsResponse, OpenSearch.GetCompatibleVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a map of OpenSearch or Elasticsearch versions and the versions you can upgrade them to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.getCompatibleVersions();
  // TODO: Handle 'response' of type GetCompatibleVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.GetCompatibleVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.getCompatibleVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCompatibleVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName?</code> | <code>string</code> | The name of an existing domain. Provide this parameter to limit the results to a single domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.getCompatibleVersions(request)`

- **OnSuccess**: <code>[GetCompatibleVersionsResponse](src/models/get-compatible-versions-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.GetCompatibleVersionsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.getCompatibleVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCompatibleVersionsResponse, OpenSearch.GetCompatibleVersionsError&gt;</code>, with `result.value` of type <code>[GetCompatibleVersionsResponse](src/models/get-compatible-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDefaultApplicationSetting(options?: RequestOptions): ApiPromise&lt;GetDefaultApplicationSettingResponse, OpenSearch.GetDefaultApplicationSettingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the ARN of the current default application. If the default application isn't set, the operation returns a resource not found error.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.getDefaultApplicationSetting();
  // TODO: Handle 'response' of type GetDefaultApplicationSettingResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.GetDefaultApplicationSettingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.getDefaultApplicationSetting().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDefaultApplicationSettingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.getDefaultApplicationSetting()`

- **OnSuccess**: <code>[GetDefaultApplicationSettingResponse](src/models/get-default-application-setting-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.GetDefaultApplicationSettingError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.getDefaultApplicationSetting().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDefaultApplicationSettingResponse, OpenSearch.GetDefaultApplicationSettingError&gt;</code>, with `result.value` of type <code>[GetDefaultApplicationSettingResponse](src/models/get-default-application-setting-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDirectQueryDataSource(request: OpenSearch.GetDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise&lt;GetDirectQueryDataSourceResponse, OpenSearch.GetDirectQueryDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed configuration information for a specific direct query data source in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.getDirectQueryDataSource({
    dataSourceName: "some example string",
  });
  // TODO: Handle 'response' of type GetDirectQueryDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.GetDirectQueryDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .getDirectQueryDataSource({ dataSourceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDirectQueryDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSourceName</code> | <code>string</code> | A unique, user-defined label that identifies the data source within your OpenSearch Service environment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.getDirectQueryDataSource(request)`

- **OnSuccess**: <code>[GetDirectQueryDataSourceResponse](src/models/get-direct-query-data-source-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.GetDirectQueryDataSourceError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.getDirectQueryDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDirectQueryDataSourceResponse, OpenSearch.GetDirectQueryDataSourceError&gt;</code>, with `result.value` of type <code>[GetDirectQueryDataSourceResponse](src/models/get-direct-query-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMigration(request: OpenSearch.GetMigrationRequest, options?: RequestOptions): ApiPromise&lt;GetMigrationResponse, OpenSearch.GetMigrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current status and progress of a migration job, including the number of exported and imported objects and error details if the migration failed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.getMigration({ migrationId: "some example string" });
  // TODO: Handle 'response' of type GetMigrationResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.GetMigrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.getMigration({ migrationId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMigrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>migrationId</code> | <code>string</code> | The unique identifier of the migration job to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.getMigration(request)`

- **OnSuccess**: <code>[GetMigrationResponse](src/models/get-migration-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.GetMigrationError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.getMigration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMigrationResponse, OpenSearch.GetMigrationError&gt;</code>, with `result.value` of type <code>[GetMigrationResponse](src/models/get-migration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>insightFeedback(request?: OpenSearch.InsightFeedbackRequest, options?: RequestOptions): ApiPromise&lt;InsightFeedbackResponse, OpenSearch.InsightFeedbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits feedback for an existing insight in an Amazon OpenSearch Service domain. Allows users to provide a thumbs up or thumbs down rating and optional text feedback for a specific insight.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.insightFeedback();
  // TODO: Handle 'response' of type InsightFeedbackResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.InsightFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.insightFeedback().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InsightFeedbackResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchInsightFeedback202111Request](src/models/opensearch-insight-feedback202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.insightFeedback(request)`

- **OnSuccess**: <code>[InsightFeedbackResponse](src/models/insight-feedback-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.InsightFeedbackError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.insightFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InsightFeedbackResponse, OpenSearch.InsightFeedbackError&gt;</code>, with `result.value` of type <code>[InsightFeedbackResponse](src/models/insight-feedback-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request?: OpenSearch.ListApplicationsRequest, options?: RequestOptions): ApiPromise&lt;ListApplicationsResponse, OpenSearch.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all OpenSearch applications under your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.listApplications();
  // TODO: Handle 'response' of type ListApplicationsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.listApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>statuses?</code> | <code>[StatusListApplications](src/models/status-list-applications.ts)[]</code> | Filters the list of OpenSearch applications by status. Possible values: CREATING, UPDATING, DELETING, FAILED, ACTIVE, and DELETED. |
| <code>maxResults?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.listApplications(request)`

- **OnSuccess**: <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.ListApplicationsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationsResponse, OpenSearch.ListApplicationsError&gt;</code>, with `result.value` of type <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDirectQueryDataSources(request?: OpenSearch.ListDirectQueryDataSourcesRequest, options?: RequestOptions): ApiPromise&lt;ListDirectQueryDataSourcesResponse, OpenSearch.ListDirectQueryDataSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists an inventory of all the direct query data sources that you have configured within Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.listDirectQueryDataSources();
  // TODO: Handle 'response' of type ListDirectQueryDataSourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.ListDirectQueryDataSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.listDirectQueryDataSources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDirectQueryDataSourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nexttoken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.listDirectQueryDataSources(request)`

- **OnSuccess**: <code>[ListDirectQueryDataSourcesResponse](src/models/list-direct-query-data-sources-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.ListDirectQueryDataSourcesError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.listDirectQueryDataSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDirectQueryDataSourcesResponse, OpenSearch.ListDirectQueryDataSourcesError&gt;</code>, with `result.value` of type <code>[ListDirectQueryDataSourcesResponse](src/models/list-direct-query-data-sources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInsights(request?: OpenSearch.ListInsightsRequest, options?: RequestOptions): ApiPromise&lt;ListInsightsResponse, OpenSearch.ListInsightsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists insights for an Amazon OpenSearch Service domain or Amazon Web Services account. Returns a paginated list of insights based on the specified entity, filters, time range, and sort order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.listInsights();
  // TODO: Handle 'response' of type ListInsightsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.ListInsightsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.listInsights().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInsightsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchInsights202111Request](src/models/opensearch-insights202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.listInsights(request)`

- **OnSuccess**: <code>[ListInsightsResponse](src/models/list-insights-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.ListInsightsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.listInsights(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInsightsResponse, OpenSearch.ListInsightsError&gt;</code>, with `result.value` of type <code>[ListInsightsResponse](src/models/list-insights-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstanceTypeDetails(request: OpenSearch.ListInstanceTypeDetailsRequest, options?: RequestOptions): ApiPromise&lt;ListInstanceTypeDetailsResponse, OpenSearch.ListInstanceTypeDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all instance types and available features for a given OpenSearch or Elasticsearch version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.listInstanceTypeDetails({ engineVersion: "some example string" });
  // TODO: Handle 'response' of type ListInstanceTypeDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.ListInstanceTypeDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .listInstanceTypeDetails({ engineVersion: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInstanceTypeDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>engineVersion</code> | <code>string</code> | The version of OpenSearch or Elasticsearch, in the format Elasticsearch_X.Y or OpenSearch_X.Y. Defaults to the latest version of OpenSearch. |
| <code>domainName?</code> | <code>string</code> | The name of the domain. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListInstanceTypeDetails operation returns a nextToken, you can include the returned nextToken in subsequent ListInstanceTypeDetails operations, which returns results in the next page. |
| <code>retrieveAZs?</code> | <code>boolean</code> | An optional parameter that specifies the Availability Zones for the domain. |
| <code>instanceType?</code> | <code>string</code> | An optional parameter that lists information for a given instance type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.listInstanceTypeDetails(request)`

- **OnSuccess**: <code>[ListInstanceTypeDetailsResponse](src/models/list-instance-type-details-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.ListInstanceTypeDetailsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.listInstanceTypeDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInstanceTypeDetailsResponse, OpenSearch.ListInstanceTypeDetailsError&gt;</code>, with `result.value` of type <code>[ListInstanceTypeDetailsResponse](src/models/list-instance-type-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMigrations(request: OpenSearch.ListMigrationsRequest, options?: RequestOptions): ApiPromise&lt;ListMigrationsResponse, OpenSearch.ListMigrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists migration jobs for an Amazon OpenSearch Service application. You can filter results by migration status. Use pagination to ensure that the operation returns quickly and successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.listMigrations({ applicationId: "some example string" });
  // TODO: Handle 'response' of type ListMigrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.ListMigrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.listMigrations({ applicationId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMigrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the OpenSearch application to list migrations for. |
| <code>status?</code> | <code>string</code> | Filters the results by migration status. Valid values are PENDING, IN_PROGRESS, SUCCEEDED, and FAILED. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single call. |
| <code>nextToken?</code> | <code>string</code> | The pagination token from a previous call to retrieve the next set of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.listMigrations(request)`

- **OnSuccess**: <code>[ListMigrationsResponse](src/models/list-migrations-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.ListMigrationsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.listMigrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMigrationsResponse, OpenSearch.ListMigrationsError&gt;</code>, with `result.value` of type <code>[ListMigrationsResponse](src/models/list-migrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVersions(request?: OpenSearch.ListVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListVersionsResponse, OpenSearch.ListVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all versions of OpenSearch and Elasticsearch that Amazon OpenSearch Service supports.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.listVersions();
  // TODO: Handle 'response' of type ListVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.ListVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.listVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListVersions operation returns a nextToken, you can include the returned nextToken in subsequent ListVersions operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.listVersions(request)`

- **OnSuccess**: <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.ListVersionsError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.listVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVersionsResponse, OpenSearch.ListVersionsError&gt;</code>, with `result.value` of type <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpcEndpoints2(request?: OpenSearch.ListVpcEndpoints2Request, options?: RequestOptions): ApiPromise&lt;ListVpcEndpointsResponse, OpenSearch.ListVpcEndpoints2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current Amazon Web Services account and Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.listVpcEndpoints2();
  // TODO: Handle 'response' of type ListVpcEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.ListVpcEndpoints2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.listVpcEndpoints2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVpcEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | If your initial ListVpcEndpoints operation returns a nextToken, you can include the returned nextToken in subsequent ListVpcEndpoints operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.listVpcEndpoints2(request)`

- **OnSuccess**: <code>[ListVpcEndpointsResponse](src/models/list-vpc-endpoints-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.ListVpcEndpoints2Error](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.listVpcEndpoints2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVpcEndpointsResponse, OpenSearch.ListVpcEndpoints2Error&gt;</code>, with `result.value` of type <code>[ListVpcEndpointsResponse](src/models/list-vpc-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>purchaseReservedInstanceOffering(request?: OpenSearch.PurchaseReservedInstanceOfferingRequest, options?: RequestOptions): ApiPromise&lt;PurchaseReservedInstanceOfferingResponse, OpenSearch.PurchaseReservedInstanceOfferingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to purchase Amazon OpenSearch Service Reserved Instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.purchaseReservedInstanceOffering();
  // TODO: Handle 'response' of type PurchaseReservedInstanceOfferingResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.PurchaseReservedInstanceOfferingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.purchaseReservedInstanceOffering().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PurchaseReservedInstanceOfferingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchPurchaseReservedInstanceOffering202111Request](src/models/opensearch-purchase-reserved-instance-offering202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.purchaseReservedInstanceOffering(request)`

- **OnSuccess**: <code>[PurchaseReservedInstanceOfferingResponse](src/models/purchase-reserved-instance-offering-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.PurchaseReservedInstanceOfferingError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.purchaseReservedInstanceOffering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PurchaseReservedInstanceOfferingResponse, OpenSearch.PurchaseReservedInstanceOfferingError&gt;</code>, with `result.value` of type <code>[PurchaseReservedInstanceOfferingResponse](src/models/purchase-reserved-instance-offering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDefaultApplicationSetting(request?: OpenSearch.PutDefaultApplicationSettingRequest, options?: RequestOptions): ApiPromise&lt;PutDefaultApplicationSettingResponse, OpenSearch.PutDefaultApplicationSettingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the default application to the application with the specified ARN. To remove the default application, use the GetDefaultApplicationSetting operation to get the current default and then call the PutDefaultApplicationSetting with the current applications ARN and the setAsDefault parameter set to false.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.putDefaultApplicationSetting();
  // TODO: Handle 'response' of type PutDefaultApplicationSettingResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.PutDefaultApplicationSettingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.putDefaultApplicationSetting().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutDefaultApplicationSettingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchDefaultApplicationSetting202111Request](src/models/opensearch-default-application-setting202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.putDefaultApplicationSetting(request)`

- **OnSuccess**: <code>[PutDefaultApplicationSettingResponse](src/models/put-default-application-setting-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.PutDefaultApplicationSettingError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.putDefaultApplicationSetting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutDefaultApplicationSettingResponse, OpenSearch.PutDefaultApplicationSettingError&gt;</code>, with `result.value` of type <code>[PutDefaultApplicationSettingResponse](src/models/put-default-application-setting-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rollbackServiceSoftwareUpdate(request?: OpenSearch.RollbackServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise&lt;RollbackServiceSoftwareUpdateResponse, OpenSearch.RollbackServiceSoftwareUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rolls back a service software update for a domain to the previous version. For more information, see Service software updates in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.rollbackServiceSoftwareUpdate();
  // TODO: Handle 'response' of type RollbackServiceSoftwareUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.RollbackServiceSoftwareUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.rollbackServiceSoftwareUpdate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RollbackServiceSoftwareUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchServiceSoftwareUpdateRollback202111Request](src/models/opensearch-service-software-update-rollback202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.rollbackServiceSoftwareUpdate(request)`

- **OnSuccess**: <code>[RollbackServiceSoftwareUpdateResponse](src/models/rollback-service-software-update-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.RollbackServiceSoftwareUpdateError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.rollbackServiceSoftwareUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RollbackServiceSoftwareUpdateResponse, OpenSearch.RollbackServiceSoftwareUpdateError&gt;</code>, with `result.value` of type <code>[RollbackServiceSoftwareUpdateResponse](src/models/rollback-service-software-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMigration(request?: OpenSearch.StartMigrationRequest, options?: RequestOptions): ApiPromise&lt;StartMigrationResponse, OpenSearch.StartMigrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a migration job to migrate saved objects from a data source to an Amazon OpenSearch Service application workspace. Saved objects include dashboards, visualizations, index patterns, and searches. You can specify export filters to control the scope of the migration and a conflict resolution strategy for handling existing objects in the target workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.startMigration();
  // TODO: Handle 'response' of type StartMigrationResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.StartMigrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.startMigration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMigrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchAppMigrations202111Request](src/models/opensearch-app-migrations202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.startMigration(request)`

- **OnSuccess**: <code>[StartMigrationResponse](src/models/start-migration-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.StartMigrationError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.startMigration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMigrationResponse, OpenSearch.StartMigrationError&gt;</code>, with `result.value` of type <code>[StartMigrationResponse](src/models/start-migration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startServiceSoftwareUpdate(request?: OpenSearch.StartServiceSoftwareUpdateRequest, options?: RequestOptions): ApiPromise&lt;StartServiceSoftwareUpdateResponse, OpenSearch.StartServiceSoftwareUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Schedules a service software update for an Amazon OpenSearch Service domain. For more information, see Service software updates in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.startServiceSoftwareUpdate();
  // TODO: Handle 'response' of type StartServiceSoftwareUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.StartServiceSoftwareUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.startServiceSoftwareUpdate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartServiceSoftwareUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchServiceSoftwareUpdateStart202111Request](src/models/opensearch-service-software-update-start202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.startServiceSoftwareUpdate(request)`

- **OnSuccess**: <code>[StartServiceSoftwareUpdateResponse](src/models/start-service-software-update-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.StartServiceSoftwareUpdateError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.startServiceSoftwareUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartServiceSoftwareUpdateResponse, OpenSearch.StartServiceSoftwareUpdateError&gt;</code>, with `result.value` of type <code>[StartServiceSoftwareUpdateResponse](src/models/start-service-software-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApplication(request: OpenSearch.UpdateApplicationRequest, options?: RequestOptions): ApiPromise&lt;UpdateApplicationResponse, OpenSearch.UpdateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration and settings of an existing OpenSearch application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.updateApplication({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.UpdateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.updateApplication({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier for the OpenSearch application to be updated. |
| <code>body?</code> | <code>[OpensearchApplication202111RequestUpdateApplication](src/models/opensearch-application202111-request-update-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.updateApplication(request)`

- **OnSuccess**: <code>[UpdateApplicationResponse](src/models/update-application-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.UpdateApplicationError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.updateApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateApplicationResponse, OpenSearch.UpdateApplicationError&gt;</code>, with `result.value` of type <code>[UpdateApplicationResponse](src/models/update-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDirectQueryDataSource(request: OpenSearch.UpdateDirectQueryDataSourceRequest, options?: RequestOptions): ApiPromise&lt;UpdateDirectQueryDataSourceResponse, OpenSearch.UpdateDirectQueryDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration or properties of an existing direct query data source in Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.updateDirectQueryDataSource({
    dataSourceName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDirectQueryDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.UpdateDirectQueryDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch
  .updateDirectQueryDataSource({ dataSourceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDirectQueryDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataSourceName</code> | <code>string</code> | A unique, user-defined label to identify the data source within your OpenSearch Service environment. |
| <code>body?</code> | <code>[OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource](src/models/opensearch-direct-query-data-source202111-request-update-direct-query-data-source.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.updateDirectQueryDataSource(request)`

- **OnSuccess**: <code>[UpdateDirectQueryDataSourceResponse](src/models/update-direct-query-data-source-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.UpdateDirectQueryDataSourceError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.updateDirectQueryDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDirectQueryDataSourceResponse, OpenSearch.UpdateDirectQueryDataSourceError&gt;</code>, with `result.value` of type <code>[UpdateDirectQueryDataSourceResponse](src/models/update-direct-query-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVpcEndpoint2(request?: OpenSearch.UpdateVpcEndpoint2Request, options?: RequestOptions): ApiPromise&lt;UpdateVpcEndpointResponse, OpenSearch.UpdateVpcEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.updateVpcEndpoint2();
  // TODO: Handle 'response' of type UpdateVpcEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.UpdateVpcEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.updateVpcEndpoint2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVpcEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchVpcEndpointsUpdate202111Request](src/models/opensearch-vpc-endpoints-update202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.updateVpcEndpoint2(request)`

- **OnSuccess**: <code>[UpdateVpcEndpointResponse](src/models/update-vpc-endpoint-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.UpdateVpcEndpoint2Error](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.updateVpcEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVpcEndpointResponse, OpenSearch.UpdateVpcEndpoint2Error&gt;</code>, with `result.value` of type <code>[UpdateVpcEndpointResponse](src/models/update-vpc-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>upgradeDomain(request?: OpenSearch.UpgradeDomainRequest, options?: RequestOptions): ApiPromise&lt;UpgradeDomainResponse, OpenSearch.UpgradeDomainError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to either upgrade your Amazon OpenSearch Service domain or perform an upgrade eligibility check to a compatible version of OpenSearch or Elasticsearch.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openSearch.upgradeDomain();
  // TODO: Handle 'response' of type UpgradeDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type OpenSearch.UpgradeDomainError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openSearch.upgradeDomain().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpgradeDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpensearchUpgradeDomain202111Request](src/models/opensearch-upgrade-domain202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openSearch.upgradeDomain(request)`

- **OnSuccess**: <code>[UpgradeDomainResponse](src/models/upgrade-domain-response.ts)</code>
- **OnError**: throws <code>[OpenSearch.UpgradeDomainError](src/resources/open-search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openSearch.upgradeDomain(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpgradeDomainResponse, OpenSearch.UpgradeDomainError&gt;</code>, with `result.value` of type <code>[UpgradeDomainResponse](src/models/upgrade-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>acceptInboundConnection(request: Operations.AcceptInboundConnectionRequest, options?: RequestOptions): ApiPromise&lt;AcceptInboundConnectionResponse, Operations.AcceptInboundConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the destination Amazon OpenSearch Service domain owner to accept an inbound cross-cluster search connection request. For more information, see Cross-cluster search for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.acceptInboundConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type AcceptInboundConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcceptInboundConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acceptInboundConnection({ connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptInboundConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | The ID of the inbound connection to accept. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acceptInboundConnection(request)`

- **OnSuccess**: <code>[AcceptInboundConnectionResponse](src/models/accept-inbound-connection-response.ts)</code>
- **OnError**: throws <code>[Operations.AcceptInboundConnectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acceptInboundConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptInboundConnectionResponse, Operations.AcceptInboundConnectionError&gt;</code>, with `result.value` of type <code>[AcceptInboundConnectionResponse](src/models/accept-inbound-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>acceptInboundCrossClusterSearchConnection2(request: Operations.AcceptInboundCrossClusterSearchConnection2Request, options?: RequestOptions): ApiPromise&lt;AcceptInboundCrossClusterSearchConnectionResponse, Operations.AcceptInboundCrossClusterSearchConnection2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the destination domain owner to accept an inbound cross-cluster search connection request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.acceptInboundCrossClusterSearchConnection2({
    crossClusterSearchConnectionId: "some example string",
  });
  // TODO: Handle 'response' of type AcceptInboundCrossClusterSearchConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcceptInboundCrossClusterSearchConnection2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acceptInboundCrossClusterSearchConnection2({ crossClusterSearchConnectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptInboundCrossClusterSearchConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crossClusterSearchConnectionId</code> | <code>string</code> | The id of the inbound connection that you want to accept. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acceptInboundCrossClusterSearchConnection2(request)`

- **OnSuccess**: <code>[AcceptInboundCrossClusterSearchConnectionResponse](src/models/accept-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: throws <code>[Operations.AcceptInboundCrossClusterSearchConnection2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acceptInboundCrossClusterSearchConnection2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptInboundCrossClusterSearchConnectionResponse, Operations.AcceptInboundCrossClusterSearchConnection2Error&gt;</code>, with `result.value` of type <code>[AcceptInboundCrossClusterSearchConnectionResponse](src/models/accept-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>attachDataSource(request: Operations.AttachDataSourceRequest, options?: RequestOptions): ApiPromise&lt;AttachDataSourceResponse, Operations.AttachDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a data source to an OpenSearch application. The data source must be an Amazon OpenSearch Service domain. If both the application and the data source are active, the attachment completes immediately with a status of ATTACHED. Otherwise, the operation returns PENDING and completes the attachment automatically once both become active. If the attachment cannot be completed, its status becomes FAILED. This operation is idempotent: If the data source is already attached or pending, the operation returns the existing attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.attachDataSource({ id: "some example string" });
  // TODO: Handle 'response' of type AttachDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AttachDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.attachDataSource({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AttachDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier or name of the OpenSearch application to attach the data source to. This is the same identifier used with UpdateApplication, GetApplication, and DeleteApplication. |
| <code>body?</code> | <code>[OpensearchApplicationAttachDataSource202111Request](src/models/opensearch-application-attach-data-source202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.attachDataSource(request)`

- **OnSuccess**: <code>[AttachDataSourceResponse](src/models/attach-data-source-response.ts)</code>
- **OnError**: throws <code>[Operations.AttachDataSourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.attachDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AttachDataSourceResponse, Operations.AttachDataSourceError&gt;</code>, with `result.value` of type <code>[AttachDataSourceResponse](src/models/attach-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetEffectiveLifecyclePolicy(request: Operations.BatchGetEffectiveLifecyclePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchGetEffectiveLifecyclePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of successful and failed retrievals for the OpenSearch Serverless indexes. For more information, see Viewing data lifecycle policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchGetEffectiveLifecyclePolicy({
    xAmzTarget:
      XAmzTargetAmazonOpenSearchServiceOperationsApi.OpenSearchServerlessBatchGetEffectiveLifecyclePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetEffectiveLifecyclePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetEffectiveLifecyclePolicy({
    xAmzTarget:
      XAmzTargetAmazonOpenSearchServiceOperationsApi.OpenSearchServerlessBatchGetEffectiveLifecyclePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceOperationsApi](src/models/xamz-target-amazon-open-search-service-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetEffectiveLifecyclePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchGetEffectiveLifecyclePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetEffectiveLifecyclePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchGetEffectiveLifecyclePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetVpcEndpoint(request: Operations.BatchGetVpcEndpointRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchGetVpcEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns attributes for one or more VPC endpoints associated with the current account. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchGetVpcEndpoint({
    xAmzTarget: XAmzTargetBatchGetVpcEndpoint.OpenSearchServerlessBatchGetVpcEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetVpcEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetVpcEndpoint({ xAmzTarget: XAmzTargetBatchGetVpcEndpoint.OpenSearchServerlessBatchGetVpcEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetVpcEndpoint](src/models/xamz-target-batch-get-vpc-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetVpcEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchGetVpcEndpointError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetVpcEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchGetVpcEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataSourceAttachment(request: Operations.DescribeDataSourceAttachmentRequest, options?: RequestOptions): ApiPromise&lt;DescribeDataSourceAttachmentResponse, Operations.DescribeDataSourceAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status and details of a specific data source attachment for an OpenSearch application. Throws a ResourceNotFoundException if no attachment record exists for the specified application and data source combination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeDataSourceAttachment({ id: "some example string" });
  // TODO: Handle 'response' of type DescribeDataSourceAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDataSourceAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDataSourceAttachment({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDataSourceAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier or name of the OpenSearch application. |
| <code>body?</code> | <code>[OpensearchApplicationDescribeDataSourceAttachment202111Request](src/models/opensearch-application-describe-data-source-attachment202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDataSourceAttachment(request)`

- **OnSuccess**: <code>[DescribeDataSourceAttachmentResponse](src/models/describe-data-source-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeDataSourceAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDataSourceAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDataSourceAttachmentResponse, Operations.DescribeDataSourceAttachmentError&gt;</code>, with `result.value` of type <code>[DescribeDataSourceAttachmentResponse](src/models/describe-data-source-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainHealth(request: Operations.DescribeDomainHealthRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainHealthResponse, Operations.DescribeDomainHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about domain and node health, the standby Availability Zone, number of nodes per Availability Zone, and shard count per node.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeDomainHealth({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainHealthResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDomainHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDomainHealth({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainHealthResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDomainHealth(request)`

- **OnSuccess**: <code>[DescribeDomainHealthResponse](src/models/describe-domain-health-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeDomainHealthError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDomainHealth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainHealthResponse, Operations.DescribeDomainHealthError&gt;</code>, with `result.value` of type <code>[DescribeDomainHealthResponse](src/models/describe-domain-health-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainNodes(request: Operations.DescribeDomainNodesRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainNodesResponse, Operations.DescribeDomainNodesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about domain and nodes, including data nodes, master nodes, ultrawarm nodes, Availability Zone(s), standby nodes, node configurations, and node states.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeDomainNodes({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainNodesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDomainNodesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDomainNodes({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainNodesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDomainNodes(request)`

- **OnSuccess**: <code>[DescribeDomainNodesResponse](src/models/describe-domain-nodes-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeDomainNodesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDomainNodes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainNodesResponse, Operations.DescribeDomainNodesError&gt;</code>, with `result.value` of type <code>[DescribeDomainNodesResponse](src/models/describe-domain-nodes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDryRunProgress(request: Operations.DescribeDryRunProgressRequest, options?: RequestOptions): ApiPromise&lt;DescribeDryRunProgressResponse, Operations.DescribeDryRunProgressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the progress of a pre-update dry run analysis on an Amazon OpenSearch Service domain. For more information, see Determining whether a change will cause a blue/green deployment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeDryRunProgress({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDryRunProgressResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDryRunProgressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDryRunProgress({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDryRunProgressResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>dryRunId?</code> | <code>string</code> | The unique identifier of the dry run. |
| <code>loadDryRunConfig?</code> | <code>boolean</code> | Whether to include the configuration of the dry run in the response. The configuration specifies the updates that you're planning to make on the domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDryRunProgress(request)`

- **OnSuccess**: <code>[DescribeDryRunProgressResponse](src/models/describe-dry-run-progress-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeDryRunProgressError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDryRunProgress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDryRunProgressResponse, Operations.DescribeDryRunProgressError&gt;</code>, with `result.value` of type <code>[DescribeDryRunProgressResponse](src/models/describe-dry-run-progress-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachDataSource(request: Operations.DetachDataSourceRequest, options?: RequestOptions): ApiPromise&lt;DetachDataSourceResponse, Operations.DetachDataSourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a data source from an OpenSearch application. The application must be in the ACTIVE state. This operation removes the data source saved object from the application and deletes the attachment record. Throws a ConflictException if the specified data source has a PENDING attachment, and a ResourceNotFoundException if the data source is not currently attached to the application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.detachDataSource({ id: "some example string" });
  // TODO: Handle 'response' of type DetachDataSourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DetachDataSourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.detachDataSource({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DetachDataSourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier or name of the OpenSearch application to detach the data source from. |
| <code>body?</code> | <code>[OpensearchApplicationDetachDataSource202111Request](src/models/opensearch-application-detach-data-source202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.detachDataSource(request)`

- **OnSuccess**: <code>[DetachDataSourceResponse](src/models/detach-data-source-response.ts)</code>
- **OnError**: throws <code>[Operations.DetachDataSourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.detachDataSource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DetachDataSourceResponse, Operations.DetachDataSourceError&gt;</code>, with `result.value` of type <code>[DetachDataSourceResponse](src/models/detach-data-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountSettings(request: Operations.GetAccountSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccountSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns account-level settings related to OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccountSettings({
    xAmzTarget: XAmzTargetGetAccountSettings.OpenSearchServerlessGetAccountSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAccountSettings({ xAmzTarget: XAmzTargetGetAccountSettings.OpenSearchServerlessGetAccountSettings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAccountSettings](src/models/xamz-target-get-account-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccountSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccountSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccountSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccountSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainMaintenanceStatus(request: Operations.GetDomainMaintenanceStatusRequest, options?: RequestOptions): ApiPromise&lt;GetDomainMaintenanceStatusResponse, Operations.GetDomainMaintenanceStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The status of the maintenance action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getDomainMaintenanceStatus({
    domainName: "some example string",
    maintenanceId: "some example string",
  });
  // TODO: Handle 'response' of type GetDomainMaintenanceStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDomainMaintenanceStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDomainMaintenanceStatus({ domainName: "some example string", maintenanceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDomainMaintenanceStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>maintenanceId</code> | <code>string</code> | The request ID of the maintenance action. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDomainMaintenanceStatus(request)`

- **OnSuccess**: <code>[GetDomainMaintenanceStatusResponse](src/models/get-domain-maintenance-status-response.ts)</code>
- **OnError**: throws <code>[Operations.GetDomainMaintenanceStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDomainMaintenanceStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDomainMaintenanceStatusResponse, Operations.GetDomainMaintenanceStatusError&gt;</code>, with `result.value` of type <code>[GetDomainMaintenanceStatusResponse](src/models/get-domain-maintenance-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPackageVersionHistory(request: Operations.GetPackageVersionHistoryRequest, options?: RequestOptions): ApiPromise&lt;GetPackageVersionHistoryResponse, Operations.GetPackageVersionHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of Amazon OpenSearch Service package versions, along with their creation time, commit message, and plugin properties (if the package is a zip plugin package). For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getPackageVersionHistory({ packageId: "some example string" });
  // TODO: Handle 'response' of type GetPackageVersionHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPackageVersionHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPackageVersionHistory({ packageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPackageVersionHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | The unique identifier of the package. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial GetPackageVersionHistory operation returns a nextToken, you can include the returned nextToken in subsequent GetPackageVersionHistory operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPackageVersionHistory(request)`

- **OnSuccess**: <code>[GetPackageVersionHistoryResponse](src/models/get-package-version-history-response.ts)</code>
- **OnError**: throws <code>[Operations.GetPackageVersionHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPackageVersionHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPackageVersionHistoryResponse, Operations.GetPackageVersionHistoryError&gt;</code>, with `result.value` of type <code>[GetPackageVersionHistoryResponse](src/models/get-package-version-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPackageVersionHistory1(request: Operations.GetPackageVersionHistory1Request, options?: RequestOptions): ApiPromise&lt;EsGetPackageVersionHistoryResponse, Operations.GetPackageVersionHistory1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of versions of the package, along with their creation time and commit message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getPackageVersionHistory1({ packageId: "some example string" });
  // TODO: Handle 'response' of type EsGetPackageVersionHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPackageVersionHistory1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPackageVersionHistory1({ packageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsGetPackageVersionHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | Returns an audit history of versions of the package. |
| <code>maxResults?</code> | <code>number</code> | Limits results to a maximum number of versions. |
| <code>nextToken?</code> | <code>string</code> | Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPackageVersionHistory1(request)`

- **OnSuccess**: <code>[EsGetPackageVersionHistoryResponse](src/models/es-get-package-version-history-response.ts)</code>
- **OnError**: throws <code>[Operations.GetPackageVersionHistory1Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPackageVersionHistory1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsGetPackageVersionHistoryResponse, Operations.GetPackageVersionHistory1Error&gt;</code>, with `result.value` of type <code>[EsGetPackageVersionHistoryResponse](src/models/es-get-package-version-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPoliciesStats(request: Operations.GetPoliciesStatsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPoliciesStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns statistical information about your OpenSearch Serverless access policies, security configurations, and security policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPoliciesStats({
    xAmzTarget: XAmzTargetGetPoliciesStats.OpenSearchServerlessGetPoliciesStats,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPoliciesStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPoliciesStats({ xAmzTarget: XAmzTargetGetPoliciesStats.OpenSearchServerlessGetPoliciesStats })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPoliciesStats](src/models/xamz-target-get-policies-stats.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPoliciesStats(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPoliciesStatsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPoliciesStats(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPoliciesStatsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSourceAttachments(request: Operations.ListDataSourceAttachmentsRequest, options?: RequestOptions): ApiPromise&lt;ListDataSourceAttachmentsResponse, Operations.ListDataSourceAttachmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of all data source attachments for an OpenSearch application, including attachments in all states (PENDING, ATTACHED, and FAILED).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listDataSourceAttachments({ id: "some example string" });
  // TODO: Handle 'response' of type ListDataSourceAttachmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDataSourceAttachmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listDataSourceAttachments({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSourceAttachmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The unique identifier or name of the OpenSearch application to list attachments for. |
| <code>body?</code> | <code>[OpensearchApplicationListDataSourceAttachments202111Request](src/models/opensearch-application-list-data-source-attachments202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDataSourceAttachments(request)`

- **OnSuccess**: <code>[ListDataSourceAttachmentsResponse](src/models/list-data-source-attachments-response.ts)</code>
- **OnError**: throws <code>[Operations.ListDataSourceAttachmentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDataSourceAttachments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSourceAttachmentsResponse, Operations.ListDataSourceAttachmentsError&gt;</code>, with `result.value` of type <code>[ListDataSourceAttachmentsResponse](src/models/list-data-source-attachments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainMaintenances(request: Operations.ListDomainMaintenancesRequest, options?: RequestOptions): ApiPromise&lt;ListDomainMaintenancesResponse, Operations.ListDomainMaintenancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of maintenance actions for the domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listDomainMaintenances({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListDomainMaintenancesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDomainMaintenancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDomainMaintenances({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainMaintenancesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>action?</code> | <code>[ActionListDomainMaintenances](src/models/action-list-domain-maintenances.ts)</code> | The name of the action. |
| <code>status?</code> | <code>[StatusListDomainMaintenances](src/models/status-list-domain-maintenances.ts)</code> | The status of the action. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListDomainMaintenances operation returns a nextToken, include the returned nextToken in subsequent ListDomainMaintenances operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDomainMaintenances(request)`

- **OnSuccess**: <code>[ListDomainMaintenancesResponse](src/models/list-domain-maintenances-response.ts)</code>
- **OnError**: throws <code>[Operations.ListDomainMaintenancesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDomainMaintenances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainMaintenancesResponse, Operations.ListDomainMaintenancesError&gt;</code>, with `result.value` of type <code>[ListDomainMaintenancesResponse](src/models/list-domain-maintenances-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listScheduledActions(request: Operations.ListScheduledActionsRequest, options?: RequestOptions): ApiPromise&lt;ListScheduledActionsResponse, Operations.ListScheduledActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of configuration changes that are scheduled for a domain. These changes can be service software updates or blue/green Auto-Tune enhancements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listScheduledActions({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListScheduledActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListScheduledActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listScheduledActions({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListScheduledActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListScheduledActions operation returns a nextToken, you can include the returned nextToken in subsequent ListScheduledActions operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listScheduledActions(request)`

- **OnSuccess**: <code>[ListScheduledActionsResponse](src/models/list-scheduled-actions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListScheduledActionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listScheduledActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListScheduledActionsResponse, Operations.ListScheduledActionsError&gt;</code>, with `result.value` of type <code>[ListScheduledActionsResponse](src/models/list-scheduled-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectInboundConnection(request: Operations.RejectInboundConnectionRequest, options?: RequestOptions): ApiPromise&lt;RejectInboundConnectionResponse, Operations.RejectInboundConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the remote Amazon OpenSearch Service domain owner to reject an inbound cross-cluster connection request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rejectInboundConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type RejectInboundConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RejectInboundConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rejectInboundConnection({ connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RejectInboundConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | The unique identifier of the inbound connection to reject. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rejectInboundConnection(request)`

- **OnSuccess**: <code>[RejectInboundConnectionResponse](src/models/reject-inbound-connection-response.ts)</code>
- **OnError**: throws <code>[Operations.RejectInboundConnectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rejectInboundConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RejectInboundConnectionResponse, Operations.RejectInboundConnectionError&gt;</code>, with `result.value` of type <code>[RejectInboundConnectionResponse](src/models/reject-inbound-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectInboundCrossClusterSearchConnection2(request: Operations.RejectInboundCrossClusterSearchConnection2Request, options?: RequestOptions): ApiPromise&lt;RejectInboundCrossClusterSearchConnectionResponse, Operations.RejectInboundCrossClusterSearchConnection2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the destination domain owner to reject an inbound cross-cluster search connection request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rejectInboundCrossClusterSearchConnection2({
    crossClusterSearchConnectionId: "some example string",
  });
  // TODO: Handle 'response' of type RejectInboundCrossClusterSearchConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RejectInboundCrossClusterSearchConnection2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rejectInboundCrossClusterSearchConnection2({ crossClusterSearchConnectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RejectInboundCrossClusterSearchConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crossClusterSearchConnectionId</code> | <code>string</code> | The id of the inbound connection that you want to reject. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rejectInboundCrossClusterSearchConnection2(request)`

- **OnSuccess**: <code>[RejectInboundCrossClusterSearchConnectionResponse](src/models/reject-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: throws <code>[Operations.RejectInboundCrossClusterSearchConnection2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rejectInboundCrossClusterSearchConnection2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RejectInboundCrossClusterSearchConnectionResponse, Operations.RejectInboundCrossClusterSearchConnection2Error&gt;</code>, with `result.value` of type <code>[RejectInboundCrossClusterSearchConnectionResponse](src/models/reject-inbound-cross-cluster-search-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDomainMaintenance(request: Operations.StartDomainMaintenanceRequest, options?: RequestOptions): ApiPromise&lt;StartDomainMaintenanceResponse, Operations.StartDomainMaintenanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the node maintenance process on the data node. These processes can include a node reboot, an Opensearch or Elasticsearch process restart, or a Dashboard or Kibana restart.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startDomainMaintenance({ domainName: "some example string" });
  // TODO: Handle 'response' of type StartDomainMaintenanceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartDomainMaintenanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startDomainMaintenance({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDomainMaintenanceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>body?</code> | <code>[OpensearchDomainDomainMaintenance202111Request](src/models/opensearch-domain-domain-maintenance202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startDomainMaintenance(request)`

- **OnSuccess**: <code>[StartDomainMaintenanceResponse](src/models/start-domain-maintenance-response.ts)</code>
- **OnError**: throws <code>[Operations.StartDomainMaintenanceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startDomainMaintenance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDomainMaintenanceResponse, Operations.StartDomainMaintenanceError&gt;</code>, with `result.value` of type <code>[StartDomainMaintenanceResponse](src/models/start-domain-maintenance-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates tags with an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.OpenSearchServerlessTagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.OpenSearchServerlessTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResourceAmazonOpenSearchServiceOperationsApi(request: Operations.TagResourceAmazonOpenSearchServiceOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TagResourceAmazonOpenSearchServiceOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.tagResourceAmazonOpenSearchServiceOperationsApi({
    arn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceAmazonOpenSearchServiceOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResourceAmazonOpenSearchServiceOperationsApi({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the pipeline to tag. |
| <code>body?</code> | <code>[OsisTagResource202211Request](src/models/osis-tag-resource202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResourceAmazonOpenSearchServiceOperationsApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TagResourceAmazonOpenSearchServiceOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResourceAmazonOpenSearchServiceOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TagResourceAmazonOpenSearchServiceOperationsApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag or set of tags from an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.OpenSearchServerlessUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.OpenSearchServerlessUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResourceAmazonOpenSearchServiceOperationsApi(request: Operations.UntagResourceAmazonOpenSearchServiceOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.untagResourceAmazonOpenSearchServiceOperationsApi({
    arn: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResourceAmazonOpenSearchServiceOperationsApi({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the pipeline to remove tags from. |
| <code>body?</code> | <code>[OsisUntagResource202211Request](src/models/osis-untag-resource202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResourceAmazonOpenSearchServiceOperationsApi(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResourceAmazonOpenSearchServiceOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceAmazonOpenSearchServiceOperationsApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccountSettings(request: Operations.UpdateAccountSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateAccountSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the OpenSearch Serverless settings for the current Amazon Web Services account. For more information, see Managing capacity limits for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateAccountSettings({
    xAmzTarget: XAmzTargetUpdateAccountSettings.OpenSearchServerlessUpdateAccountSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAccountSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateAccountSettings({
    xAmzTarget: XAmzTargetUpdateAccountSettings.OpenSearchServerlessUpdateAccountSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAccountSettings](src/models/xamz-target-update-account-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAccountSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateAccountSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAccountSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateAccountSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateClone(request: Operations.UpdateCloneRequest, options?: RequestOptions): ApiPromise&lt;UpdateCloneResponse, Operations.UpdateCloneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back to the primary cluster, or to change the retention period. Specify exactly one of TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateClone({ domainName: "some example string" });
  // TODO: Handle 'response' of type UpdateCloneResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateCloneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateClone({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCloneResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain that has a cloned blue/green upgrade in progress. |
| <code>body?</code> | <code>[OpensearchDomainClone202111Request](src/models/opensearch-domain-clone202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateClone(request)`

- **OnSuccess**: <code>[UpdateCloneResponse](src/models/update-clone-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateCloneError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateClone(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCloneResponse, Operations.UpdateCloneError&gt;</code>, with `result.value` of type <code>[UpdateCloneResponse](src/models/update-clone-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateClone1(request: Operations.UpdateClone1Request, options?: RequestOptions): ApiPromise&lt;UpdateCloneResponse, Operations.UpdateClone1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back to the primary cluster, or to change the retention period. Specify exactly one of TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateClone1({ domainName: "some example string" });
  // TODO: Handle 'response' of type UpdateCloneResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateClone1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateClone1({ domainName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCloneResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain that has a cloned blue/green upgrade in progress. |
| <code>body?</code> | <code>[EsDomainClone201511Request](src/models/es-domain-clone201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateClone1(request)`

- **OnSuccess**: <code>[UpdateCloneResponse](src/models/update-clone-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateClone1Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateClone1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCloneResponse, Operations.UpdateClone1Error&gt;</code>, with `result.value` of type <code>[UpdateCloneResponse](src/models/update-clone-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateScheduledAction(request: Operations.UpdateScheduledActionRequest, options?: RequestOptions): ApiPromise&lt;UpdateScheduledActionResponse, Operations.UpdateScheduledActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reschedules a planned domain configuration change for a later time. This change can be a scheduled service software update or a blue/green Auto-Tune enhancement.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateScheduledAction({ domainName: "some example string" });
  // TODO: Handle 'response' of type UpdateScheduledActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateScheduledActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateScheduledAction({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateScheduledActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain to reschedule an action for. |
| <code>body?</code> | <code>[OpensearchDomainScheduledActionUpdate202111Request](src/models/opensearch-domain-scheduled-action-update202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateScheduledAction(request)`

- **OnSuccess**: <code>[UpdateScheduledActionResponse](src/models/update-scheduled-action-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateScheduledActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateScheduledAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateScheduledActionResponse, Operations.UpdateScheduledActionError&gt;</code>, with `result.value` of type <code>[UpdateScheduledActionResponse](src/models/update-scheduled-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Osis

> Source: [Osis](src/resources/osis.ts)

<details>
<summary><code>createPipeline(request?: Osis.CreatePipelineRequest, options?: RequestOptions): ApiPromise&lt;CreatePipelineResponse, Osis.CreatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an OpenSearch Ingestion pipeline. For more information, see Creating Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.createPipeline();
  // TODO: Handle 'response' of type CreatePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.CreatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.createPipeline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OsisCreatePipeline202211Request](src/models/osis-create-pipeline202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.createPipeline(request)`

- **OnSuccess**: <code>[CreatePipelineResponse](src/models/create-pipeline-response.ts)</code>
- **OnError**: throws <code>[Osis.CreatePipelineError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.createPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePipelineResponse, Osis.CreatePipelineError&gt;</code>, with `result.value` of type <code>[CreatePipelineResponse](src/models/create-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPipelineEndpoint(request?: Osis.CreatePipelineEndpointRequest, options?: RequestOptions): ApiPromise&lt;CreatePipelineEndpointResponse, Osis.CreatePipelineEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a VPC endpoint for an OpenSearch Ingestion pipeline. Pipeline endpoints allow you to ingest data from your VPC into pipelines that you have access to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.createPipelineEndpoint();
  // TODO: Handle 'response' of type CreatePipelineEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.CreatePipelineEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.createPipelineEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePipelineEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OsisCreatePipelineEndpoint202211Request](src/models/osis-create-pipeline-endpoint202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.createPipelineEndpoint(request)`

- **OnSuccess**: <code>[CreatePipelineEndpointResponse](src/models/create-pipeline-endpoint-response.ts)</code>
- **OnError**: throws <code>[Osis.CreatePipelineEndpointError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.createPipelineEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePipelineEndpointResponse, Osis.CreatePipelineEndpointError&gt;</code>, with `result.value` of type <code>[CreatePipelineEndpointResponse](src/models/create-pipeline-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePipeline(request: Osis.DeletePipelineRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Osis.DeletePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an OpenSearch Ingestion pipeline. For more information, see Deleting Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.deletePipeline({ pipelineName: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Osis.DeletePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.deletePipeline({ pipelineName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.deletePipeline(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Osis.DeletePipelineError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.deletePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Osis.DeletePipelineError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePipelineEndpoint(request: Osis.DeletePipelineEndpointRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Osis.DeletePipelineEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a VPC endpoint for an OpenSearch Ingestion pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.deletePipelineEndpoint({ endpointId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Osis.DeletePipelineEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.deletePipelineEndpoint({ endpointId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointId</code> | <code>string</code> | The unique identifier of the pipeline endpoint to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.deletePipelineEndpoint(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Osis.DeletePipelineEndpointError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.deletePipelineEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Osis.DeletePipelineEndpointError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResourcePolicy(request: Osis.DeleteResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Osis.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a resource-based policy from an OpenSearch Ingestion resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.deleteResourcePolicy({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Osis.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.deleteResourcePolicy({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource from which to delete the policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.deleteResourcePolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Osis.DeleteResourcePolicyError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Osis.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPipeline(request: Osis.GetPipelineRequest, options?: RequestOptions): ApiPromise&lt;GetPipelineResponse, Osis.GetPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an OpenSearch Ingestion pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.getPipeline({ pipelineName: "some example string" });
  // TODO: Handle 'response' of type GetPipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.GetPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.getPipeline({ pipelineName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.getPipeline(request)`

- **OnSuccess**: <code>[GetPipelineResponse](src/models/get-pipeline-response.ts)</code>
- **OnError**: throws <code>[Osis.GetPipelineError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.getPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPipelineResponse, Osis.GetPipelineError&gt;</code>, with `result.value` of type <code>[GetPipelineResponse](src/models/get-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPipelineBlueprint(request: Osis.GetPipelineBlueprintRequest, options?: RequestOptions): ApiPromise&lt;GetPipelineBlueprintResponse, Osis.GetPipelineBlueprintError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a specific blueprint for OpenSearch Ingestion. Blueprints are templates for the configuration needed for a CreatePipeline request. For more information, see Using blueprints to create a pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.getPipelineBlueprint({ blueprintName: "some example string" });
  // TODO: Handle 'response' of type GetPipelineBlueprintResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.GetPipelineBlueprintError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.getPipelineBlueprint({ blueprintName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPipelineBlueprintResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>blueprintName</code> | <code>string</code> | The name of the blueprint to retrieve. |
| <code>format?</code> | <code>string</code> | The format format of the blueprint to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.getPipelineBlueprint(request)`

- **OnSuccess**: <code>[GetPipelineBlueprintResponse](src/models/get-pipeline-blueprint-response.ts)</code>
- **OnError**: throws <code>[Osis.GetPipelineBlueprintError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.getPipelineBlueprint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPipelineBlueprintResponse, Osis.GetPipelineBlueprintError&gt;</code>, with `result.value` of type <code>[GetPipelineBlueprintResponse](src/models/get-pipeline-blueprint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPipelineChangeProgress(request: Osis.GetPipelineChangeProgressRequest, options?: RequestOptions): ApiPromise&lt;GetPipelineChangeProgressResponse, Osis.GetPipelineChangeProgressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns progress information for the current change happening on an OpenSearch Ingestion pipeline. Currently, this operation only returns information when a pipeline is being created. For more information, see Tracking the status of pipeline creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.getPipelineChangeProgress({ pipelineName: "some example string" });
  // TODO: Handle 'response' of type GetPipelineChangeProgressResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.GetPipelineChangeProgressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis
  .getPipelineChangeProgress({ pipelineName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPipelineChangeProgressResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.getPipelineChangeProgress(request)`

- **OnSuccess**: <code>[GetPipelineChangeProgressResponse](src/models/get-pipeline-change-progress-response.ts)</code>
- **OnError**: throws <code>[Osis.GetPipelineChangeProgressError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.getPipelineChangeProgress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPipelineChangeProgressResponse, Osis.GetPipelineChangeProgressError&gt;</code>, with `result.value` of type <code>[GetPipelineChangeProgressResponse](src/models/get-pipeline-change-progress-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: Osis.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetResourcePolicyResponse, Osis.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource-based policy attached to an OpenSearch Ingestion resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.getResourcePolicy({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type GetResourcePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.getResourcePolicy({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourcePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource for which to retrieve the policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.getResourcePolicy(request)`

- **OnSuccess**: <code>[GetResourcePolicyResponse](src/models/get-resource-policy-response.ts)</code>
- **OnError**: throws <code>[Osis.GetResourcePolicyError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourcePolicyResponse, Osis.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>[GetResourcePolicyResponse](src/models/get-resource-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelineBlueprints(options?: RequestOptions): ApiPromise&lt;ListPipelineBlueprintsResponse, Osis.ListPipelineBlueprintsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of all available blueprints for Data Prepper. For more information, see Using blueprints to create a pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.listPipelineBlueprints();
  // TODO: Handle 'response' of type ListPipelineBlueprintsResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.ListPipelineBlueprintsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.listPipelineBlueprints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPipelineBlueprintsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.listPipelineBlueprints()`

- **OnSuccess**: <code>[ListPipelineBlueprintsResponse](src/models/list-pipeline-blueprints-response.ts)</code>
- **OnError**: throws <code>[Osis.ListPipelineBlueprintsError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.listPipelineBlueprints().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPipelineBlueprintsResponse, Osis.ListPipelineBlueprintsError&gt;</code>, with `result.value` of type <code>[ListPipelineBlueprintsResponse](src/models/list-pipeline-blueprints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelineEndpointConnections(request?: Osis.ListPipelineEndpointConnectionsRequest, options?: RequestOptions): ApiPromise&lt;ListPipelineEndpointConnectionsResponse, Osis.ListPipelineEndpointConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the pipeline endpoints connected to pipelines in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.listPipelineEndpointConnections();
  // TODO: Handle 'response' of type ListPipelineEndpointConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.ListPipelineEndpointConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.listPipelineEndpointConnections().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPipelineEndpointConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of pipeline endpoint connections to return in the response. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListPipelineEndpointConnections operation returns a nextToken, you can include the returned nextToken in subsequent ListPipelineEndpointConnections operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.listPipelineEndpointConnections(request)`

- **OnSuccess**: <code>[ListPipelineEndpointConnectionsResponse](src/models/list-pipeline-endpoint-connections-response.ts)</code>
- **OnError**: throws <code>[Osis.ListPipelineEndpointConnectionsError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.listPipelineEndpointConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPipelineEndpointConnectionsResponse, Osis.ListPipelineEndpointConnectionsError&gt;</code>, with `result.value` of type <code>[ListPipelineEndpointConnectionsResponse](src/models/list-pipeline-endpoint-connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelineEndpoints(request?: Osis.ListPipelineEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListPipelineEndpointsResponse, Osis.ListPipelineEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all pipeline endpoints in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.listPipelineEndpoints();
  // TODO: Handle 'response' of type ListPipelineEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.ListPipelineEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.listPipelineEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPipelineEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of pipeline endpoints to return in the response. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListPipelineEndpoints operation returns a NextToken, you can include the returned NextToken in subsequent ListPipelineEndpoints operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.listPipelineEndpoints(request)`

- **OnSuccess**: <code>[ListPipelineEndpointsResponse](src/models/list-pipeline-endpoints-response.ts)</code>
- **OnError**: throws <code>[Osis.ListPipelineEndpointsError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.listPipelineEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPipelineEndpointsResponse, Osis.ListPipelineEndpointsError&gt;</code>, with `result.value` of type <code>[ListPipelineEndpointsResponse](src/models/list-pipeline-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelines(request?: Osis.ListPipelinesRequest, options?: RequestOptions): ApiPromise&lt;ListPipelinesResponse, Osis.ListPipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all OpenSearch Ingestion pipelines in the current Amazon Web Services account and Region. For more information, see Viewing Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.listPipelines();
  // TODO: Handle 'response' of type ListPipelinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.ListPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.listPipelines().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPipelinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListPipelines operation returns a nextToken, you can include the returned nextToken in subsequent ListPipelines operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.listPipelines(request)`

- **OnSuccess**: <code>[ListPipelinesResponse](src/models/list-pipelines-response.ts)</code>
- **OnError**: throws <code>[Osis.ListPipelinesError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.listPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPipelinesResponse, Osis.ListPipelinesError&gt;</code>, with `result.value` of type <code>[ListPipelinesResponse](src/models/list-pipelines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Osis.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;OsisListTagsForResourceResponse, Osis.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all resource tags associated with an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.listTagsForResource({ arn: "some example string" });
  // TODO: Handle 'response' of type OsisListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.listTagsForResource({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OsisListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the pipeline to retrieve tags for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.listTagsForResource(request)`

- **OnSuccess**: <code>[OsisListTagsForResourceResponse](src/models/osis-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Osis.ListTagsForResourceError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OsisListTagsForResourceResponse, Osis.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[OsisListTagsForResourceResponse](src/models/osis-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy(request: Osis.PutResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;PutResourcePolicyResponse, Osis.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a resource-based policy to an OpenSearch Ingestion resource. Resource-based policies grant permissions to principals to perform actions on the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.putResourcePolicy({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type PutResourcePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.putResourcePolicy({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutResourcePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource to attach the policy to. |
| <code>body?</code> | <code>[OsisResourcePolicy202211Request](src/models/osis-resource-policy202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.putResourcePolicy(request)`

- **OnSuccess**: <code>[PutResourcePolicyResponse](src/models/put-resource-policy-response.ts)</code>
- **OnError**: throws <code>[Osis.PutResourcePolicyError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutResourcePolicyResponse, Osis.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>[PutResourcePolicyResponse](src/models/put-resource-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokePipelineEndpointConnections(request?: Osis.RevokePipelineEndpointConnectionsRequest, options?: RequestOptions): ApiPromise&lt;RevokePipelineEndpointConnectionsResponse, Osis.RevokePipelineEndpointConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revokes pipeline endpoints from specified endpoint IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.revokePipelineEndpointConnections();
  // TODO: Handle 'response' of type RevokePipelineEndpointConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.RevokePipelineEndpointConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.revokePipelineEndpointConnections().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RevokePipelineEndpointConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OsisRevokePipelineEndpointConnections202211Request](src/models/osis-revoke-pipeline-endpoint-connections202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.revokePipelineEndpointConnections(request)`

- **OnSuccess**: <code>[RevokePipelineEndpointConnectionsResponse](src/models/revoke-pipeline-endpoint-connections-response.ts)</code>
- **OnError**: throws <code>[Osis.RevokePipelineEndpointConnectionsError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.revokePipelineEndpointConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RevokePipelineEndpointConnectionsResponse, Osis.RevokePipelineEndpointConnectionsError&gt;</code>, with `result.value` of type <code>[RevokePipelineEndpointConnectionsResponse](src/models/revoke-pipeline-endpoint-connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startPipeline(request: Osis.StartPipelineRequest, options?: RequestOptions): ApiPromise&lt;StartPipelineResponse, Osis.StartPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an OpenSearch Ingestion pipeline. For more information, see Starting an OpenSearch Ingestion pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.startPipeline({ pipelineName: "some example string" });
  // TODO: Handle 'response' of type StartPipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.StartPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.startPipeline({ pipelineName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartPipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline to start. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.startPipeline(request)`

- **OnSuccess**: <code>[StartPipelineResponse](src/models/start-pipeline-response.ts)</code>
- **OnError**: throws <code>[Osis.StartPipelineError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.startPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartPipelineResponse, Osis.StartPipelineError&gt;</code>, with `result.value` of type <code>[StartPipelineResponse](src/models/start-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopPipeline(request: Osis.StopPipelineRequest, options?: RequestOptions): ApiPromise&lt;StopPipelineResponse, Osis.StopPipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops an OpenSearch Ingestion pipeline. For more information, see Stopping an OpenSearch Ingestion pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.stopPipeline({ pipelineName: "some example string" });
  // TODO: Handle 'response' of type StopPipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.StopPipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.stopPipeline({ pipelineName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopPipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline to stop. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.stopPipeline(request)`

- **OnSuccess**: <code>[StopPipelineResponse](src/models/stop-pipeline-response.ts)</code>
- **OnError**: throws <code>[Osis.StopPipelineError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.stopPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopPipelineResponse, Osis.StopPipelineError&gt;</code>, with `result.value` of type <code>[StopPipelineResponse](src/models/stop-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource2(request: Osis.TagResource2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Osis.TagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.tagResource2({ arn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Osis.TagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.tagResource2({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the pipeline to tag. |
| <code>body?</code> | <code>[OsisTagResource202211Request](src/models/osis-tag-resource202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.tagResource2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Osis.TagResource2Error](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.tagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Osis.TagResource2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource2(request: Osis.UntagResource2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Osis.UntagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from an OpenSearch Ingestion pipeline. For more information, see Tagging Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.untagResource2({ arn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Osis.UntagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.untagResource2({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the pipeline to remove tags from. |
| <code>body?</code> | <code>[OsisUntagResource202211Request](src/models/osis-untag-resource202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.untagResource2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Osis.UntagResource2Error](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.untagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Osis.UntagResource2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePipeline(request: Osis.UpdatePipelineRequest, options?: RequestOptions): ApiPromise&lt;UpdatePipelineResponse, Osis.UpdatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an OpenSearch Ingestion pipeline. For more information, see Updating Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.updatePipeline({ pipelineName: "some example string" });
  // TODO: Handle 'response' of type UpdatePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.UpdatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.updatePipeline({ pipelineName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline to update. |
| <code>body?</code> | <code>[OsisUpdatePipeline202211Request](src/models/osis-update-pipeline202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.updatePipeline(request)`

- **OnSuccess**: <code>[UpdatePipelineResponse](src/models/update-pipeline-response.ts)</code>
- **OnError**: throws <code>[Osis.UpdatePipelineError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.updatePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePipelineResponse, Osis.UpdatePipelineError&gt;</code>, with `result.value` of type <code>[UpdatePipelineResponse](src/models/update-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validatePipeline(request?: Osis.ValidatePipelineRequest, options?: RequestOptions): ApiPromise&lt;ValidatePipelineResponse, Osis.ValidatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks whether an OpenSearch Ingestion pipeline configuration is valid prior to creation. For more information, see Creating Amazon OpenSearch Ingestion pipelines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.osis.validatePipeline();
  // TODO: Handle 'response' of type ValidatePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Osis.ValidatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.osis.validatePipeline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ValidatePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OsisValidatePipeline202211Request](src/models/osis-validate-pipeline202211-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.osis.validatePipeline(request)`

- **OnSuccess**: <code>[ValidatePipelineResponse](src/models/validate-pipeline-response.ts)</code>
- **OnError**: throws <code>[Osis.ValidatePipelineError](src/resources/osis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.osis.validatePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ValidatePipelineResponse, Osis.ValidatePipelineError&gt;</code>, with `result.value` of type <code>[ValidatePipelineResponse](src/models/validate-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Packages

> Source: [Packages](src/resources/packages.ts)

<details>
<summary><code>associatePackage(request: Packages.AssociatePackageRequest, options?: RequestOptions): ApiPromise&lt;AssociatePackageResponse, Packages.AssociatePackageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a package with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.associatePackage({
    packageId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type AssociatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.AssociatePackageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .associatePackage({ packageId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | Internal ID of the package to associate with a domain. Use DescribePackages to find this value. |
| <code>domainName</code> | <code>string</code> | Name of the domain to associate the package with. |
| <code>body?</code> | <code>[PackagesAssociate202111Request](src/models/packages-associate202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.associatePackage(request)`

- **OnSuccess**: <code>[AssociatePackageResponse](src/models/associate-package-response.ts)</code>
- **OnError**: throws <code>[Packages.AssociatePackageError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.associatePackage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociatePackageResponse, Packages.AssociatePackageError&gt;</code>, with `result.value` of type <code>[AssociatePackageResponse](src/models/associate-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associatePackageAmazonOpenSearchServicePackagesApi(request: Packages.AssociatePackageAmazonOpenSearchServicePackagesApiRequest, options?: RequestOptions): ApiPromise&lt;AssociatePackageResponse, Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a package with an Amazon ES domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.associatePackageAmazonOpenSearchServicePackagesApi({
    packageId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type AssociatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .associatePackageAmazonOpenSearchServicePackagesApi({
    packageId: "some example string",
    domainName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | Internal ID of the package that you want to associate with a domain. Use DescribePackages to find this value. |
| <code>domainName</code> | <code>string</code> | Name of the domain that you want to associate the package with. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.associatePackageAmazonOpenSearchServicePackagesApi(request)`

- **OnSuccess**: <code>[AssociatePackageResponse](src/models/associate-package-response.ts)</code>
- **OnError**: throws <code>[Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.associatePackageAmazonOpenSearchServicePackagesApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociatePackageResponse, Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError&gt;</code>, with `result.value` of type <code>[AssociatePackageResponse](src/models/associate-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associatePackages(request?: Packages.AssociatePackagesRequest, options?: RequestOptions): ApiPromise&lt;AssociatePackagesResponse, Packages.AssociatePackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Operation in the Amazon OpenSearch Service API for associating multiple packages with a domain simultaneously.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.associatePackages();
  // TODO: Handle 'response' of type AssociatePackagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.AssociatePackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.associatePackages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociatePackagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PackagesAssociateMultiple202111Request](src/models/packages-associate-multiple202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.associatePackages(request)`

- **OnSuccess**: <code>[AssociatePackagesResponse](src/models/associate-packages-response.ts)</code>
- **OnError**: throws <code>[Packages.AssociatePackagesError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.associatePackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociatePackagesResponse, Packages.AssociatePackagesError&gt;</code>, with `result.value` of type <code>[AssociatePackagesResponse](src/models/associate-packages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPackage(request?: Packages.CreatePackageRequest, options?: RequestOptions): ApiPromise&lt;CreatePackageResponse, Packages.CreatePackageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.createPackage();
  // TODO: Handle 'response' of type CreatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.CreatePackageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.createPackage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Packages202111Request](src/models/packages202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.createPackage(request)`

- **OnSuccess**: <code>[CreatePackageResponse](src/models/create-package-response.ts)</code>
- **OnError**: throws <code>[Packages.CreatePackageError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.createPackage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePackageResponse, Packages.CreatePackageError&gt;</code>, with `result.value` of type <code>[CreatePackageResponse](src/models/create-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPackage1(request?: Packages.CreatePackage1Request, options?: RequestOptions): ApiPromise&lt;CreatePackageResponse, Packages.CreatePackage1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a package for use with Amazon ES domains.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.createPackage1();
  // TODO: Handle 'response' of type CreatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.CreatePackage1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.createPackage1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Packages201511Request](src/models/packages201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.createPackage1(request)`

- **OnSuccess**: <code>[CreatePackageResponse](src/models/create-package-response.ts)</code>
- **OnError**: throws <code>[Packages.CreatePackage1Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.createPackage1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePackageResponse, Packages.CreatePackage1Error&gt;</code>, with `result.value` of type <code>[CreatePackageResponse](src/models/create-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePackage(request: Packages.DeletePackageRequest, options?: RequestOptions): ApiPromise&lt;DeletePackageResponse, Packages.DeletePackageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon OpenSearch Service package. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.deletePackage({ packageId: "some example string" });
  // TODO: Handle 'response' of type DeletePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.DeletePackageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.deletePackage({ packageId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | The internal ID of the package you want to delete. Use DescribePackages to find this value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.deletePackage(request)`

- **OnSuccess**: <code>[DeletePackageResponse](src/models/delete-package-response.ts)</code>
- **OnError**: throws <code>[Packages.DeletePackageError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.deletePackage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePackageResponse, Packages.DeletePackageError&gt;</code>, with `result.value` of type <code>[DeletePackageResponse](src/models/delete-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePackage1(request: Packages.DeletePackage1Request, options?: RequestOptions): ApiPromise&lt;DeletePackageResponse, Packages.DeletePackage1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the package.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.deletePackage1({ packageId: "some example string" });
  // TODO: Handle 'response' of type DeletePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.DeletePackage1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.deletePackage1({ packageId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | Internal ID of the package that you want to delete. Use DescribePackages to find this value. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.deletePackage1(request)`

- **OnSuccess**: <code>[DeletePackageResponse](src/models/delete-package-response.ts)</code>
- **OnError**: throws <code>[Packages.DeletePackage1Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.deletePackage1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePackageResponse, Packages.DeletePackage1Error&gt;</code>, with `result.value` of type <code>[DeletePackageResponse](src/models/delete-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePackages(request?: Packages.DescribePackagesRequest, options?: RequestOptions): ApiPromise&lt;DescribePackagesResponse, Packages.DescribePackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes all packages available to OpenSearch Service. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.describePackages();
  // TODO: Handle 'response' of type DescribePackagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.DescribePackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.describePackages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribePackagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PackagesDescribe202111Request](src/models/packages-describe202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.describePackages(request)`

- **OnSuccess**: <code>[DescribePackagesResponse](src/models/describe-packages-response.ts)</code>
- **OnError**: throws <code>[Packages.DescribePackagesError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.describePackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribePackagesResponse, Packages.DescribePackagesError&gt;</code>, with `result.value` of type <code>[DescribePackagesResponse](src/models/describe-packages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePackages1(request?: Packages.DescribePackages1Request, options?: RequestOptions): ApiPromise&lt;EsDescribePackagesResponse, Packages.DescribePackages1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.describePackages1();
  // TODO: Handle 'response' of type EsDescribePackagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.DescribePackages1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.describePackages1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsDescribePackagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PackagesDescribe201511Request](src/models/packages-describe201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.describePackages1(request)`

- **OnSuccess**: <code>[EsDescribePackagesResponse](src/models/es-describe-packages-response.ts)</code>
- **OnError**: throws <code>[Packages.DescribePackages1Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.describePackages1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsDescribePackagesResponse, Packages.DescribePackages1Error&gt;</code>, with `result.value` of type <code>[EsDescribePackagesResponse](src/models/es-describe-packages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>dissociatePackage(request: Packages.DissociatePackageRequest, options?: RequestOptions): ApiPromise&lt;DissociatePackageResponse, Packages.DissociatePackageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a package from the specified Amazon OpenSearch Service domain. The package can't be in use with any OpenSearch index for the dissociation to succeed. The package is still available in OpenSearch Service for association later. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.dissociatePackage({
    packageId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type DissociatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.DissociatePackageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .dissociatePackage({ packageId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DissociatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | Internal ID of the package to dissociate from the domain. Use ListPackagesForDomain to find this value. |
| <code>domainName</code> | <code>string</code> | Name of the domain to dissociate the package from. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.dissociatePackage(request)`

- **OnSuccess**: <code>[DissociatePackageResponse](src/models/dissociate-package-response.ts)</code>
- **OnError**: throws <code>[Packages.DissociatePackageError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.dissociatePackage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DissociatePackageResponse, Packages.DissociatePackageError&gt;</code>, with `result.value` of type <code>[DissociatePackageResponse](src/models/dissociate-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>dissociatePackage1(request: Packages.DissociatePackage1Request, options?: RequestOptions): ApiPromise&lt;DissociatePackageResponse, Packages.DissociatePackage1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Dissociates a package from the Amazon ES domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.dissociatePackage1({
    packageId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type DissociatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.DissociatePackage1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .dissociatePackage1({ packageId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DissociatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | Internal ID of the package that you want to associate with a domain. Use DescribePackages to find this value. |
| <code>domainName</code> | <code>string</code> | Name of the domain that you want to associate the package with. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.dissociatePackage1(request)`

- **OnSuccess**: <code>[DissociatePackageResponse](src/models/dissociate-package-response.ts)</code>
- **OnError**: throws <code>[Packages.DissociatePackage1Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.dissociatePackage1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DissociatePackageResponse, Packages.DissociatePackage1Error&gt;</code>, with `result.value` of type <code>[DissociatePackageResponse](src/models/dissociate-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>dissociatePackages(request?: Packages.DissociatePackagesRequest, options?: RequestOptions): ApiPromise&lt;DissociatePackagesResponse, Packages.DissociatePackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Dissociates multiple packages from a domain simultaneously.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.dissociatePackages();
  // TODO: Handle 'response' of type DissociatePackagesResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.DissociatePackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.dissociatePackages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DissociatePackagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PackagesDissociateMultiple202111Request](src/models/packages-dissociate-multiple202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.dissociatePackages(request)`

- **OnSuccess**: <code>[DissociatePackagesResponse](src/models/dissociate-packages-response.ts)</code>
- **OnError**: throws <code>[Packages.DissociatePackagesError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.dissociatePackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DissociatePackagesResponse, Packages.DissociatePackagesError&gt;</code>, with `result.value` of type <code>[DissociatePackagesResponse](src/models/dissociate-packages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPackageVersionHistory12(request: Packages.GetPackageVersionHistory12Request, options?: RequestOptions): ApiPromise&lt;EsGetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory12Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of versions of the package, along with their creation time and commit message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.getPackageVersionHistory12({ packageId: "some example string" });
  // TODO: Handle 'response' of type EsGetPackageVersionHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.GetPackageVersionHistory12Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .getPackageVersionHistory12({ packageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsGetPackageVersionHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | Returns an audit history of versions of the package. |
| <code>maxResults?</code> | <code>number</code> | Limits results to a maximum number of versions. |
| <code>nextToken?</code> | <code>string</code> | Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.getPackageVersionHistory12(request)`

- **OnSuccess**: <code>[EsGetPackageVersionHistoryResponse](src/models/es-get-package-version-history-response.ts)</code>
- **OnError**: throws <code>[Packages.GetPackageVersionHistory12Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.getPackageVersionHistory12(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsGetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory12Error&gt;</code>, with `result.value` of type <code>[EsGetPackageVersionHistoryResponse](src/models/es-get-package-version-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPackageVersionHistory2(request: Packages.GetPackageVersionHistory2Request, options?: RequestOptions): ApiPromise&lt;GetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of Amazon OpenSearch Service package versions, along with their creation time, commit message, and plugin properties (if the package is a zip plugin package). For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.getPackageVersionHistory2({ packageId: "some example string" });
  // TODO: Handle 'response' of type GetPackageVersionHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.GetPackageVersionHistory2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .getPackageVersionHistory2({ packageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPackageVersionHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | The unique identifier of the package. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial GetPackageVersionHistory operation returns a nextToken, you can include the returned nextToken in subsequent GetPackageVersionHistory operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.getPackageVersionHistory2(request)`

- **OnSuccess**: <code>[GetPackageVersionHistoryResponse](src/models/get-package-version-history-response.ts)</code>
- **OnError**: throws <code>[Packages.GetPackageVersionHistory2Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.getPackageVersionHistory2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory2Error&gt;</code>, with `result.value` of type <code>[GetPackageVersionHistoryResponse](src/models/get-package-version-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainsForPackage12(request: Packages.ListDomainsForPackage12Request, options?: RequestOptions): ApiPromise&lt;EsListDomainsForPackageResponse, Packages.ListDomainsForPackage12Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all Amazon ES domains associated with the package.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.listDomainsForPackage12({ packageId: "some example string" });
  // TODO: Handle 'response' of type EsListDomainsForPackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.ListDomainsForPackage12Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .listDomainsForPackage12({ packageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListDomainsForPackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | The package for which to list domains. |
| <code>maxResults?</code> | <code>number</code> | Limits results to a maximum number of domains. |
| <code>nextToken?</code> | <code>string</code> | Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.listDomainsForPackage12(request)`

- **OnSuccess**: <code>[EsListDomainsForPackageResponse](src/models/es-list-domains-for-package-response.ts)</code>
- **OnError**: throws <code>[Packages.ListDomainsForPackage12Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.listDomainsForPackage12(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListDomainsForPackageResponse, Packages.ListDomainsForPackage12Error&gt;</code>, with `result.value` of type <code>[EsListDomainsForPackageResponse](src/models/es-list-domains-for-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainsForPackage2(request: Packages.ListDomainsForPackage2Request, options?: RequestOptions): ApiPromise&lt;ListDomainsForPackageResponse, Packages.ListDomainsForPackage2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all Amazon OpenSearch Service domains associated with a given package. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.listDomainsForPackage2({ packageId: "some example string" });
  // TODO: Handle 'response' of type ListDomainsForPackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.ListDomainsForPackage2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .listDomainsForPackage2({ packageId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainsForPackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>packageId</code> | <code>string</code> | The unique identifier of the package for which to list associated domains. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListDomainsForPackage operation returns a nextToken, you can include the returned nextToken in subsequent ListDomainsForPackage operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.listDomainsForPackage2(request)`

- **OnSuccess**: <code>[ListDomainsForPackageResponse](src/models/list-domains-for-package-response.ts)</code>
- **OnError**: throws <code>[Packages.ListDomainsForPackage2Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.listDomainsForPackage2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainsForPackageResponse, Packages.ListDomainsForPackage2Error&gt;</code>, with `result.value` of type <code>[ListDomainsForPackageResponse](src/models/list-domains-for-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPackagesForDomain12(request: Packages.ListPackagesForDomain12Request, options?: RequestOptions): ApiPromise&lt;EsListPackagesForDomainResponse, Packages.ListPackagesForDomain12Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all packages associated with the Amazon ES domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.listPackagesForDomain12({ domainName: "some example string" });
  // TODO: Handle 'response' of type EsListPackagesForDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.ListPackagesForDomain12Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .listPackagesForDomain12({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListPackagesForDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain for which you want to list associated packages. |
| <code>maxResults?</code> | <code>number</code> | Limits results to a maximum number of packages. |
| <code>nextToken?</code> | <code>string</code> | Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.listPackagesForDomain12(request)`

- **OnSuccess**: <code>[EsListPackagesForDomainResponse](src/models/es-list-packages-for-domain-response.ts)</code>
- **OnError**: throws <code>[Packages.ListPackagesForDomain12Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.listPackagesForDomain12(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListPackagesForDomainResponse, Packages.ListPackagesForDomain12Error&gt;</code>, with `result.value` of type <code>[EsListPackagesForDomainResponse](src/models/es-list-packages-for-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPackagesForDomain2(request: Packages.ListPackagesForDomain2Request, options?: RequestOptions): ApiPromise&lt;ListPackagesForDomainResponse, Packages.ListPackagesForDomain2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all packages associated with an Amazon OpenSearch Service domain. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.listPackagesForDomain2({ domainName: "some example string" });
  // TODO: Handle 'response' of type ListPackagesForDomainResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.ListPackagesForDomain2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages
  .listPackagesForDomain2({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPackagesForDomainResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | The name of the domain for which you want to list associated packages. |
| <code>maxResults?</code> | <code>number</code> | An optional parameter that specifies the maximum number of results to return. You can use nextToken to get the next page of results. |
| <code>nextToken?</code> | <code>string</code> | If your initial ListPackagesForDomain operation returns a nextToken, you can include the returned nextToken in subsequent ListPackagesForDomain operations, which returns results in the next page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.listPackagesForDomain2(request)`

- **OnSuccess**: <code>[ListPackagesForDomainResponse](src/models/list-packages-for-domain-response.ts)</code>
- **OnError**: throws <code>[Packages.ListPackagesForDomain2Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.listPackagesForDomain2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPackagesForDomainResponse, Packages.ListPackagesForDomain2Error&gt;</code>, with `result.value` of type <code>[ListPackagesForDomainResponse](src/models/list-packages-for-domain-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePackage(request?: Packages.UpdatePackageRequest, options?: RequestOptions): ApiPromise&lt;UpdatePackageResponse, Packages.UpdatePackageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a package for use with Amazon OpenSearch Service domains. For more information, see Custom packages for Amazon OpenSearch Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.updatePackage();
  // TODO: Handle 'response' of type UpdatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.UpdatePackageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.updatePackage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PackagesUpdate202111Request](src/models/packages-update202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.updatePackage(request)`

- **OnSuccess**: <code>[UpdatePackageResponse](src/models/update-package-response.ts)</code>
- **OnError**: throws <code>[Packages.UpdatePackageError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.updatePackage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePackageResponse, Packages.UpdatePackageError&gt;</code>, with `result.value` of type <code>[UpdatePackageResponse](src/models/update-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePackage1(request?: Packages.UpdatePackage1Request, options?: RequestOptions): ApiPromise&lt;UpdatePackageResponse, Packages.UpdatePackage1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a package for use with Amazon ES domains.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.updatePackage1();
  // TODO: Handle 'response' of type UpdatePackageResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.UpdatePackage1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.updatePackage1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePackageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PackagesUpdate201511Request](src/models/packages-update201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.updatePackage1(request)`

- **OnSuccess**: <code>[UpdatePackageResponse](src/models/update-package-response.ts)</code>
- **OnError**: throws <code>[Packages.UpdatePackage1Error](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.updatePackage1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePackageResponse, Packages.UpdatePackage1Error&gt;</code>, with `result.value` of type <code>[UpdatePackageResponse](src/models/update-package-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePackageScope(request?: Packages.UpdatePackageScopeRequest, options?: RequestOptions): ApiPromise&lt;UpdatePackageScopeResponse, Packages.UpdatePackageScopeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the scope of a package. Scope of the package defines users who can view and associate a package.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.packages.updatePackageScope();
  // TODO: Handle 'response' of type UpdatePackageScopeResponse
} catch (err) {
  // TODO: Handle 'err' of type Packages.UpdatePackageScopeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.packages.updatePackageScope().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePackageScopeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PackagesUpdateScope202111Request](src/models/packages-update-scope202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.packages.updatePackageScope(request)`

- **OnSuccess**: <code>[UpdatePackageScopeResponse](src/models/update-package-scope-response.ts)</code>
- **OnError**: throws <code>[Packages.UpdatePackageScopeError](src/resources/packages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.packages.updatePackageScope(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePackageScopeResponse, Packages.UpdatePackageScopeError&gt;</code>, with `result.value` of type <code>[UpdatePackageScopeResponse](src/models/update-package-scope-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Replication

> Source: [Replication](src/resources/replication.ts)

<details>
<summary><code>addReplicationPeer(request: Replication.AddReplicationPeerRequest, options?: RequestOptions): ApiPromise&lt;AddReplicationPeerResponse, Replication.AddReplicationPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts replicating a domain to a peer domain in another AWS Region. A domain can have one peer. The domain you call becomes the primary and the peer becomes the secondary, which receives a copy of the primary's indexes and serves read requests. Replication is established asynchronously. Use the DescribeDomainReplication operation to check whether the relationship has reached the ACTIVE state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.addReplicationPeer({ domainName: "some example string" });
  // TODO: Handle 'response' of type AddReplicationPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type Replication.AddReplicationPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication
  .addReplicationPeer({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddReplicationPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>body?</code> | <code>[OpensearchDomainReplicationAddPeer202111Request](src/models/opensearch-domain-replication-add-peer202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.addReplicationPeer(request)`

- **OnSuccess**: <code>[AddReplicationPeerResponse](src/models/add-replication-peer-response.ts)</code>
- **OnError**: throws <code>[Replication.AddReplicationPeerError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.addReplicationPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddReplicationPeerResponse, Replication.AddReplicationPeerError&gt;</code>, with `result.value` of type <code>[AddReplicationPeerResponse](src/models/add-replication-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainReplication(request: Replication.DescribeDomainReplicationRequest, options?: RequestOptions): ApiPromise&lt;DescribeDomainReplicationResponse, Replication.DescribeDomainReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the replication arrangement that a domain participates in, including the domain's role and the state of its relationship with each peer. A domain that is not replicating is returned with an empty Peers list and no Role. Returns ResourceNotFoundException if the domain does not exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.describeDomainReplication({ domainName: "some example string" });
  // TODO: Handle 'response' of type DescribeDomainReplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Replication.DescribeDomainReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication
  .describeDomainReplication({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDomainReplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.describeDomainReplication(request)`

- **OnSuccess**: <code>[DescribeDomainReplicationResponse](src/models/describe-domain-replication-response.ts)</code>
- **OnError**: throws <code>[Replication.DescribeDomainReplicationError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.describeDomainReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDomainReplicationResponse, Replication.DescribeDomainReplicationError&gt;</code>, with `result.value` of type <code>[DescribeDomainReplicationResponse](src/models/describe-domain-replication-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>failoverReplication(request: Replication.FailoverReplicationRequest, options?: RequestOptions): ApiPromise&lt;FailoverReplicationResponse, Replication.FailoverReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Promotes a secondary domain to primary without coordinating with the current primary. Use this operation when the primary is unreachable and you cannot wait for it to recover. Writes that had not yet replicated when the primary became unreachable are lost. You must set AllowDataLoss to acknowledge this. To promote a domain without losing writes, use the SwitchoverReplication operation instead. Call this operation in the Region of the domain you want to promote.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.failoverReplication({ domainName: "some example string" });
  // TODO: Handle 'response' of type FailoverReplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Replication.FailoverReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication
  .failoverReplication({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FailoverReplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>body?</code> | <code>[OpensearchDomainReplicationFailover202111Request](src/models/opensearch-domain-replication-failover202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.failoverReplication(request)`

- **OnSuccess**: <code>[FailoverReplicationResponse](src/models/failover-replication-response.ts)</code>
- **OnError**: throws <code>[Replication.FailoverReplicationError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.failoverReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FailoverReplicationResponse, Replication.FailoverReplicationError&gt;</code>, with `result.value` of type <code>[FailoverReplicationResponse](src/models/failover-replication-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeReplicationPeer(request: Replication.RemoveReplicationPeerRequest, options?: RequestOptions): ApiPromise&lt;RemoveReplicationPeerResponse, Replication.RemoveReplicationPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops replicating a domain to its peer. Replication ends for both domains, and each domain keeps the data it holds at that point. Neither domain is deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.removeReplicationPeer({ domainName: "some example string" });
  // TODO: Handle 'response' of type RemoveReplicationPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type Replication.RemoveReplicationPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication
  .removeReplicationPeer({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveReplicationPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>body?</code> | <code>[OpensearchDomainReplicationRemovePeer202111Request](src/models/opensearch-domain-replication-remove-peer202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.removeReplicationPeer(request)`

- **OnSuccess**: <code>[RemoveReplicationPeerResponse](src/models/remove-replication-peer-response.ts)</code>
- **OnError**: throws <code>[Replication.RemoveReplicationPeerError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.removeReplicationPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveReplicationPeerResponse, Replication.RemoveReplicationPeerError&gt;</code>, with `result.value` of type <code>[RemoveReplicationPeerResponse](src/models/remove-replication-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>switchoverReplication(request: Replication.SwitchoverReplicationRequest, options?: RequestOptions): ApiPromise&lt;SwitchoverReplicationResponse, Replication.SwitchoverReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Promotes a secondary domain to primary, coordinating with the current primary so that no writes are lost. Use this operation for planned role changes, such as testing your recovery procedure or moving write traffic to another Region. Call this operation in the Region of the domain you want to promote. If the current primary is unreachable, use the FailoverReplication operation instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.replication.switchoverReplication({ domainName: "some example string" });
  // TODO: Handle 'response' of type SwitchoverReplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Replication.SwitchoverReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replication
  .switchoverReplication({ domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SwitchoverReplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>domainName</code> | <code>string</code> | - |
| <code>body?</code> | <code>[OpensearchDomainReplicationSwitchover202111Request](src/models/opensearch-domain-replication-switchover202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replication.switchoverReplication(request)`

- **OnSuccess**: <code>[SwitchoverReplicationResponse](src/models/switchover-replication-response.ts)</code>
- **OnError**: throws <code>[Replication.SwitchoverReplicationError](src/resources/replication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replication.switchoverReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SwitchoverReplicationResponse, Replication.SwitchoverReplicationError&gt;</code>, with `result.value` of type <code>[SwitchoverReplicationResponse](src/models/switchover-replication-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SecurityConfig

> Source: [SecurityConfig](src/resources/security-config.ts)

<details>
<summary><code>createSecurityConfig(request: SecurityConfig.CreateSecurityConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfig.CreateSecurityConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfig.createSecurityConfig({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceSecurityConfigApi.OpenSearchServerlessCreateSecurityConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfig.CreateSecurityConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfig
  .createSecurityConfig({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceSecurityConfigApi.OpenSearchServerlessCreateSecurityConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceSecurityConfigApi](src/models/xamz-target-amazon-open-search-service-security-config-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfig.createSecurityConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfig.CreateSecurityConfigError](src/resources/security-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfig.createSecurityConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfig.CreateSecurityConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSecurityConfig(request: SecurityConfig.DeleteSecurityConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfig.DeleteSecurityConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfig.deleteSecurityConfig({
    xAmzTarget: XAmzTargetDeleteSecurityConfig.OpenSearchServerlessDeleteSecurityConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfig.DeleteSecurityConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfig
  .deleteSecurityConfig({
    xAmzTarget: XAmzTargetDeleteSecurityConfig.OpenSearchServerlessDeleteSecurityConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSecurityConfig](src/models/xamz-target-delete-security-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfig.deleteSecurityConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfig.DeleteSecurityConfigError](src/resources/security-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfig.deleteSecurityConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfig.DeleteSecurityConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSecurityConfig(request: SecurityConfig.GetSecurityConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfig.GetSecurityConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an OpenSearch Serverless security configuration. For more information, see SAML authentication for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfig.getSecurityConfig({
    xAmzTarget: XAmzTargetGetSecurityConfig.OpenSearchServerlessGetSecurityConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfig.GetSecurityConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfig
  .getSecurityConfig({ xAmzTarget: XAmzTargetGetSecurityConfig.OpenSearchServerlessGetSecurityConfig })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSecurityConfig](src/models/xamz-target-get-security-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfig.getSecurityConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfig.GetSecurityConfigError](src/resources/security-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfig.getSecurityConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfig.GetSecurityConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSecurityConfigs(request: SecurityConfig.ListSecurityConfigsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfig.ListSecurityConfigsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about configured OpenSearch Serverless security configurations. For more information, see SAML authentication for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfig.listSecurityConfigs({
    xAmzTarget: XAmzTargetListSecurityConfigs.OpenSearchServerlessListSecurityConfigs,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfig.ListSecurityConfigsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfig
  .listSecurityConfigs({ xAmzTarget: XAmzTargetListSecurityConfigs.OpenSearchServerlessListSecurityConfigs })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSecurityConfigs](src/models/xamz-target-list-security-configs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfig.listSecurityConfigs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfig.ListSecurityConfigsError](src/resources/security-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfig.listSecurityConfigs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfig.ListSecurityConfigsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSecurityConfig(request: SecurityConfig.UpdateSecurityConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfig.UpdateSecurityConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfig.updateSecurityConfig({
    xAmzTarget: XAmzTargetUpdateSecurityConfig.OpenSearchServerlessUpdateSecurityConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfig.UpdateSecurityConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfig
  .updateSecurityConfig({
    xAmzTarget: XAmzTargetUpdateSecurityConfig.OpenSearchServerlessUpdateSecurityConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSecurityConfig](src/models/xamz-target-update-security-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfig.updateSecurityConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfig.UpdateSecurityConfigError](src/resources/security-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfig.updateSecurityConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfig.UpdateSecurityConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SecurityPolicy

> Source: [SecurityPolicy](src/resources/security-policy.ts)

<details>
<summary><code>createSecurityPolicy(request: SecurityPolicy.CreateSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityPolicy.CreateSecurityPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a security policy to be used by one or more OpenSearch Serverless collections. Security policies provide access to a collection and its OpenSearch Dashboards endpoint from public networks or specific VPC endpoints. They also allow you to secure a collection with a KMS encryption key. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityPolicy.createSecurityPolicy({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi.OpenSearchServerlessCreateSecurityPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityPolicy.CreateSecurityPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityPolicy
  .createSecurityPolicy({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi.OpenSearchServerlessCreateSecurityPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi](src/models/xamz-target-amazon-open-search-service-security-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityPolicy.createSecurityPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityPolicy.CreateSecurityPolicyError](src/resources/security-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityPolicy.createSecurityPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityPolicy.CreateSecurityPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSecurityPolicy(request: SecurityPolicy.DeleteSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityPolicy.DeleteSecurityPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an OpenSearch Serverless security policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityPolicy.deleteSecurityPolicy({
    xAmzTarget: XAmzTargetDeleteSecurityPolicy.OpenSearchServerlessDeleteSecurityPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityPolicy.DeleteSecurityPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityPolicy
  .deleteSecurityPolicy({
    xAmzTarget: XAmzTargetDeleteSecurityPolicy.OpenSearchServerlessDeleteSecurityPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSecurityPolicy](src/models/xamz-target-delete-security-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityPolicy.deleteSecurityPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityPolicy.DeleteSecurityPolicyError](src/resources/security-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityPolicy.deleteSecurityPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityPolicy.DeleteSecurityPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSecurityPolicy(request: SecurityPolicy.GetSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityPolicy.GetSecurityPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a configured OpenSearch Serverless security policy. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityPolicy.getSecurityPolicy({
    xAmzTarget: XAmzTargetGetSecurityPolicy.OpenSearchServerlessGetSecurityPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityPolicy.GetSecurityPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityPolicy
  .getSecurityPolicy({ xAmzTarget: XAmzTargetGetSecurityPolicy.OpenSearchServerlessGetSecurityPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSecurityPolicy](src/models/xamz-target-get-security-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityPolicy.getSecurityPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityPolicy.GetSecurityPolicyError](src/resources/security-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityPolicy.getSecurityPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityPolicy.GetSecurityPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSecurityPolicies(request: SecurityPolicy.ListSecurityPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityPolicy.ListSecurityPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about configured OpenSearch Serverless security policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityPolicy.listSecurityPolicies({
    xAmzTarget: XAmzTargetListSecurityPolicies.OpenSearchServerlessListSecurityPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityPolicy.ListSecurityPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityPolicy
  .listSecurityPolicies({
    xAmzTarget: XAmzTargetListSecurityPolicies.OpenSearchServerlessListSecurityPolicies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSecurityPolicies](src/models/xamz-target-list-security-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityPolicy.listSecurityPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityPolicy.ListSecurityPoliciesError](src/resources/security-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityPolicy.listSecurityPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityPolicy.ListSecurityPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSecurityPolicy(request: SecurityPolicy.UpdateSecurityPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SecurityPolicy.UpdateSecurityPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an OpenSearch Serverless security policy. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityPolicy.updateSecurityPolicy({
    xAmzTarget: XAmzTargetUpdateSecurityPolicy.OpenSearchServerlessUpdateSecurityPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityPolicy.UpdateSecurityPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityPolicy
  .updateSecurityPolicy({
    xAmzTarget: XAmzTargetUpdateSecurityPolicy.OpenSearchServerlessUpdateSecurityPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSecurityPolicy](src/models/xamz-target-update-security-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityPolicy.updateSecurityPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityPolicy.UpdateSecurityPolicyError](src/resources/security-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityPolicy.updateSecurityPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityPolicy.UpdateSecurityPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>addTags(request?: Tags.AddTagsRequest, options?: RequestOptions): ApiPromise&lt;string, Tags.AddTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches tags to an existing Amazon OpenSearch Service domain, data source, or application. Tags are a set of case-sensitive key-value pairs. A domain, data source, or application can have up to 10 tags. For more information, see Tagging Amazon OpenSearch Service resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.addTags();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.AddTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.addTags().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Tags202111Request](src/models/tags202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.addTags(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.AddTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.addTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.AddTagsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addTags1(request?: Tags.AddTags1Request, options?: RequestOptions): ApiPromise&lt;string, Tags.AddTags1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See Tagging Amazon Elasticsearch Service Domains for more information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.addTags1();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.AddTags1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.addTags1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Tags201511Request](src/models/tags201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.addTags1(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.AddTags1Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.addTags1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.AddTags1Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTags(request: Tags.ListTagsRequest, options?: RequestOptions): ApiPromise&lt;ListTagsResponse, Tags.ListTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all resource tags for an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTags({ arn: "some example string" });
  // TODO: Handle 'response' of type ListTagsResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTags({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | Amazon Resource Name (ARN) for the domain, data source, or application to view tags for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTags(request)`

- **OnSuccess**: <code>[ListTagsResponse](src/models/list-tags-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsResponse, Tags.ListTagsError&gt;</code>, with `result.value` of type <code>[ListTagsResponse](src/models/list-tags-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTags1(request: Tags.ListTags1Request, options?: RequestOptions): ApiPromise&lt;EsListTagsResponse, Tags.ListTags1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all tags for the given Elasticsearch domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTags1({ arn: "some example string" });
  // TODO: Handle 'response' of type EsListTagsResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTags1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTags1({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EsListTagsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | Specify the ARN for the Elasticsearch domain to which the tags are attached that you want to view. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTags1(request)`

- **OnSuccess**: <code>[EsListTagsResponse](src/models/es-list-tags-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTags1Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTags1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EsListTagsResponse, Tags.ListTags1Error&gt;</code>, with `result.value` of type <code>[EsListTagsResponse](src/models/es-list-tags-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource2(request: Tags.ListTagsForResource2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsForResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the tags for an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsForResource2({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceTagsApi.OpenSearchServerlessListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResource2({
    xAmzTarget: XAmzTargetAmazonOpenSearchServiceTagsApi.OpenSearchServerlessListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonOpenSearchServiceTagsApi](src/models/xamz-target-amazon-open-search-service-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsForResource2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsForResource2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TagsRemoval

> Source: [TagsRemoval](src/resources/tags-removal.ts)

<details>
<summary><code>removeTags(request?: TagsRemoval.RemoveTagsRequest, options?: RequestOptions): ApiPromise&lt;string, TagsRemoval.RemoveTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified set of tags from an Amazon OpenSearch Service domain, data source, or application. For more information, see Tagging Amazon OpenSearch Service resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsRemoval.removeTags();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TagsRemoval.RemoveTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsRemoval.removeTags().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagsRemoval202111Request](src/models/tags-removal202111-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsRemoval.removeTags(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TagsRemoval.RemoveTagsError](src/resources/tags-removal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsRemoval.removeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TagsRemoval.RemoveTagsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTags1(request?: TagsRemoval.RemoveTags1Request, options?: RequestOptions): ApiPromise&lt;string, TagsRemoval.RemoveTags1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified set of tags from the specified Elasticsearch domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tagsRemoval.removeTags1();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TagsRemoval.RemoveTags1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagsRemoval.removeTags1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagsRemoval201511Request](src/models/tags-removal201511-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagsRemoval.removeTags1(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TagsRemoval.RemoveTags1Error](src/resources/tags-removal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagsRemoval.removeTags1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TagsRemoval.RemoveTags1Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOpensearchError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>


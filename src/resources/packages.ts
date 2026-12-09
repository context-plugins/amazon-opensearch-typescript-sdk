import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  associatePackageResponseSchema,
  type AssociatePackageResponse,
} from "../models/associate-package-response.js";
import {
  associatePackagesResponseSchema,
  type AssociatePackagesResponse,
} from "../models/associate-packages-response.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createPackageResponseSchema,
  type CreatePackageResponse,
} from "../models/create-package-response.js";
import {
  deletePackageResponseSchema,
  type DeletePackageResponse,
} from "../models/delete-package-response.js";
import {
  describePackagesResponseSchema,
  type DescribePackagesResponse,
} from "../models/describe-packages-response.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  dissociatePackageResponseSchema,
  type DissociatePackageResponse,
} from "../models/dissociate-package-response.js";
import {
  dissociatePackagesResponseSchema,
  type DissociatePackagesResponse,
} from "../models/dissociate-packages-response.js";
import {
  esDescribePackagesResponseSchema,
  type EsDescribePackagesResponse,
} from "../models/es-describe-packages-response.js";
import {
  esGetPackageVersionHistoryResponseSchema,
  type EsGetPackageVersionHistoryResponse,
} from "../models/es-get-package-version-history-response.js";
import {
  esListDomainsForPackageResponseSchema,
  type EsListDomainsForPackageResponse,
} from "../models/es-list-domains-for-package-response.js";
import {
  esListPackagesForDomainResponseSchema,
  type EsListPackagesForDomainResponse,
} from "../models/es-list-packages-for-domain-response.js";
import {
  getPackageVersionHistoryResponseSchema,
  type GetPackageVersionHistoryResponse,
} from "../models/get-package-version-history-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import { invalidTypeExceptionSchema, type InvalidTypeException } from "../models/invalid-type-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listDomainsForPackageResponseSchema,
  type ListDomainsForPackageResponse,
} from "../models/list-domains-for-package-response.js";
import {
  listPackagesForDomainResponseSchema,
  type ListPackagesForDomainResponse,
} from "../models/list-packages-for-domain-response.js";
import {
  packagesAssociateMultiple202111RequestSchema,
  type PackagesAssociateMultiple202111Request,
} from "../models/packages-associate-multiple202111-request.js";
import {
  packagesAssociate202111RequestSchema,
  type PackagesAssociate202111Request,
} from "../models/packages-associate202111-request.js";
import {
  packagesDescribe201511RequestSchema,
  type PackagesDescribe201511Request,
} from "../models/packages-describe201511-request.js";
import {
  packagesDescribe202111RequestSchema,
  type PackagesDescribe202111Request,
} from "../models/packages-describe202111-request.js";
import {
  packagesDissociateMultiple202111RequestSchema,
  type PackagesDissociateMultiple202111Request,
} from "../models/packages-dissociate-multiple202111-request.js";
import {
  packagesUpdateScope202111RequestSchema,
  type PackagesUpdateScope202111Request,
} from "../models/packages-update-scope202111-request.js";
import {
  packagesUpdate201511RequestSchema,
  type PackagesUpdate201511Request,
} from "../models/packages-update201511-request.js";
import {
  packagesUpdate202111RequestSchema,
  type PackagesUpdate202111Request,
} from "../models/packages-update202111-request.js";
import { packages201511RequestSchema, type Packages201511Request } from "../models/packages201511-request.js";
import { packages202111RequestSchema, type Packages202111Request } from "../models/packages202111-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  updatePackageResponseSchema,
  type UpdatePackageResponse,
} from "../models/update-package-response.js";
import {
  updatePackageScopeResponseSchema,
  type UpdatePackageScopeResponse,
} from "../models/update-package-scope-response.js";
import type { Servers } from "../servers.js";

export class Packages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Package
   *
   * @remarks
   * Associates a package with an Amazon OpenSearch Service domain. For more information, see Custom
   * packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.AssociatePackageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associatePackage(
    request: Packages.AssociatePackageRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociatePackageResponse, Packages.AssociatePackageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/associate/{PackageID}/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PackageID", value: request.packageId, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesAssociate202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associatePackageResponseSchema },
        errorFactory: Packages.AssociatePackageError,
      },
      options,
    );
  }

  /**
   * Associate Package
   *
   * @remarks
   * Associates a package with an Amazon ES domain.
   *
   * @returns Success
   *
   * @throws {@link Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associatePackageAmazonOpenSearchServicePackagesApi(
    request: Packages.AssociatePackageAmazonOpenSearchServicePackagesApiRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociatePackageResponse, Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/packages/associate/{PackageID}/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PackageID", value: request.packageId, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: associatePackageResponseSchema },
        errorFactory: Packages.AssociatePackageAmazonOpenSearchServicePackagesApiError,
      },
      options,
    );
  }

  /**
   * Associate Packages
   *
   * @remarks
   * Operation in the Amazon OpenSearch Service API for associating multiple packages with a domain
   * simultaneously.
   *
   * @returns Success
   *
   * @throws {@link Packages.AssociatePackagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associatePackages(
    request: Packages.AssociatePackagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AssociatePackagesResponse, Packages.AssociatePackagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/associateMultiple",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesAssociateMultiple202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associatePackagesResponseSchema },
        errorFactory: Packages.AssociatePackagesError,
      },
      options,
    );
  }

  /**
   * Create Package
   *
   * @remarks
   * Creates a package for use with Amazon OpenSearch Service domains. For more information, see
   * Custom packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.CreatePackageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPackage(
    request: Packages.CreatePackageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePackageResponse, Packages.CreatePackageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2021-01-01/packages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packages202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPackageResponseSchema },
        errorFactory: Packages.CreatePackageError,
      },
      options,
    );
  }

  /**
   * Create Package
   *
   * @remarks
   * Create a package for use with Amazon ES domains.
   *
   * @returns Success
   *
   * @throws {@link Packages.CreatePackage1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPackage1(
    request: Packages.CreatePackage1Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePackageResponse, Packages.CreatePackage1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/packages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packages201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPackageResponseSchema },
        errorFactory: Packages.CreatePackage1Error,
      },
      options,
    );
  }

  /**
   * Delete Package
   *
   * @remarks
   * Deletes an Amazon OpenSearch Service package. For more information, see Custom packages for
   * Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.DeletePackageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePackage(
    request: Packages.DeletePackageRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePackageResponse, Packages.DeletePackageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/{PackageID}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePackageResponseSchema },
        errorFactory: Packages.DeletePackageError,
      },
      options,
    );
  }

  /**
   * Delete Package
   *
   * @remarks
   * Delete the package.
   *
   * @returns Success
   *
   * @throws {@link Packages.DeletePackage1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePackage1(
    request: Packages.DeletePackage1Request,
    options?: RequestOptions,
  ): ApiPromise<DeletePackageResponse, Packages.DeletePackage1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/packages/{PackageID}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePackageResponseSchema },
        errorFactory: Packages.DeletePackage1Error,
      },
      options,
    );
  }

  /**
   * Describe Packages
   *
   * @remarks
   * Describes all packages available to OpenSearch Service. For more information, see Custom
   * packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.DescribePackagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePackages(
    request: Packages.DescribePackagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribePackagesResponse, Packages.DescribePackagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/describe",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesDescribe202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describePackagesResponseSchema },
        errorFactory: Packages.DescribePackagesError,
      },
      options,
    );
  }

  /**
   * Describe Packages
   *
   * @remarks
   * Describes all packages available to Amazon ES. Includes options for filtering, limiting the
   * number of results, and pagination.
   *
   * @returns Success
   *
   * @throws {@link Packages.DescribePackages1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePackages1(
    request: Packages.DescribePackages1Request = {},
    options?: RequestOptions,
  ): ApiPromise<EsDescribePackagesResponse, Packages.DescribePackages1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/packages/describe",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesDescribe201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: esDescribePackagesResponseSchema },
        errorFactory: Packages.DescribePackages1Error,
      },
      options,
    );
  }

  /**
   * Dissociate Package
   *
   * @remarks
   * Removes a package from the specified Amazon OpenSearch Service domain. The package can't be in
   * use with any OpenSearch index for the dissociation to succeed. The package is still available
   * in OpenSearch Service for association later. For more information, see Custom packages for
   * Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.DissociatePackageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  dissociatePackage(
    request: Packages.DissociatePackageRequest,
    options?: RequestOptions,
  ): ApiPromise<DissociatePackageResponse, Packages.DissociatePackageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/dissociate/{PackageID}/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PackageID", value: request.packageId, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dissociatePackageResponseSchema },
        errorFactory: Packages.DissociatePackageError,
      },
      options,
    );
  }

  /**
   * Dissociate Package
   *
   * @remarks
   * Dissociates a package from the Amazon ES domain.
   *
   * @returns Success
   *
   * @throws {@link Packages.DissociatePackage1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  dissociatePackage1(
    request: Packages.DissociatePackage1Request,
    options?: RequestOptions,
  ): ApiPromise<DissociatePackageResponse, Packages.DissociatePackage1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/packages/dissociate/{PackageID}/{DomainName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PackageID", value: request.packageId, schema: s.string() },
          { name: "DomainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dissociatePackageResponseSchema },
        errorFactory: Packages.DissociatePackage1Error,
      },
      options,
    );
  }

  /**
   * Dissociate Packages
   *
   * @remarks
   * Dissociates multiple packages from a domain simultaneously.
   *
   * @returns Success
   *
   * @throws {@link Packages.DissociatePackagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  dissociatePackages(
    request: Packages.DissociatePackagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DissociatePackagesResponse, Packages.DissociatePackagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/dissociateMultiple",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesDissociateMultiple202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: dissociatePackagesResponseSchema },
        errorFactory: Packages.DissociatePackagesError,
      },
      options,
    );
  }

  /**
   * Get Package Version History
   *
   * @remarks
   * Returns a list of versions of the package, along with their creation time and commit message.
   *
   * @returns Success
   *
   * @throws {@link Packages.GetPackageVersionHistory12Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPackageVersionHistory12(
    request: Packages.GetPackageVersionHistory12Request,
    options?: RequestOptions,
  ): ApiPromise<EsGetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory12Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/packages/{PackageID}/history",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esGetPackageVersionHistoryResponseSchema },
        errorFactory: Packages.GetPackageVersionHistory12Error,
      },
      options,
    );
  }

  /**
   * Get Package Version History
   *
   * @remarks
   * Returns a list of Amazon OpenSearch Service package versions, along with their creation time,
   * commit message, and plugin properties (if the package is a zip plugin package). For more
   * information, see Custom packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.GetPackageVersionHistory2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPackageVersionHistory2(
    request: Packages.GetPackageVersionHistory2Request,
    options?: RequestOptions,
  ): ApiPromise<GetPackageVersionHistoryResponse, Packages.GetPackageVersionHistory2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/{PackageID}/history",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPackageVersionHistoryResponseSchema },
        errorFactory: Packages.GetPackageVersionHistory2Error,
      },
      options,
    );
  }

  /**
   * List Domains For Package
   *
   * @remarks
   * Lists all Amazon ES domains associated with the package.
   *
   * @returns Success
   *
   * @throws {@link Packages.ListDomainsForPackage12Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainsForPackage12(
    request: Packages.ListDomainsForPackage12Request,
    options?: RequestOptions,
  ): ApiPromise<EsListDomainsForPackageResponse, Packages.ListDomainsForPackage12Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/packages/{PackageID}/domains",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esListDomainsForPackageResponseSchema },
        errorFactory: Packages.ListDomainsForPackage12Error,
      },
      options,
    );
  }

  /**
   * List Domains For Package
   *
   * @remarks
   * Lists all Amazon OpenSearch Service domains associated with a given package. For more
   * information, see Custom packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.ListDomainsForPackage2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainsForPackage2(
    request: Packages.ListDomainsForPackage2Request,
    options?: RequestOptions,
  ): ApiPromise<ListDomainsForPackageResponse, Packages.ListDomainsForPackage2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/{PackageID}/domains",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PackageID", value: request.packageId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainsForPackageResponseSchema },
        errorFactory: Packages.ListDomainsForPackage2Error,
      },
      options,
    );
  }

  /**
   * List Packages For Domain
   *
   * @remarks
   * Lists all packages associated with the Amazon ES domain.
   *
   * @returns Success
   *
   * @throws {@link Packages.ListPackagesForDomain12Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPackagesForDomain12(
    request: Packages.ListPackagesForDomain12Request,
    options?: RequestOptions,
  ): ApiPromise<EsListPackagesForDomainResponse, Packages.ListPackagesForDomain12Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2015-01-01/domain/{DomainName}/packages",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esListPackagesForDomainResponseSchema },
        errorFactory: Packages.ListPackagesForDomain12Error,
      },
      options,
    );
  }

  /**
   * List Packages For Domain
   *
   * @remarks
   * Lists all packages associated with an Amazon OpenSearch Service domain. For more information,
   * see Custom packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.ListPackagesForDomain2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPackagesForDomain2(
    request: Packages.ListPackagesForDomain2Request,
    options?: RequestOptions,
  ): ApiPromise<ListPackagesForDomainResponse, Packages.ListPackagesForDomain2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/domain/{DomainName}/packages",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPackagesForDomainResponseSchema },
        errorFactory: Packages.ListPackagesForDomain2Error,
      },
      options,
    );
  }

  /**
   * Update Package
   *
   * @remarks
   * Updates a package for use with Amazon OpenSearch Service domains. For more information, see
   * Custom packages for Amazon OpenSearch Service.
   *
   * @returns Success
   *
   * @throws {@link Packages.UpdatePackageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePackage(
    request: Packages.UpdatePackageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePackageResponse, Packages.UpdatePackageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2021-01-01/packages/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesUpdate202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePackageResponseSchema },
        errorFactory: Packages.UpdatePackageError,
      },
      options,
    );
  }

  /**
   * Update Package
   *
   * @remarks
   * Updates a package for use with Amazon ES domains.
   *
   * @returns Success
   *
   * @throws {@link Packages.UpdatePackage1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePackage1(
    request: Packages.UpdatePackage1Request = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePackageResponse, Packages.UpdatePackage1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/packages/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesUpdate201511RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePackageResponseSchema },
        errorFactory: Packages.UpdatePackage1Error,
      },
      options,
    );
  }

  /**
   * Update Package Scope
   *
   * @remarks
   * Updates the scope of a package. Scope of the package defines users who can view and associate a
   * package.
   *
   * @returns Success
   *
   * @throws {@link Packages.UpdatePackageScopeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePackageScope(
    request: Packages.UpdatePackageScopeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePackageScopeResponse, Packages.UpdatePackageScopeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/packages/updateScope",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => packagesUpdateScope202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePackageScopeResponseSchema },
        errorFactory: Packages.UpdatePackageScopeError,
      },
      options,
    );
  }
}

export namespace Packages {
  export type AssociatePackageRequest = {
    /**
     * Internal ID of the package to associate with a domain. Use DescribePackages to find this
     * value.
     */
    packageId: string;
    /** Name of the domain to associate the package with. */
    domainName: string;
    body?: PackagesAssociate202111Request;
  };

  export class AssociatePackageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociatePackageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type AssociatePackageAmazonOpenSearchServicePackagesApiRequest = {
    /**
     * Internal ID of the package that you want to associate with a domain. Use DescribePackages to
     * find this value.
     */
    packageId: string;
    /** Name of the domain that you want to associate the package with. */
    domainName: string;
  };

  export class AssociatePackageAmazonOpenSearchServicePackagesApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociatePackageAmazonOpenSearchServicePackagesApiError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type AssociatePackagesRequest = {
    body?: PackagesAssociateMultiple202111Request;
  };

  export class AssociatePackagesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociatePackagesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type CreatePackageRequest = {
    body?: Packages202111Request;
  };

  export class CreatePackageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidTypeException", InvalidTypeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePackageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 409, kind: "invalidTypeException", decode: { kind: "json", schema: invalidTypeExceptionSchema } },
    ];
  }

  export type CreatePackage1Request = {
    body?: Packages201511Request;
  };

  export class CreatePackage1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"invalidTypeException", InvalidTypeException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePackage1Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 409, kind: "invalidTypeException", decode: { kind: "json", schema: invalidTypeExceptionSchema } },
    ];
  }

  export type DeletePackageRequest = {
    /**
     * The internal ID of the package you want to delete. Use DescribePackages to find this value.
     */
    packageId: string;
  };

  export class DeletePackageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePackageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DeletePackage1Request = {
    /**
     * Internal ID of the package that you want to delete. Use DescribePackages to find this value.
     */
    packageId: string;
  };

  export class DeletePackage1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePackage1Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DescribePackagesRequest = {
    body?: PackagesDescribe202111Request;
  };

  export class DescribePackagesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePackagesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DescribePackages1Request = {
    body?: PackagesDescribe201511Request;
  };

  export class DescribePackages1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePackages1Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DissociatePackageRequest = {
    /**
     * Internal ID of the package to dissociate from the domain. Use ListPackagesForDomain to find
     * this value.
     */
    packageId: string;
    /** Name of the domain to dissociate the package from. */
    domainName: string;
  };

  export class DissociatePackageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DissociatePackageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DissociatePackage1Request = {
    /**
     * Internal ID of the package that you want to associate with a domain. Use DescribePackages to
     * find this value.
     */
    packageId: string;
    /** Name of the domain that you want to associate the package with. */
    domainName: string;
  };

  export class DissociatePackage1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DissociatePackage1Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type DissociatePackagesRequest = {
    body?: PackagesDissociateMultiple202111Request;
  };

  export class DissociatePackagesError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DissociatePackagesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }

  export type GetPackageVersionHistory12Request = {
    /** Returns an audit history of versions of the package. */
    packageId: string;
    /** Limits results to a maximum number of versions. */
    maxResults?: number;
    /**
     * Used for pagination. Only necessary if a previous API call includes a non-null NextToken
     * value. If provided, returns results for the next page.
     */
    nextToken?: string;
  };

  export class GetPackageVersionHistory12Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPackageVersionHistory12Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetPackageVersionHistory2Request = {
    /** The unique identifier of the package. */
    packageId: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial GetPackageVersionHistory operation returns a nextToken, you can include the
     * returned nextToken in subsequent GetPackageVersionHistory operations, which returns results
     * in the next page.
     */
    nextToken?: string;
  };

  export class GetPackageVersionHistory2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPackageVersionHistory2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListDomainsForPackage12Request = {
    /** The package for which to list domains. */
    packageId: string;
    /** Limits results to a maximum number of domains. */
    maxResults?: number;
    /**
     * Used for pagination. Only necessary if a previous API call includes a non-null NextToken
     * value. If provided, returns results for the next page.
     */
    nextToken?: string;
  };

  export class ListDomainsForPackage12Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainsForPackage12Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListDomainsForPackage2Request = {
    /** The unique identifier of the package for which to list associated domains. */
    packageId: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListDomainsForPackage operation returns a nextToken, you can include the
     * returned nextToken in subsequent ListDomainsForPackage operations, which returns results in
     * the next page.
     */
    nextToken?: string;
  };

  export class ListDomainsForPackage2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainsForPackage2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListPackagesForDomain12Request = {
    /** The name of the domain for which you want to list associated packages. */
    domainName: string;
    /** Limits results to a maximum number of packages. */
    maxResults?: number;
    /**
     * Used for pagination. Only necessary if a previous API call includes a non-null NextToken
     * value. If provided, returns results for the next page.
     */
    nextToken?: string;
  };

  export class ListPackagesForDomain12Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackagesForDomain12Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListPackagesForDomain2Request = {
    /** The name of the domain for which you want to list associated packages. */
    domainName: string;
    /**
     * An optional parameter that specifies the maximum number of results to return. You can use
     * nextToken to get the next page of results.
     */
    maxResults?: number;
    /**
     * If your initial ListPackagesForDomain operation returns a nextToken, you can include the
     * returned nextToken in subsequent ListPackagesForDomain operations, which returns results in
     * the next page.
     */
    nextToken?: string;
  };

  export class ListPackagesForDomain2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackagesForDomain2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdatePackageRequest = {
    body?: PackagesUpdate202111Request;
  };

  export class UpdatePackageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePackageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
    ];
  }

  export type UpdatePackage1Request = {
    body?: PackagesUpdate201511Request;
  };

  export class UpdatePackage1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"limitExceededException", LimitExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePackage1Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 409,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
    ];
  }

  export type UpdatePackageScopeRequest = {
    body?: PackagesUpdateScope202111Request;
  };

  export class UpdatePackageScopeError extends ApiError {
    declare readonly payload:
      | Declared<"baseException", BaseException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePackageScopeError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
    ];
  }
}

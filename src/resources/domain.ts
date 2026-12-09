import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { baseExceptionSchema, type BaseException } from "../models/base-exception.js";
import {
  engineTypeListDomainNamesSchema,
  type EngineTypeListDomainNames,
} from "../models/engine-type-list-domain-names.js";
import {
  esListDomainNamesResponseSchema,
  type EsListDomainNamesResponse,
} from "../models/es-list-domain-names-response.js";
import {
  esListDomainsForPackageResponseSchema,
  type EsListDomainsForPackageResponse,
} from "../models/es-list-domains-for-package-response.js";
import {
  esListPackagesForDomainResponseSchema,
  type EsListPackagesForDomainResponse,
} from "../models/es-list-packages-for-domain-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  listDomainNamesResponseSchema,
  type ListDomainNamesResponse,
} from "../models/list-domain-names-response.js";
import {
  listDomainsForPackageResponseSchema,
  type ListDomainsForPackageResponse,
} from "../models/list-domains-for-package-response.js";
import {
  listPackagesForDomainResponseSchema,
  type ListPackagesForDomainResponse,
} from "../models/list-packages-for-domain-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class Domain {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Domain Names
   *
   * @remarks
   * Returns the names of all Amazon OpenSearch Service domains owned by the current user in the
   * active Region.
   *
   * @returns Success
   *
   * @throws {@link Domain.ListDomainNamesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainNames(
    request: Domain.ListDomainNamesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDomainNamesResponse, Domain.ListDomainNamesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2021-01-01/domain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "engineType",
            value: request.engineType,
            schema: s.optional(s.lazy(() => engineTypeListDomainNamesSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainNamesResponseSchema },
        errorFactory: Domain.ListDomainNamesError,
      },
      options,
    );
  }

  /**
   * List Domain Names
   *
   * @remarks
   * Returns the name of all Elasticsearch domains owned by the current user's account.
   *
   * @returns Success
   *
   * @throws {@link Domain.ListDomainNames1Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainNames1(
    request: Domain.ListDomainNames1Request = {},
    options?: RequestOptions,
  ): ApiPromise<EsListDomainNamesResponse, Domain.ListDomainNames1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi("/2015-01-01/domain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "engineType",
            value: request.engineType,
            schema: s.optional(s.lazy(() => engineTypeListDomainNamesSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: esListDomainNamesResponseSchema },
        errorFactory: Domain.ListDomainNames1Error,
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
   * @throws {@link Domain.ListDomainsForPackageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainsForPackage(
    request: Domain.ListDomainsForPackageRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDomainsForPackageResponse, Domain.ListDomainsForPackageError> {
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
        errorFactory: Domain.ListDomainsForPackageError,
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
   * @throws {@link Domain.ListDomainsForPackage1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDomainsForPackage1(
    request: Domain.ListDomainsForPackage1Request,
    options?: RequestOptions,
  ): ApiPromise<EsListDomainsForPackageResponse, Domain.ListDomainsForPackage1Error> {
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
        errorFactory: Domain.ListDomainsForPackage1Error,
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
   * @throws {@link Domain.ListPackagesForDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPackagesForDomain(
    request: Domain.ListPackagesForDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPackagesForDomainResponse, Domain.ListPackagesForDomainError> {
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
        errorFactory: Domain.ListPackagesForDomainError,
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
   * @throws {@link Domain.ListPackagesForDomain1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPackagesForDomain1(
    request: Domain.ListPackagesForDomain1Request,
    options?: RequestOptions,
  ): ApiPromise<EsListPackagesForDomainResponse, Domain.ListPackagesForDomain1Error> {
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
        errorFactory: Domain.ListPackagesForDomain1Error,
      },
      options,
    );
  }
}

export namespace Domain {
  export type ListDomainNamesRequest = {
    /** Filters the output by domain engine type. */
    engineType?: EngineTypeListDomainNames;
  };

  export class ListDomainNamesError extends ApiError {
    declare readonly payload: Declared<"baseException", BaseException> | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainNamesError> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
    ];
  }

  export type ListDomainNames1Request = {
    /**
     * Optional parameter to filter the output by domain engine type. Acceptable values are
     * 'Elasticsearch' and 'OpenSearch'.
     */
    engineType?: EngineTypeListDomainNames;
  };

  export class ListDomainNames1Error extends ApiError {
    declare readonly payload: Declared<"baseException", BaseException> | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainNames1Error> = [
      { on: 400, kind: "baseException", decode: { kind: "json", schema: baseExceptionSchema } },
    ];
  }

  export type ListDomainsForPackageRequest = {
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

  export class ListDomainsForPackageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainsForPackageError> = [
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

  export type ListDomainsForPackage1Request = {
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

  export class ListDomainsForPackage1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainsForPackage1Error> = [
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

  export type ListPackagesForDomainRequest = {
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

  export class ListPackagesForDomainError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackagesForDomainError> = [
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

  export type ListPackagesForDomain1Request = {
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

  export class ListPackagesForDomain1Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"baseException", BaseException>
      | Declared<"internalException", InternalException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPackagesForDomain1Error> = [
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
}

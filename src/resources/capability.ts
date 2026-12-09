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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  deregisterCapabilityResponseSchema,
  type DeregisterCapabilityResponse,
} from "../models/deregister-capability-response.js";
import {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "../models/disabled-operation-exception.js";
import {
  getCapabilityResponseSchema,
  type GetCapabilityResponse,
} from "../models/get-capability-response.js";
import { internalExceptionSchema, type InternalException } from "../models/internal-exception.js";
import {
  opensearchApplicationCapabilityRegister202111RequestSchema,
  type OpensearchApplicationCapabilityRegister202111Request,
} from "../models/opensearch-application-capability-register202111-request.js";
import {
  registerCapabilityResponseSchema,
  type RegisterCapabilityResponse,
} from "../models/register-capability-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Capability {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Capability
   *
   * @remarks
   * Deregisters a capability from an OpenSearch UI application. This operation removes the
   * capability and its associated configuration.
   *
   * @returns Success
   *
   * @throws {@link Capability.DeregisterCapabilityError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterCapability(
    request: Capability.DeregisterCapabilityRequest,
    options?: RequestOptions,
  ): ApiPromise<DeregisterCapabilityResponse, Capability.DeregisterCapabilityError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{applicationId}/capability/deregister/{capabilityName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "capabilityName", value: request.capabilityName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deregisterCapabilityResponseSchema },
        errorFactory: Capability.DeregisterCapabilityError,
      },
      options,
    );
  }

  /**
   * Get Capability
   *
   * @remarks
   * Retrieves information about a registered capability for an OpenSearch UI application, including
   * its configuration and current status.
   *
   * @returns Success
   *
   * @throws {@link Capability.GetCapabilityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCapability(
    request: Capability.GetCapabilityRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCapabilityResponse, Capability.GetCapabilityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{applicationId}/capability/{capabilityName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "capabilityName", value: request.capabilityName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCapabilityResponseSchema },
        errorFactory: Capability.GetCapabilityError,
      },
      options,
    );
  }

  /**
   * Register Capability
   *
   * @remarks
   * Registers a capability for an OpenSearch UI application. Use this operation to enable specific
   * capabilities, such as AI features, for a given application. The capability configuration
   * defines the type and settings of the capability to register. For more information about the AI
   * features, see Agentic AI for OpenSearch UI.
   *
   * @returns Success
   *
   * @throws {@link Capability.RegisterCapabilityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOpensearchError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerCapability(
    request: Capability.RegisterCapabilityRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterCapabilityResponse, Capability.RegisterCapabilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonOpenSearchServiceCapabilityApi(
          "/2021-01-01/opensearch/application/{applicationId}/capability/register",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opensearchApplicationCapabilityRegister202111RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerCapabilityResponseSchema },
        errorFactory: Capability.RegisterCapabilityError,
      },
      options,
    );
  }
}

export namespace Capability {
  export type DeregisterCapabilityRequest = {
    /** The unique identifier of the OpenSearch UI application to deregister the capability from. */
    applicationId: string;
    /** The name of the capability to deregister. */
    capabilityName: string;
  };

  export class DeregisterCapabilityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterCapabilityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCapabilityRequest = {
    /** The unique identifier of the OpenSearch UI application. */
    applicationId: string;
    /** The name of the capability to retrieve information about. */
    capabilityName: string;
  };

  export class GetCapabilityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"disabledOperationException", DisabledOperationException>
      | Declared<"internalException", InternalException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCapabilityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "disabledOperationException",
        decode: { kind: "json", schema: disabledOperationExceptionSchema },
      },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RegisterCapabilityRequest = {
    /** The unique identifier of the OpenSearch UI application to register the capability for. */
    applicationId: string;
    body?: OpensearchApplicationCapabilityRegister202111Request;
  };

  export class RegisterCapabilityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalException", InternalException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCapabilityError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalException", decode: { kind: "json", schema: internalExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}

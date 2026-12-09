import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type VpcEndpointError = {
  /** The unique identifier of the endpoint. */
  vpcEndpointId?: string;
  /** The code associated with the error. */
  errorCode?: ErrorCode;
  /** A message describing the error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEndpointErrorSchema: Schema<VpcEndpointError> = s.object<VpcEndpointError>(
  {
    vpcEndpointId: s.optional(s.string()),
    errorCode: s.optional(s.lazy(() => errorCodeSchema)),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      vpcEndpointId: "VpcEndpointId",
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);

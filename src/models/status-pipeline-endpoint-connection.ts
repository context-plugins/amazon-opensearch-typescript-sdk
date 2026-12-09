import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the pipeline endpoint connection. */
export const StatusPipelineEndpointConnection = {
  Creating: "CREATING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  Revoking: "REVOKING",
  Revoked: "REVOKED",
} as const;
export type StatusPipelineEndpointConnection =
  | (typeof StatusPipelineEndpointConnection)[keyof typeof StatusPipelineEndpointConnection]
  | (string & {});

export const statusPipelineEndpointConnectionSchema: EnumSchema<StatusPipelineEndpointConnection> =
  s.enumOf<StatusPipelineEndpointConnection>(StatusPipelineEndpointConnection);

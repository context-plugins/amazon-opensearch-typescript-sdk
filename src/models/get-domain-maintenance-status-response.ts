import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionGetDomainMaintenanceStatusResponseSchema,
  type ActionGetDomainMaintenanceStatusResponse,
} from "./action-get-domain-maintenance-status-response.js";
import {
  statusGetDomainMaintenanceStatusResponseSchema,
  type StatusGetDomainMaintenanceStatusResponse,
} from "./status-get-domain-maintenance-status-response.js";

export type GetDomainMaintenanceStatusResponse = {
  /** The status of the maintenance action. */
  status?: StatusGetDomainMaintenanceStatusResponse;
  /** The status message of the maintenance action. */
  statusMessage?: string;
  /** The node ID of the maintenance action. */
  nodeId?: string;
  /** The action name. */
  action?: ActionGetDomainMaintenanceStatusResponse;
  /** The time at which the action was created. */
  createdAt?: Date;
  /** The time at which the action was updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainMaintenanceStatusResponseSchema: Schema<GetDomainMaintenanceStatusResponse> =
  s.object<GetDomainMaintenanceStatusResponse>(
    {
      status: s.optional(s.lazy(() => statusGetDomainMaintenanceStatusResponseSchema)),
      statusMessage: s.optional(s.string()),
      nodeId: s.optional(s.string()),
      action: s.optional(s.lazy(() => actionGetDomainMaintenanceStatusResponseSchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        statusMessage: "StatusMessage",
        nodeId: "NodeId",
        action: "Action",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );

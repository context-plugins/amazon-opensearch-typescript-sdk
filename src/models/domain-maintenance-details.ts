import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAmazonOpenSearchServiceOperationsApiSchema,
  type ActionAmazonOpenSearchServiceOperationsApi,
} from "./action-amazon-open-search-service-operations-api.js";
import {
  statusDomainMaintenanceDetailsSchema,
  type StatusDomainMaintenanceDetails,
} from "./status-domain-maintenance-details.js";

export type DomainMaintenanceDetails = {
  /** The ID of the requested action. */
  maintenanceId?: string;
  /** The name of the domain. */
  domainName?: string;
  /** The name of the action. */
  action?: ActionAmazonOpenSearchServiceOperationsApi;
  /** The ID of the data node. */
  nodeId?: string;
  /** The status of the action. */
  status?: StatusDomainMaintenanceDetails;
  /** The status message for the action. */
  statusMessage?: string;
  /** The time at which the action was created. */
  createdAt?: Date;
  /** The time at which the action was updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainMaintenanceDetailsSchema: Schema<DomainMaintenanceDetails> =
  s.object<DomainMaintenanceDetails>(
    {
      maintenanceId: s.optional(s.string()),
      domainName: s.optional(s.string()),
      action: s.optional(s.lazy(() => actionAmazonOpenSearchServiceOperationsApiSchema)),
      nodeId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusDomainMaintenanceDetailsSchema)),
      statusMessage: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      _keysMap: {
        maintenanceId: "MaintenanceId",
        domainName: "DomainName",
        action: "Action",
        nodeId: "NodeId",
        status: "Status",
        statusMessage: "StatusMessage",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );

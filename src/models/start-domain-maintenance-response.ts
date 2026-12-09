import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDomainMaintenanceResponse = {
  /** The request ID of requested action. */
  maintenanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDomainMaintenanceResponseSchema: Schema<StartDomainMaintenanceResponse> =
  s.object<StartDomainMaintenanceResponse>(
    {
      maintenanceId: s.optional(s.string()),
      _keysMap: {
        maintenanceId: "MaintenanceId",
      },
    },
    { additionalProperties: s.json() },
  );

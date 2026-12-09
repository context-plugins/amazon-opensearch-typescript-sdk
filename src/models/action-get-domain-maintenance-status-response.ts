import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action name. */
export const ActionGetDomainMaintenanceStatusResponse = {
  RebootNode: "REBOOT_NODE",
  RestartSearchProcess: "RESTART_SEARCH_PROCESS",
  RestartDashboard: "RESTART_DASHBOARD",
} as const;
export type ActionGetDomainMaintenanceStatusResponse =
  | (typeof ActionGetDomainMaintenanceStatusResponse)[keyof typeof ActionGetDomainMaintenanceStatusResponse]
  | (string & {});

export const actionGetDomainMaintenanceStatusResponseSchema: EnumSchema<ActionGetDomainMaintenanceStatusResponse> =
  s.enumOf<ActionGetDomainMaintenanceStatusResponse>(ActionGetDomainMaintenanceStatusResponse);

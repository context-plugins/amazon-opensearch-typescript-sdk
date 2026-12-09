import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActionListDomainMaintenances = {
  RebootNode: "REBOOT_NODE",
  RestartSearchProcess: "RESTART_SEARCH_PROCESS",
  RestartDashboard: "RESTART_DASHBOARD",
} as const;
export type ActionListDomainMaintenances =
  | (typeof ActionListDomainMaintenances)[keyof typeof ActionListDomainMaintenances]
  | (string & {});

export const actionListDomainMaintenancesSchema: EnumSchema<ActionListDomainMaintenances> =
  s.enumOf<ActionListDomainMaintenances>(ActionListDomainMaintenances);

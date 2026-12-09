import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the action. */
export const ActionAmazonOpenSearchServiceOperationsApi = {
  RebootNode: "REBOOT_NODE",
  RestartSearchProcess: "RESTART_SEARCH_PROCESS",
  RestartDashboard: "RESTART_DASHBOARD",
} as const;
export type ActionAmazonOpenSearchServiceOperationsApi =
  | (typeof ActionAmazonOpenSearchServiceOperationsApi)[keyof typeof ActionAmazonOpenSearchServiceOperationsApi]
  | (string & {});

export const actionAmazonOpenSearchServiceOperationsApiSchema: EnumSchema<ActionAmazonOpenSearchServiceOperationsApi> =
  s.enumOf<ActionAmazonOpenSearchServiceOperationsApi>(ActionAmazonOpenSearchServiceOperationsApi);

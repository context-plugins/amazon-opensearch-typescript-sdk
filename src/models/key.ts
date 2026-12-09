import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The configuration item to set, such as the admin role for the OpenSearch application. */
export const Key = {
  OpensearchDashboardsDashboardAdminUsers: "opensearchDashboards.dashboardAdmin.users",
  OpensearchDashboardsDashboardAdminGroups: "opensearchDashboards.dashboardAdmin.groups",
} as const;
export type Key = (typeof Key)[keyof typeof Key] | (string & {});

export const keySchema: EnumSchema<Key> = s.enumOf<Key>(Key);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListApplications = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type StatusListApplications =
  | (typeof StatusListApplications)[keyof typeof StatusListApplications]
  | (string & {});

export const statusListApplicationsSchema: EnumSchema<StatusListApplications> =
  s.enumOf<StatusListApplications>(StatusListApplications);

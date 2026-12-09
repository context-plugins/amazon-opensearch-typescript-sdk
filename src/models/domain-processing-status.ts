import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of any changes that are currently in progress for the domain. */
export const DomainProcessingStatus = {
  Creating: "Creating",
  Active: "Active",
  Modifying: "Modifying",
  UpgradingEngineVersion: "UpgradingEngineVersion",
  UpdatingServiceSoftware: "UpdatingServiceSoftware",
  Isolated: "Isolated",
  Deleting: "Deleting",
} as const;
export type DomainProcessingStatus =
  | (typeof DomainProcessingStatus)[keyof typeof DomainProcessingStatus]
  | (string & {});

export const domainProcessingStatusSchema: EnumSchema<DomainProcessingStatus> =
  s.enumOf<DomainProcessingStatus>(DomainProcessingStatus);

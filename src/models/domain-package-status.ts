import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** State of the association. */
export const DomainPackageStatus = {
  Associating: "ASSOCIATING",
  AssociationFailed: "ASSOCIATION_FAILED",
  Active: "ACTIVE",
  Dissociating: "DISSOCIATING",
  DissociationFailed: "DISSOCIATION_FAILED",
} as const;
export type DomainPackageStatus =
  | (typeof DomainPackageStatus)[keyof typeof DomainPackageStatus]
  | (string & {});

export const domainPackageStatusSchema: EnumSchema<DomainPackageStatus> =
  s.enumOf<DomainPackageStatus>(DomainPackageStatus);

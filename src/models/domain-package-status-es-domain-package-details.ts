import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * State of the association. Values are
 * ASSOCIATING/ASSOCIATION_FAILED/ACTIVE/DISSOCIATING/DISSOCIATION_FAILED.
 */
export const DomainPackageStatusEsDomainPackageDetails = {
  Associating: "ASSOCIATING",
  AssociationFailed: "ASSOCIATION_FAILED",
  Active: "ACTIVE",
  Dissociating: "DISSOCIATING",
  DissociationFailed: "DISSOCIATION_FAILED",
} as const;
export type DomainPackageStatusEsDomainPackageDetails =
  | (typeof DomainPackageStatusEsDomainPackageDetails)[keyof typeof DomainPackageStatusEsDomainPackageDetails]
  | (string & {});

export const domainPackageStatusEsDomainPackageDetailsSchema: EnumSchema<DomainPackageStatusEsDomainPackageDetails> =
  s.enumOf<DomainPackageStatusEsDomainPackageDetails>(DomainPackageStatusEsDomainPackageDetails);

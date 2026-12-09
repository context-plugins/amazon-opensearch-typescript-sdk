import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the domain. Processing - The domain has updates in progress. Active -
 * Requested changes have been processed and deployed to the domain.
 */
export const DomainState = {
  Active: "Active",
  Processing: "Processing",
  NotAvailable: "NotAvailable",
} as const;
export type DomainState = (typeof DomainState)[keyof typeof DomainState] | (string & {});

export const domainStateSchema: EnumSchema<DomainState> = s.enumOf<DomainState>(DomainState);

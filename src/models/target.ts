import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The cluster that the domain is cutting over to. */
export const Target = {
  ClonedCluster: "ClonedCluster",
  PrimaryCluster: "PrimaryCluster",
} as const;
export type Target = (typeof Target)[keyof typeof Target] | (string & {});

export const targetSchema: EnumSchema<Target> = s.enumOf<Target>(Target);

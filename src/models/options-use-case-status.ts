import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The use case configured for the domain. */
export const OptionsUseCaseStatus = {
  Search: "SEARCH",
  Vector: "VECTOR",
  Observability: "OBSERVABILITY",
  Mixed: "MIXED",
} as const;
export type OptionsUseCaseStatus =
  | (typeof OptionsUseCaseStatus)[keyof typeof OptionsUseCaseStatus]
  | (string & {});

export const optionsUseCaseStatusSchema: EnumSchema<OptionsUseCaseStatus> =
  s.enumOf<OptionsUseCaseStatus>(OptionsUseCaseStatus);

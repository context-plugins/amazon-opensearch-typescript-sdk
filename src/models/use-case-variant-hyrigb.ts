import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The primary use case for the domain. For valid values, see DomainUseCase. */
export const UseCaseVariantHyrigb = {
  Search: "SEARCH",
  Vector: "VECTOR",
  Observability: "OBSERVABILITY",
  Mixed: "MIXED",
} as const;
export type UseCaseVariantHyrigb =
  | (typeof UseCaseVariantHyrigb)[keyof typeof UseCaseVariantHyrigb]
  | (string & {});

export const useCaseVariantHyrigbSchema: EnumSchema<UseCaseVariantHyrigb> =
  s.enumOf<UseCaseVariantHyrigb>(UseCaseVariantHyrigb);

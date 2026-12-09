import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The primary use case for the domain. For valid values, see DomainUseCase. */
export const UseCase = {
  Search: "SEARCH",
  Vector: "VECTOR",
  Observability: "OBSERVABILITY",
  Mixed: "MIXED",
} as const;
export type UseCase = (typeof UseCase)[keyof typeof UseCase] | (string & {});

export const useCaseSchema: EnumSchema<UseCase> = s.enumOf<UseCase>(UseCase);

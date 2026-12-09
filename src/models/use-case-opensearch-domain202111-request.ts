import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The primary use case for the domain. For valid values, see DomainUseCase. */
export const UseCaseOpensearchDomain202111Request = {
  Search: "SEARCH",
  Vector: "VECTOR",
  Observability: "OBSERVABILITY",
  Mixed: "MIXED",
} as const;
export type UseCaseOpensearchDomain202111Request =
  | (typeof UseCaseOpensearchDomain202111Request)[keyof typeof UseCaseOpensearchDomain202111Request]
  | (string & {});

export const useCaseOpensearchDomain202111RequestSchema: EnumSchema<UseCaseOpensearchDomain202111Request> =
  s.enumOf<UseCaseOpensearchDomain202111Request>(UseCaseOpensearchDomain202111Request);

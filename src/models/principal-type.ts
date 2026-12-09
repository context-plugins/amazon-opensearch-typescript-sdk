import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of principal. */
export const PrincipalType = {
  AwsAccount: "AWS_ACCOUNT",
  AwsService: "AWS_SERVICE",
} as const;
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType] | (string & {});

export const principalTypeSchema: EnumSchema<PrincipalType> = s.enumOf<PrincipalType>(PrincipalType);

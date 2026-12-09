import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalTypeSchema, type PrincipalType } from "./principal-type.js";

export type EsAuthorizedPrincipal = {
  /** The type of principal. */
  principalType?: PrincipalType;
  /** The IAM principal that is allowed access to the domain. */
  principal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esAuthorizedPrincipalSchema: Schema<EsAuthorizedPrincipal> = s.object<EsAuthorizedPrincipal>(
  {
    principalType: s.optional(s.lazy(() => principalTypeSchema)),
    principal: s.optional(s.string()),
    _keysMap: {
      principalType: "PrincipalType",
      principal: "Principal",
    },
  },
  { additionalProperties: s.json() },
);

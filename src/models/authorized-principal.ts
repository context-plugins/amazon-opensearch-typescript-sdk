import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { principalTypeSchema, type PrincipalType } from "./principal-type.js";
import { serviceOptionsSchema, type ServiceOptions } from "./service-options.js";

export type AuthorizedPrincipal = {
  /** The type of principal. */
  principalType?: PrincipalType;
  /** The IAM principal that is allowed access to the domain. */
  principal?: string;
  serviceOptions?: ServiceOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizedPrincipalSchema: Schema<AuthorizedPrincipal> = s.object<AuthorizedPrincipal>(
  {
    principalType: s.optional(s.lazy(() => principalTypeSchema)),
    principal: s.optional(s.string()),
    serviceOptions: s.optional(s.lazy(() => serviceOptionsSchema)),
    _keysMap: {
      principalType: "PrincipalType",
      principal: "Principal",
      serviceOptions: "ServiceOptions",
    },
  },
  { additionalProperties: s.json() },
);

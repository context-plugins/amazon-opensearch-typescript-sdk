import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainStatusSchema, type DomainStatus } from "./domain-status.js";

export type DeleteDomainResponse = {
  domainStatus?: DomainStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDomainResponseSchema: Schema<DeleteDomainResponse> = s.object<DeleteDomainResponse>(
  {
    domainStatus: s.optional(s.lazy(() => domainStatusSchema)),
    _keysMap: {
      domainStatus: "DomainStatus",
    },
  },
  { additionalProperties: s.json() },
);

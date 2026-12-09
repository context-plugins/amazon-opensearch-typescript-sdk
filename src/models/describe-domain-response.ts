import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainStatusSchema, type DomainStatus } from "./domain-status.js";

export type DescribeDomainResponse = {
  domainStatus: DomainStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainResponseSchema: Schema<DescribeDomainResponse> = s.object<DescribeDomainResponse>(
  {
    domainStatus: domainStatusSchema,
    _keysMap: {
      domainStatus: "DomainStatus",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainConfigSchema, type DomainConfig } from "./domain-config.js";

export type DescribeDomainConfigResponse = {
  domainConfig: DomainConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainConfigResponseSchema: Schema<DescribeDomainConfigResponse> =
  s.object<DescribeDomainConfigResponse>(
    {
      domainConfig: domainConfigSchema,
      _keysMap: {
        domainConfig: "DomainConfig",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineTypeEsDomainInfoSchema, type EngineTypeEsDomainInfo } from "./engine-type-es-domain-info.js";

export type EsDomainInfo = {
  /** Specifies the DomainName. */
  domainName?: string;
  /** Specifies the EngineType of the domain. */
  engineType?: EngineTypeEsDomainInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainInfoSchema: Schema<EsDomainInfo> = s.object<EsDomainInfo>(
  {
    domainName: s.optional(s.string()),
    engineType: s.optional(s.lazy(() => engineTypeEsDomainInfoSchema)),
    _keysMap: {
      domainName: "DomainName",
      engineType: "EngineType",
    },
  },
  { additionalProperties: s.json() },
);

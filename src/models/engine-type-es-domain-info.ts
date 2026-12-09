import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the EngineType of the domain. */
export const EngineTypeEsDomainInfo = {
  OpenSearch: "OpenSearch",
  Elasticsearch: "Elasticsearch",
} as const;
export type EngineTypeEsDomainInfo =
  | (typeof EngineTypeEsDomainInfo)[keyof typeof EngineTypeEsDomainInfo]
  | (string & {});

export const engineTypeEsDomainInfoSchema: EnumSchema<EngineTypeEsDomainInfo> =
  s.enumOf<EngineTypeEsDomainInfo>(EngineTypeEsDomainInfo);

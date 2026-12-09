import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EngineTypeListDomainNames = {
  OpenSearch: "OpenSearch",
  Elasticsearch: "Elasticsearch",
} as const;
export type EngineTypeListDomainNames =
  | (typeof EngineTypeListDomainNames)[keyof typeof EngineTypeListDomainNames]
  | (string & {});

export const engineTypeListDomainNamesSchema: EnumSchema<EngineTypeListDomainNames> =
  s.enumOf<EngineTypeListDomainNames>(EngineTypeListDomainNames);

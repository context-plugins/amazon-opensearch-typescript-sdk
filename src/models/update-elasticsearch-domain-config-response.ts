import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchDomainConfigSchema,
  type ElasticsearchDomainConfig,
} from "./elasticsearch-domain-config.js";
import { esDryRunResultsSchema, type EsDryRunResults } from "./es-dry-run-results.js";

export type UpdateElasticsearchDomainConfigResponse = {
  domainConfig: ElasticsearchDomainConfig;
  dryRunResults?: EsDryRunResults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateElasticsearchDomainConfigResponseSchema: Schema<UpdateElasticsearchDomainConfigResponse> =
  s.object<UpdateElasticsearchDomainConfigResponse>(
    {
      domainConfig: elasticsearchDomainConfigSchema,
      dryRunResults: s.optional(s.lazy(() => esDryRunResultsSchema)),
      _keysMap: {
        domainConfig: "DomainConfig",
        dryRunResults: "DryRunResults",
      },
    },
    { additionalProperties: s.json() },
  );

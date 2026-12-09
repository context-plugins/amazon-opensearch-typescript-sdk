import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchDomainConfigSchema,
  type ElasticsearchDomainConfig,
} from "./elasticsearch-domain-config.js";

export type DescribeElasticsearchDomainConfigResponse = {
  domainConfig: ElasticsearchDomainConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeElasticsearchDomainConfigResponseSchema: Schema<DescribeElasticsearchDomainConfigResponse> =
  s.object<DescribeElasticsearchDomainConfigResponse>(
    {
      domainConfig: elasticsearchDomainConfigSchema,
      _keysMap: {
        domainConfig: "DomainConfig",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchDomainStatusSchema,
  type ElasticsearchDomainStatus,
} from "./elasticsearch-domain-status.js";

export type DescribeElasticsearchDomainsResponse = {
  /** The status of the domains requested in the DescribeElasticsearchDomains request. */
  domainStatusList: ElasticsearchDomainStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeElasticsearchDomainsResponseSchema: Schema<DescribeElasticsearchDomainsResponse> =
  s.object<DescribeElasticsearchDomainsResponse>(
    {
      domainStatusList: s.array(s.lazy(() => elasticsearchDomainStatusSchema)),
      _keysMap: {
        domainStatusList: "DomainStatusList",
      },
    },
    { additionalProperties: s.json() },
  );

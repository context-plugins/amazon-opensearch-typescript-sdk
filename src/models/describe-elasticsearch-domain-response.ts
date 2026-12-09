import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchDomainStatusSchema,
  type ElasticsearchDomainStatus,
} from "./elasticsearch-domain-status.js";

export type DescribeElasticsearchDomainResponse = {
  domainStatus: ElasticsearchDomainStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeElasticsearchDomainResponseSchema: Schema<DescribeElasticsearchDomainResponse> =
  s.object<DescribeElasticsearchDomainResponse>(
    {
      domainStatus: elasticsearchDomainStatusSchema,
      _keysMap: {
        domainStatus: "DomainStatus",
      },
    },
    { additionalProperties: s.json() },
  );

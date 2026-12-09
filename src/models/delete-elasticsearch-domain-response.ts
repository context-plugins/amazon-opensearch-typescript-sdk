import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchDomainStatusSchema,
  type ElasticsearchDomainStatus,
} from "./elasticsearch-domain-status.js";

export type DeleteElasticsearchDomainResponse = {
  domainStatus?: ElasticsearchDomainStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteElasticsearchDomainResponseSchema: Schema<DeleteElasticsearchDomainResponse> =
  s.object<DeleteElasticsearchDomainResponse>(
    {
      domainStatus: s.optional(s.lazy(() => elasticsearchDomainStatusSchema)),
      _keysMap: {
        domainStatus: "DomainStatus",
      },
    },
    { additionalProperties: s.json() },
  );

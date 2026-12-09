import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticsearchClusterConfigSchema,
  type ElasticsearchClusterConfig,
} from "./elasticsearch-cluster-config.js";
import { esOptionStatusSchema, type EsOptionStatus } from "./es-option-status.js";

export type ElasticsearchClusterConfigStatus = {
  options: ElasticsearchClusterConfig;
  status: EsOptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchClusterConfigStatusSchema: Schema<ElasticsearchClusterConfigStatus> =
  s.object<ElasticsearchClusterConfigStatus>(
    {
      options: elasticsearchClusterConfigSchema,
      status: esOptionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

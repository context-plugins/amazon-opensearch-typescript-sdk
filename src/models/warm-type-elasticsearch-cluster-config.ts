import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance type for the Elasticsearch cluster's warm nodes. */
export const WarmTypeElasticsearchClusterConfig = {
  Ultrawarm1MediumElasticsearch: "ultrawarm1.medium.elasticsearch",
  Ultrawarm1LargeElasticsearch: "ultrawarm1.large.elasticsearch",
} as const;
export type WarmTypeElasticsearchClusterConfig =
  | (typeof WarmTypeElasticsearchClusterConfig)[keyof typeof WarmTypeElasticsearchClusterConfig]
  | (string & {});

export const warmTypeElasticsearchClusterConfigSchema: EnumSchema<WarmTypeElasticsearchClusterConfig> =
  s.enumOf<WarmTypeElasticsearchClusterConfig>(WarmTypeElasticsearchClusterConfig);

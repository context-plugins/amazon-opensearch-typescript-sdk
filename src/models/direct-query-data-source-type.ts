import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchDirectQueryDataSourceSchema,
  type CloudWatchDirectQueryDataSource,
} from "./cloud-watch-direct-query-data-source.js";
import {
  prometheusDirectQueryDataSourceSchema,
  type PrometheusDirectQueryDataSource,
} from "./prometheus-direct-query-data-source.js";
import {
  securityLakeDirectQueryDataSourceSchema,
  type SecurityLakeDirectQueryDataSource,
} from "./security-lake-direct-query-data-source.js";

/** Exactly one member is set. */
export type DirectQueryDataSourceType = {
  cloudWatchLog?: CloudWatchDirectQueryDataSource;
  securityLake?: SecurityLakeDirectQueryDataSource;
  prometheus?: PrometheusDirectQueryDataSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directQueryDataSourceTypeSchema: Schema<DirectQueryDataSourceType> =
  s.object<DirectQueryDataSourceType>(
    {
      cloudWatchLog: s.optional(s.lazy(() => cloudWatchDirectQueryDataSourceSchema)),
      securityLake: s.optional(s.lazy(() => securityLakeDirectQueryDataSourceSchema)),
      prometheus: s.optional(s.lazy(() => prometheusDirectQueryDataSourceSchema)),
      _keysMap: {
        cloudWatchLog: "CloudWatchLog",
        securityLake: "SecurityLake",
        prometheus: "Prometheus",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrometheusDirectQueryDataSource = {
  /**
   * The unique identifier of the IAM role that grants OpenSearch Service permission to access the
   * specified data source.
   */
  roleArn: string;
  /**
   * The unique identifier of the Amazon Managed Prometheus Workspace that is associated with the
   * specified data source.
   */
  workspaceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prometheusDirectQueryDataSourceSchema: Schema<PrometheusDirectQueryDataSource> =
  s.object<PrometheusDirectQueryDataSource>(
    {
      roleArn: s.string(),
      workspaceArn: s.string(),
      _keysMap: {
        roleArn: "RoleArn",
        workspaceArn: "WorkspaceArn",
      },
    },
    { additionalProperties: s.json() },
  );

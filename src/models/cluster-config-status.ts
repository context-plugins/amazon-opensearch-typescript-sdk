import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterConfigSchema, type ClusterConfig } from "./cluster-config.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type ClusterConfigStatus = {
  options: ClusterConfig;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterConfigStatusSchema: Schema<ClusterConfigStatus> = s.object<ClusterConfigStatus>(
  {
    options: clusterConfigSchema,
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

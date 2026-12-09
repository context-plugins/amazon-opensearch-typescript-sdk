import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deploymentStrategyOptionsSchema,
  type DeploymentStrategyOptions,
} from "./deployment-strategy-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type DeploymentStrategyOptionsStatus = {
  options: DeploymentStrategyOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentStrategyOptionsStatusSchema: Schema<DeploymentStrategyOptionsStatus> =
  s.object<DeploymentStrategyOptionsStatus>(
    {
      options: deploymentStrategyOptionsSchema,
      status: optionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

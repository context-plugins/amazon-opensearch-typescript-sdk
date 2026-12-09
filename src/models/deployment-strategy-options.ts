import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentStrategySchema, type DeploymentStrategy } from "./deployment-strategy.js";

export type DeploymentStrategyOptions = {
  /**
   * Specifies the deployment strategy for the domain. Valid values are Default and
   * CapacityOptimized.
   */
  deploymentStrategy: DeploymentStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentStrategyOptionsSchema: Schema<DeploymentStrategyOptions> =
  s.object<DeploymentStrategyOptions>(
    {
      deploymentStrategy: deploymentStrategySchema,
      _keysMap: {
        deploymentStrategy: "DeploymentStrategy",
      },
    },
    { additionalProperties: s.json() },
  );

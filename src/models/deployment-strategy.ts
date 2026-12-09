import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the deployment strategy for the domain. Valid values are Default and CapacityOptimized.
 */
export const DeploymentStrategy = {
  Default: "Default",
  CapacityOptimized: "CapacityOptimized",
} as const;
export type DeploymentStrategy = (typeof DeploymentStrategy)[keyof typeof DeploymentStrategy] | (string & {});

export const deploymentStrategySchema: EnumSchema<DeploymentStrategy> =
  s.enumOf<DeploymentStrategy>(DeploymentStrategy);

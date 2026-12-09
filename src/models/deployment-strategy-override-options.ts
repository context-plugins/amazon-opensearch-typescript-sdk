import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clonedBlueGreenOptionsSchema, type ClonedBlueGreenOptions } from "./cloned-blue-green-options.js";

export type DeploymentStrategyOverrideOptions = {
  /**
   * The deployment strategy to use for this operation. The only valid value is ClonedBlueGreen,
   * which creates a cloned cluster on the target version next to the primary cluster so that you
   * can validate it and shift traffic to it before you cut over.
   *
   * @default "ClonedBlueGreen"
   */
  deploymentStrategy?: "ClonedBlueGreen";
  clonedBlueGreenOptions?: ClonedBlueGreenOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentStrategyOverrideOptionsSchema: Schema<DeploymentStrategyOverrideOptions> =
  s.object<DeploymentStrategyOverrideOptions>(
    {
      deploymentStrategy: s.defaulted(s.literal("ClonedBlueGreen"), "ClonedBlueGreen"),
      clonedBlueGreenOptions: s.optional(s.lazy(() => clonedBlueGreenOptionsSchema)),
      _keysMap: {
        deploymentStrategy: "DeploymentStrategy",
        clonedBlueGreenOptions: "ClonedBlueGreenOptions",
      },
    },
    { additionalProperties: s.json() },
  );

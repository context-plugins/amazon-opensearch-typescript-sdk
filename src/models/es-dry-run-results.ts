import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsDryRunResults = {
  /**
   * Specifies the deployment mechanism through which the update shall be applied on the domain.
   * Possible responses are Blue/Green (The update will require a blue/green deployment.)
   * DynamicUpdate (The update can be applied in-place without a Blue/Green deployment required.)
   * Undetermined (The domain is undergoing an update which needs to complete before the deployment
   * type can be predicted.) None (The configuration change matches the current configuration and
   * will not result in any update.)
   */
  deploymentType?: string;
  /** Contains an optional message associated with the DryRunResults. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDryRunResultsSchema: Schema<EsDryRunResults> = s.object<EsDryRunResults>(
  {
    deploymentType: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      deploymentType: "DeploymentType",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);

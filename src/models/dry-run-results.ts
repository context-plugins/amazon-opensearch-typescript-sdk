import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DryRunResults = {
  /**
   * Specifies the way in which OpenSearch Service will apply an update. Possible values are:
   * Blue/Green - The update requires a blue/green deployment. DynamicUpdate - No blue/green
   * deployment required Undetermined - The domain is in the middle of an update and can't predict
   * the deployment type. Try again after the update is complete. None - The request doesn't include
   * any configuration changes.
   */
  deploymentType?: string;
  /** A message corresponding to the deployment type. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dryRunResultsSchema: Schema<DryRunResults> = s.object<DryRunResults>(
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

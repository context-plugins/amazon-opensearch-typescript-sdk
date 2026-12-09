import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deploymentStrategyOverrideOptionsSchema,
  type DeploymentStrategyOverrideOptions,
} from "./deployment-strategy-override-options.js";

export type EsUpgradeDomain201511Request = {
  domainName: string;
  /** The version of Elasticsearch that you intend to upgrade the domain to. */
  targetVersion: string;
  /**
   * This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed.
   * This will not actually perform the Upgrade.
   */
  performCheckOnly?: boolean;
  deploymentStrategyOptions?: DeploymentStrategyOverrideOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esUpgradeDomain201511RequestSchema: Schema<EsUpgradeDomain201511Request> =
  s.object<EsUpgradeDomain201511Request>(
    {
      domainName: s.string(),
      targetVersion: s.string(),
      performCheckOnly: s.optional(s.boolean()),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOverrideOptionsSchema)),
      _keysMap: {
        domainName: "DomainName",
        targetVersion: "TargetVersion",
        performCheckOnly: "PerformCheckOnly",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeProgressDetailsSchema, type ChangeProgressDetails } from "./change-progress-details.js";
import {
  deploymentStrategyOverrideOptionsSchema,
  type DeploymentStrategyOverrideOptions,
} from "./deployment-strategy-override-options.js";

export type UpgradeDomainResponse = {
  /** The unique identifier of the domain upgrade. */
  upgradeId?: string;
  /** The name of the domain that was upgraded. */
  domainName?: string;
  /** OpenSearch or Elasticsearch version that the domain was upgraded to. */
  targetVersion?: string;
  /** When true, indicates that an upgrade eligibility check was performed. */
  performCheckOnly?: boolean;
  /** The advanced options configuration for the domain. */
  advancedOptions?: Record<string, string>;
  deploymentStrategyOptions?: DeploymentStrategyOverrideOptions;
  changeProgressDetails?: ChangeProgressDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upgradeDomainResponseSchema: Schema<UpgradeDomainResponse> = s.object<UpgradeDomainResponse>(
  {
    upgradeId: s.optional(s.string()),
    domainName: s.optional(s.string()),
    targetVersion: s.optional(s.string()),
    performCheckOnly: s.optional(s.boolean()),
    advancedOptions: s.optional(s.record(s.string(), s.string())),
    deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOverrideOptionsSchema)),
    changeProgressDetails: s.optional(s.lazy(() => changeProgressDetailsSchema)),
    _keysMap: {
      upgradeId: "UpgradeId",
      domainName: "DomainName",
      targetVersion: "TargetVersion",
      performCheckOnly: "PerformCheckOnly",
      advancedOptions: "AdvancedOptions",
      deploymentStrategyOptions: "DeploymentStrategyOptions",
      changeProgressDetails: "ChangeProgressDetails",
    },
  },
  { additionalProperties: s.json() },
);

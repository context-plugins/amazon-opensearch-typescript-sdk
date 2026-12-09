import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deploymentStrategyOverrideOptionsSchema,
  type DeploymentStrategyOverrideOptions,
} from "./deployment-strategy-override-options.js";
import { esChangeProgressDetailsSchema, type EsChangeProgressDetails } from "./es-change-progress-details.js";

export type UpgradeElasticsearchDomainResponse = {
  domainName?: string;
  /** The version of Elasticsearch that you intend to upgrade the domain to. */
  targetVersion?: string;
  /**
   * This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed.
   * This will not actually perform the Upgrade.
   */
  performCheckOnly?: boolean;
  deploymentStrategyOptions?: DeploymentStrategyOverrideOptions;
  changeProgressDetails?: EsChangeProgressDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upgradeElasticsearchDomainResponseSchema: Schema<UpgradeElasticsearchDomainResponse> =
  s.object<UpgradeElasticsearchDomainResponse>(
    {
      domainName: s.optional(s.string()),
      targetVersion: s.optional(s.string()),
      performCheckOnly: s.optional(s.boolean()),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOverrideOptionsSchema)),
      changeProgressDetails: s.optional(s.lazy(() => esChangeProgressDetailsSchema)),
      _keysMap: {
        domainName: "DomainName",
        targetVersion: "TargetVersion",
        performCheckOnly: "PerformCheckOnly",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
        changeProgressDetails: "ChangeProgressDetails",
      },
    },
    { additionalProperties: s.json() },
  );

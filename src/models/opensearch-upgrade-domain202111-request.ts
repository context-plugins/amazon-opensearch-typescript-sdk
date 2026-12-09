import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deploymentStrategyOverrideOptionsSchema,
  type DeploymentStrategyOverrideOptions,
} from "./deployment-strategy-override-options.js";

export type OpensearchUpgradeDomain202111Request = {
  /** Name of the OpenSearch Service domain that you want to upgrade. */
  domainName: string;
  /**
   * OpenSearch or Elasticsearch version to which you want to upgrade, in the format Opensearch_X.Y
   * or Elasticsearch_X.Y.
   */
  targetVersion: string;
  /**
   * When true, indicates that an upgrade eligibility check needs to be performed. Does not actually
   * perform the upgrade.
   */
  performCheckOnly?: boolean;
  /**
   * Only supports the override_main_response_version parameter and not other advanced options. You
   * can only include this option when upgrading to an OpenSearch version. Specifies whether the
   * domain reports its version as 7.10 so that it continues to work with Elasticsearch OSS clients
   * and plugins.
   */
  advancedOptions?: Record<string, string>;
  deploymentStrategyOptions?: DeploymentStrategyOverrideOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchUpgradeDomain202111RequestSchema: Schema<OpensearchUpgradeDomain202111Request> =
  s.object<OpensearchUpgradeDomain202111Request>(
    {
      domainName: s.string(),
      targetVersion: s.string(),
      performCheckOnly: s.optional(s.boolean()),
      advancedOptions: s.optional(s.record(s.string(), s.string())),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOverrideOptionsSchema)),
      _keysMap: {
        domainName: "DomainName",
        targetVersion: "TargetVersion",
        performCheckOnly: "PerformCheckOnly",
        advancedOptions: "AdvancedOptions",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
      },
    },
    { additionalProperties: s.json() },
  );

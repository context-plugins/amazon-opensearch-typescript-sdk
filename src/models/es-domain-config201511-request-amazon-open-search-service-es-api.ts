import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedSnapshotPauseRequestOptionsSchema,
  type AutomatedSnapshotPauseRequestOptions,
} from "./automated-snapshot-pause-request-options.js";
import {
  deploymentStrategyOptionsSchema,
  type DeploymentStrategyOptions,
} from "./deployment-strategy-options.js";
import {
  elasticsearchClusterConfigSchema,
  type ElasticsearchClusterConfig,
} from "./elasticsearch-cluster-config.js";
import { engineModeVariantHonqyaSchema, type EngineModeVariantHonqya } from "./engine-mode-variant-honqya.js";
import {
  esAdvancedSecurityOptionsInputSchema,
  type EsAdvancedSecurityOptionsInput,
} from "./es-advanced-security-options-input.js";
import {
  esAutoTuneOptionsAmazonOpenSearchServiceEsApiSchema,
  type EsAutoTuneOptionsAmazonOpenSearchServiceEsApi,
} from "./es-auto-tune-options-amazon-open-search-service-es-api.js";
import { esCognitoOptionsSchema, type EsCognitoOptions } from "./es-cognito-options.js";
import { esDomainEndpointOptionsSchema, type EsDomainEndpointOptions } from "./es-domain-endpoint-options.js";
import { esEbsOptionsSchema, type EsEbsOptions } from "./es-ebs-options.js";
import {
  esEncryptionAtRestOptionsSchema,
  type EsEncryptionAtRestOptions,
} from "./es-encryption-at-rest-options.js";
import { esLogPublishingOptionSchema, type EsLogPublishingOption } from "./es-log-publishing-option.js";
import {
  esNodeToNodeEncryptionOptionsSchema,
  type EsNodeToNodeEncryptionOptions,
} from "./es-node-to-node-encryption-options.js";
import { esSnapshotOptionsSchema, type EsSnapshotOptions } from "./es-snapshot-options.js";
import { esVpcOptionsSchema, type EsVpcOptions } from "./es-vpc-options.js";
import { useCaseVariantHyrigbSchema, type UseCaseVariantHyrigb } from "./use-case-variant-hyrigb.js";

export type EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi = {
  elasticsearchClusterConfig?: ElasticsearchClusterConfig;
  ebsOptions?: EsEbsOptions;
  snapshotOptions?: EsSnapshotOptions;
  vpcOptions?: EsVpcOptions;
  cognitoOptions?: EsCognitoOptions;
  /**
   * Modifies the advanced option to allow references to indices in an HTTP request body. Must be
   * false when configuring access to individual sub-resources. By default, the value is true. See
   * Configuration Advanced Options for more information.
   */
  advancedOptions?: Record<string, string>;
  /** IAM access policy as a JSON-formatted string. */
  accessPolicies?: string;
  /**
   * Map of LogType and LogPublishingOption, each containing options to publish a given type of
   * Elasticsearch log.
   */
  logPublishingOptions?: Record<string, EsLogPublishingOption>;
  domainEndpointOptions?: EsDomainEndpointOptions;
  advancedSecurityOptions?: EsAdvancedSecurityOptionsInput;
  nodeToNodeEncryptionOptions?: EsNodeToNodeEncryptionOptions;
  encryptionAtRestOptions?: EsEncryptionAtRestOptions;
  autoTuneOptions?: EsAutoTuneOptionsAmazonOpenSearchServiceEsApi;
  /**
   * This flag, when set to True, specifies whether the UpdateElasticsearchDomain request should
   * return the results of validation checks without actually applying the change. This flag, when
   * set to True, specifies the deployment mechanism through which the update shall be applied on
   * the domain. This will not actually perform the Update.
   */
  dryRun?: boolean;
  deploymentStrategyOptions?: DeploymentStrategyOptions;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseRequestOptions;
  /** The primary use case for the domain. For valid values, see DomainUseCase. */
  useCase?: UseCaseVariantHyrigb;
  /** The engine mode for the domain. For valid values and requirements, see DomainEngineMode. */
  engineMode?: EngineModeVariantHonqya;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainConfig201511RequestAmazonOpenSearchServiceEsApiSchema: Schema<EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi> =
  s.object<EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi>(
    {
      elasticsearchClusterConfig: s.optional(s.lazy(() => elasticsearchClusterConfigSchema)),
      ebsOptions: s.optional(s.lazy(() => esEbsOptionsSchema)),
      snapshotOptions: s.optional(s.lazy(() => esSnapshotOptionsSchema)),
      vpcOptions: s.optional(s.lazy(() => esVpcOptionsSchema)),
      cognitoOptions: s.optional(s.lazy(() => esCognitoOptionsSchema)),
      advancedOptions: s.optional(s.record(s.string(), s.string())),
      accessPolicies: s.optional(s.string()),
      logPublishingOptions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => esLogPublishingOptionSchema),
        ),
      ),
      domainEndpointOptions: s.optional(s.lazy(() => esDomainEndpointOptionsSchema)),
      advancedSecurityOptions: s.optional(s.lazy(() => esAdvancedSecurityOptionsInputSchema)),
      nodeToNodeEncryptionOptions: s.optional(s.lazy(() => esNodeToNodeEncryptionOptionsSchema)),
      encryptionAtRestOptions: s.optional(s.lazy(() => esEncryptionAtRestOptionsSchema)),
      autoTuneOptions: s.optional(s.lazy(() => esAutoTuneOptionsAmazonOpenSearchServiceEsApiSchema)),
      dryRun: s.optional(s.boolean()),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOptionsSchema)),
      automatedSnapshotPauseOptions: s.optional(s.lazy(() => automatedSnapshotPauseRequestOptionsSchema)),
      useCase: s.optional(s.lazy(() => useCaseVariantHyrigbSchema)),
      engineMode: s.optional(s.lazy(() => engineModeVariantHonqyaSchema)),
      _keysMap: {
        elasticsearchClusterConfig: "ElasticsearchClusterConfig",
        ebsOptions: "EBSOptions",
        snapshotOptions: "SnapshotOptions",
        vpcOptions: "VPCOptions",
        cognitoOptions: "CognitoOptions",
        advancedOptions: "AdvancedOptions",
        accessPolicies: "AccessPolicies",
        logPublishingOptions: "LogPublishingOptions",
        domainEndpointOptions: "DomainEndpointOptions",
        advancedSecurityOptions: "AdvancedSecurityOptions",
        nodeToNodeEncryptionOptions: "NodeToNodeEncryptionOptions",
        encryptionAtRestOptions: "EncryptionAtRestOptions",
        autoTuneOptions: "AutoTuneOptions",
        dryRun: "DryRun",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
        automatedSnapshotPauseOptions: "AutomatedSnapshotPauseOptions",
        useCase: "UseCase",
        engineMode: "EngineMode",
      },
    },
    { additionalProperties: s.json() },
  );

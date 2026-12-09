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
import { esAutoTuneOptionsInputSchema, type EsAutoTuneOptionsInput } from "./es-auto-tune-options-input.js";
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
import { esTagSchema, type EsTag } from "./es-tag.js";
import { esVpcOptionsSchema, type EsVpcOptions } from "./es-vpc-options.js";
import { useCaseVariantHyrigbSchema, type UseCaseVariantHyrigb } from "./use-case-variant-hyrigb.js";

export type EsDomain201511Request = {
  /**
   * The name of the Elasticsearch domain that you are creating. Domain names are unique across the
   * domains owned by an account within an AWS region. Domain names must start with a lowercase
   * letter and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).
   */
  domainName: string;
  /**
   * String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For
   * more information, see Creating Elasticsearch Domains in the Amazon Elasticsearch Service
   * Developer Guide.
   */
  elasticsearchVersion?: string;
  elasticsearchClusterConfig?: ElasticsearchClusterConfig;
  ebsOptions?: EsEbsOptions;
  /** IAM access policy as a JSON-formatted string. */
  accessPolicies?: string;
  snapshotOptions?: EsSnapshotOptions;
  vpcOptions?: EsVpcOptions;
  cognitoOptions?: EsCognitoOptions;
  encryptionAtRestOptions?: EsEncryptionAtRestOptions;
  nodeToNodeEncryptionOptions?: EsNodeToNodeEncryptionOptions;
  /**
   * Option to allow references to indices in an HTTP request body. Must be false when configuring
   * access to individual sub-resources. By default, the value is true. See Configuration Advanced
   * Options for more information.
   */
  advancedOptions?: Record<string, string>;
  /**
   * Map of LogType and LogPublishingOption, each containing options to publish a given type of
   * Elasticsearch log.
   */
  logPublishingOptions?: Record<string, EsLogPublishingOption>;
  domainEndpointOptions?: EsDomainEndpointOptions;
  advancedSecurityOptions?: EsAdvancedSecurityOptionsInput;
  autoTuneOptions?: EsAutoTuneOptionsInput;
  /** A list of Tag added during domain creation. */
  tagList?: EsTag[];
  deploymentStrategyOptions?: DeploymentStrategyOptions;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseRequestOptions;
  /** The primary use case for the domain. For valid values, see DomainUseCase. */
  useCase?: UseCaseVariantHyrigb;
  /** The engine mode for the domain. For valid values and requirements, see DomainEngineMode. */
  engineMode?: EngineModeVariantHonqya;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomain201511RequestSchema: Schema<EsDomain201511Request> = s.object<EsDomain201511Request>(
  {
    domainName: s.string(),
    elasticsearchVersion: s.optional(s.string()),
    elasticsearchClusterConfig: s.optional(s.lazy(() => elasticsearchClusterConfigSchema)),
    ebsOptions: s.optional(s.lazy(() => esEbsOptionsSchema)),
    accessPolicies: s.optional(s.string()),
    snapshotOptions: s.optional(s.lazy(() => esSnapshotOptionsSchema)),
    vpcOptions: s.optional(s.lazy(() => esVpcOptionsSchema)),
    cognitoOptions: s.optional(s.lazy(() => esCognitoOptionsSchema)),
    encryptionAtRestOptions: s.optional(s.lazy(() => esEncryptionAtRestOptionsSchema)),
    nodeToNodeEncryptionOptions: s.optional(s.lazy(() => esNodeToNodeEncryptionOptionsSchema)),
    advancedOptions: s.optional(s.record(s.string(), s.string())),
    logPublishingOptions: s.optional(
      s.record(
        s.string(),
        s.lazy(() => esLogPublishingOptionSchema),
      ),
    ),
    domainEndpointOptions: s.optional(s.lazy(() => esDomainEndpointOptionsSchema)),
    advancedSecurityOptions: s.optional(s.lazy(() => esAdvancedSecurityOptionsInputSchema)),
    autoTuneOptions: s.optional(s.lazy(() => esAutoTuneOptionsInputSchema)),
    tagList: s.optional(s.array(s.lazy(() => esTagSchema))),
    deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOptionsSchema)),
    automatedSnapshotPauseOptions: s.optional(s.lazy(() => automatedSnapshotPauseRequestOptionsSchema)),
    useCase: s.optional(s.lazy(() => useCaseVariantHyrigbSchema)),
    engineMode: s.optional(s.lazy(() => engineModeVariantHonqyaSchema)),
    _keysMap: {
      domainName: "DomainName",
      elasticsearchVersion: "ElasticsearchVersion",
      elasticsearchClusterConfig: "ElasticsearchClusterConfig",
      ebsOptions: "EBSOptions",
      accessPolicies: "AccessPolicies",
      snapshotOptions: "SnapshotOptions",
      vpcOptions: "VPCOptions",
      cognitoOptions: "CognitoOptions",
      encryptionAtRestOptions: "EncryptionAtRestOptions",
      nodeToNodeEncryptionOptions: "NodeToNodeEncryptionOptions",
      advancedOptions: "AdvancedOptions",
      logPublishingOptions: "LogPublishingOptions",
      domainEndpointOptions: "DomainEndpointOptions",
      advancedSecurityOptions: "AdvancedSecurityOptions",
      autoTuneOptions: "AutoTuneOptions",
      tagList: "TagList",
      deploymentStrategyOptions: "DeploymentStrategyOptions",
      automatedSnapshotPauseOptions: "AutomatedSnapshotPauseOptions",
      useCase: "UseCase",
      engineMode: "EngineMode",
    },
  },
  { additionalProperties: s.json() },
);

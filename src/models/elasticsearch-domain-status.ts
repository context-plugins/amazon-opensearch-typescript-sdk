import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedSnapshotPauseOptionsSchema,
  type AutomatedSnapshotPauseOptions,
} from "./automated-snapshot-pause-options.js";
import {
  deploymentStrategyOptionsSchema,
  type DeploymentStrategyOptions,
} from "./deployment-strategy-options.js";
import { domainProcessingStatusSchema, type DomainProcessingStatus } from "./domain-processing-status.js";
import {
  elasticsearchClusterConfigSchema,
  type ElasticsearchClusterConfig,
} from "./elasticsearch-cluster-config.js";
import {
  engineModeAmazonOpenSearchServiceEsApiSchema,
  type EngineModeAmazonOpenSearchServiceEsApi,
} from "./engine-mode-amazon-open-search-service-es-api.js";
import {
  esAdvancedSecurityOptionsSchema,
  type EsAdvancedSecurityOptions,
} from "./es-advanced-security-options.js";
import {
  esAutoTuneOptionsOutputSchema,
  type EsAutoTuneOptionsOutput,
} from "./es-auto-tune-options-output.js";
import { esChangeProgressDetailsSchema, type EsChangeProgressDetails } from "./es-change-progress-details.js";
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
import {
  esServiceSoftwareOptionsSchema,
  type EsServiceSoftwareOptions,
} from "./es-service-software-options.js";
import { esSnapshotOptionsSchema, type EsSnapshotOptions } from "./es-snapshot-options.js";
import { esVpcDerivedInfoSchema, type EsVpcDerivedInfo } from "./es-vpc-derived-info.js";
import { modifyingPropertiesSchema, type ModifyingProperties } from "./modifying-properties.js";
import {
  useCaseAmazonOpenSearchServiceEsApiSchema,
  type UseCaseAmazonOpenSearchServiceEsApi,
} from "./use-case-amazon-open-search-service-es-api.js";

export type ElasticsearchDomainStatus = {
  /** The unique identifier for the specified Elasticsearch domain. */
  domainId: string;
  /**
   * The name of an Elasticsearch domain. Domain names are unique across the domains owned by an
   * account within an AWS region. Domain names start with a letter or number and can contain the
   * following characters: a-z (lowercase), 0-9, and - (hyphen).
   */
  domainName: string;
  /**
   * The Amazon resource name (ARN) of an Elasticsearch domain. See Identifiers for IAM Entities in
   * Using AWS Identity and Access Management for more information.
   */
  arn: string;
  /**
   * The domain creation status. True if the creation of an Elasticsearch domain is complete. False
   * if domain creation is still in progress.
   */
  created?: boolean;
  /**
   * The domain deletion status. True if a delete request has been received for the domain but
   * resource cleanup is still in progress. False if the domain has not been deleted. Once domain
   * deletion is complete, the status of the domain is no longer returned.
   */
  deleted?: boolean;
  /** The Elasticsearch domain endpoint that you use to submit index and search requests. */
  endpoint?: string;
  /**
   * Map containing the Elasticsearch domain endpoints used to submit index and search requests.
   * Example key, value:
   * 'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com'.
   */
  endpoints?: Record<string, string>;
  /**
   * The status of the Elasticsearch domain configuration. True if Amazon Elasticsearch Service is
   * processing configuration changes. False if the configuration is active.
   */
  processing?: boolean;
  /**
   * The status of an Elasticsearch domain version upgrade. True if Amazon Elasticsearch Service is
   * undergoing a version upgrade. False if the configuration is active.
   */
  upgradeProcessing?: boolean;
  elasticsearchVersion?: string;
  elasticsearchClusterConfig: ElasticsearchClusterConfig;
  ebsOptions?: EsEbsOptions;
  /** IAM access policy as a JSON-formatted string. */
  accessPolicies?: string;
  snapshotOptions?: EsSnapshotOptions;
  vpcOptions?: EsVpcDerivedInfo;
  cognitoOptions?: EsCognitoOptions;
  encryptionAtRestOptions?: EsEncryptionAtRestOptions;
  nodeToNodeEncryptionOptions?: EsNodeToNodeEncryptionOptions;
  /** Specifies the status of the AdvancedOptions */
  advancedOptions?: Record<string, string>;
  /** Log publishing options for the given domain. */
  logPublishingOptions?: Record<string, EsLogPublishingOption>;
  serviceSoftwareOptions?: EsServiceSoftwareOptions;
  domainEndpointOptions?: EsDomainEndpointOptions;
  advancedSecurityOptions?: EsAdvancedSecurityOptions;
  autoTuneOptions?: EsAutoTuneOptionsOutput;
  changeProgressDetails?: EsChangeProgressDetails;
  /** The status of any changes that are currently in progress for the domain. */
  domainProcessingStatus?: DomainProcessingStatus;
  /** Information about the domain properties that are currently being modified. */
  modifyingProperties?: ModifyingProperties[];
  deploymentStrategyOptions?: DeploymentStrategyOptions;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseOptions;
  /** The primary use case for the domain. */
  useCase?: UseCaseAmazonOpenSearchServiceEsApi;
  /** The engine mode for the domain. */
  engineMode?: EngineModeAmazonOpenSearchServiceEsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchDomainStatusSchema: Schema<ElasticsearchDomainStatus> =
  s.object<ElasticsearchDomainStatus>(
    {
      domainId: s.string(),
      domainName: s.string(),
      arn: s.string(),
      created: s.optional(s.boolean()),
      deleted: s.optional(s.boolean()),
      endpoint: s.optional(s.string()),
      endpoints: s.optional(s.record(s.string(), s.string())),
      processing: s.optional(s.boolean()),
      upgradeProcessing: s.optional(s.boolean()),
      elasticsearchVersion: s.optional(s.string()),
      elasticsearchClusterConfig: elasticsearchClusterConfigSchema,
      ebsOptions: s.optional(s.lazy(() => esEbsOptionsSchema)),
      accessPolicies: s.optional(s.string()),
      snapshotOptions: s.optional(s.lazy(() => esSnapshotOptionsSchema)),
      vpcOptions: s.optional(s.lazy(() => esVpcDerivedInfoSchema)),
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
      serviceSoftwareOptions: s.optional(s.lazy(() => esServiceSoftwareOptionsSchema)),
      domainEndpointOptions: s.optional(s.lazy(() => esDomainEndpointOptionsSchema)),
      advancedSecurityOptions: s.optional(s.lazy(() => esAdvancedSecurityOptionsSchema)),
      autoTuneOptions: s.optional(s.lazy(() => esAutoTuneOptionsOutputSchema)),
      changeProgressDetails: s.optional(s.lazy(() => esChangeProgressDetailsSchema)),
      domainProcessingStatus: s.optional(s.lazy(() => domainProcessingStatusSchema)),
      modifyingProperties: s.optional(s.array(s.lazy(() => modifyingPropertiesSchema))),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOptionsSchema)),
      automatedSnapshotPauseOptions: s.optional(s.lazy(() => automatedSnapshotPauseOptionsSchema)),
      useCase: s.optional(s.lazy(() => useCaseAmazonOpenSearchServiceEsApiSchema)),
      engineMode: s.optional(s.lazy(() => engineModeAmazonOpenSearchServiceEsApiSchema)),
      _keysMap: {
        domainId: "DomainId",
        domainName: "DomainName",
        arn: "ARN",
        created: "Created",
        deleted: "Deleted",
        endpoint: "Endpoint",
        endpoints: "Endpoints",
        processing: "Processing",
        upgradeProcessing: "UpgradeProcessing",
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
        serviceSoftwareOptions: "ServiceSoftwareOptions",
        domainEndpointOptions: "DomainEndpointOptions",
        advancedSecurityOptions: "AdvancedSecurityOptions",
        autoTuneOptions: "AutoTuneOptions",
        changeProgressDetails: "ChangeProgressDetails",
        domainProcessingStatus: "DomainProcessingStatus",
        modifyingProperties: "ModifyingProperties",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
        automatedSnapshotPauseOptions: "AutomatedSnapshotPauseOptions",
        useCase: "UseCase",
        engineMode: "EngineMode",
      },
    },
    { additionalProperties: s.json() },
  );

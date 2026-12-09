import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedSecurityOptionsSchema, type AdvancedSecurityOptions } from "./advanced-security-options.js";
import { aimlOptionsOutputSchema, type AimlOptionsOutput } from "./aiml-options-output.js";
import { autoTuneOptionsOutputSchema, type AutoTuneOptionsOutput } from "./auto-tune-options-output.js";
import {
  automatedSnapshotPauseOptionsSchema,
  type AutomatedSnapshotPauseOptions,
} from "./automated-snapshot-pause-options.js";
import { changeProgressDetailsSchema, type ChangeProgressDetails } from "./change-progress-details.js";
import { clusterConfigSchema, type ClusterConfig } from "./cluster-config.js";
import { cognitoOptionsSchema, type CognitoOptions } from "./cognito-options.js";
import {
  deploymentStrategyOptionsSchema,
  type DeploymentStrategyOptions,
} from "./deployment-strategy-options.js";
import { domainEndpointOptionsSchema, type DomainEndpointOptions } from "./domain-endpoint-options.js";
import { domainProcessingStatusSchema, type DomainProcessingStatus } from "./domain-processing-status.js";
import { ebsOptionsSchema, type EbsOptions } from "./ebs-options.js";
import { encryptionAtRestOptionsSchema, type EncryptionAtRestOptions } from "./encryption-at-rest-options.js";
import {
  engineModeAmazonOpenSearchServiceEsApiSchema,
  type EngineModeAmazonOpenSearchServiceEsApi,
} from "./engine-mode-amazon-open-search-service-es-api.js";
import { identityCenterOptionsSchema, type IdentityCenterOptions } from "./identity-center-options.js";
import {
  ipAddressTypeAmazonOpenSearchServiceOpenSearchApiSchema,
  type IpAddressTypeAmazonOpenSearchServiceOpenSearchApi,
} from "./ip-address-type-amazon-open-search-service-open-search-api.js";
import { logPublishingOptionSchema, type LogPublishingOption } from "./log-publishing-option.js";
import { modifyingPropertiesSchema, type ModifyingProperties } from "./modifying-properties.js";
import {
  nodeToNodeEncryptionOptionsSchema,
  type NodeToNodeEncryptionOptions,
} from "./node-to-node-encryption-options.js";
import { offPeakWindowOptionsSchema, type OffPeakWindowOptions } from "./off-peak-window-options.js";
import { serviceSoftwareOptionsSchema, type ServiceSoftwareOptions } from "./service-software-options.js";
import { snapshotOptionsSchema, type SnapshotOptions } from "./snapshot-options.js";
import { softwareUpdateOptionsSchema, type SoftwareUpdateOptions } from "./software-update-options.js";
import {
  useCaseAmazonOpenSearchServiceEsApiSchema,
  type UseCaseAmazonOpenSearchServiceEsApi,
} from "./use-case-amazon-open-search-service-es-api.js";
import { vpcDerivedInfoSchema, type VpcDerivedInfo } from "./vpc-derived-info.js";

export type DomainStatus = {
  /** Unique identifier for the domain. */
  domainId: string;
  /**
   * Name of the domain. Domain names are unique across all domains owned by the same account within
   * an Amazon Web Services Region.
   */
  domainName: string;
  /**
   * The Amazon Resource Name (ARN) of the domain. For more information, see IAM identifiers in the
   * Amazon Web Services Identity and Access Management User Guide.
   */
  arn: string;
  /**
   * Creation status of an OpenSearch Service domain. True if domain creation is complete. False if
   * domain creation is still in progress.
   */
  created?: boolean;
  /**
   * Deletion status of an OpenSearch Service domain. True if domain deletion is complete. False if
   * domain deletion is still in progress. Once deletion is complete, the status of the domain is no
   * longer returned.
   */
  deleted?: boolean;
  /**
   * Domain-specific endpoint used to submit index, search, and data upload requests to the domain.
   */
  endpoint?: string;
  /**
   * If IPAddressType to set to dualstack, a version 2 domain endpoint is provisioned. This endpoint
   * functions like a normal endpoint, except that it works with both IPv4 and IPv6 IP addresses.
   * Normal endpoints work only with IPv4 IP addresses.
   */
  endpointV2?: string;
  /**
   * The key-value pair that exists if the OpenSearch Service domain uses VPC endpoints. For
   * example: IPv4 IP addresses -
   * 'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com' Dual stack IP
   * addresses - 'vpcv2':'vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.aos.us-east-1.on.aws'
   */
  endpoints?: Record<string, string>;
  /** The dual stack hosted zone ID for the domain. */
  domainEndpointV2HostedZoneId?: string;
  /**
   * The status of the domain configuration. True if OpenSearch Service is processing configuration
   * changes. False if the configuration is active.
   */
  processing?: boolean;
  /**
   * The status of a domain version upgrade to a new version of OpenSearch or Elasticsearch. True if
   * OpenSearch Service is in the process of a version upgrade. False if the configuration is
   * active.
   */
  upgradeProcessing?: boolean;
  /**
   * Version of OpenSearch or Elasticsearch that the domain is running, in the format
   * Elasticsearch_X.Y or OpenSearch_X.Y.
   */
  engineVersion?: string;
  clusterConfig: ClusterConfig;
  ebsOptions?: EbsOptions;
  /**
   * Identity and Access Management (IAM) policy document specifying the access policies for the
   * domain.
   */
  accessPolicies?: string;
  /** The type of IP addresses supported by the endpoint for the domain. */
  ipAddressType?: IpAddressTypeAmazonOpenSearchServiceOpenSearchApi;
  snapshotOptions?: SnapshotOptions;
  vpcOptions?: VpcDerivedInfo;
  cognitoOptions?: CognitoOptions;
  encryptionAtRestOptions?: EncryptionAtRestOptions;
  nodeToNodeEncryptionOptions?: NodeToNodeEncryptionOptions;
  /** Key-value pairs that specify advanced configuration options. */
  advancedOptions?: Record<string, string>;
  /** Log publishing options for the domain. */
  logPublishingOptions?: Record<string, LogPublishingOption>;
  serviceSoftwareOptions?: ServiceSoftwareOptions;
  domainEndpointOptions?: DomainEndpointOptions;
  advancedSecurityOptions?: AdvancedSecurityOptions;
  identityCenterOptions?: IdentityCenterOptions;
  autoTuneOptions?: AutoTuneOptionsOutput;
  changeProgressDetails?: ChangeProgressDetails;
  offPeakWindowOptions?: OffPeakWindowOptions;
  softwareUpdateOptions?: SoftwareUpdateOptions;
  /** The status of any changes that are currently in progress for the domain. */
  domainProcessingStatus?: DomainProcessingStatus;
  /** Information about the domain properties that are currently being modified. */
  modifyingProperties?: ModifyingProperties[];
  aimlOptions?: AimlOptionsOutput;
  deploymentStrategyOptions?: DeploymentStrategyOptions;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseOptions;
  /** The primary use case for the domain. */
  useCase?: UseCaseAmazonOpenSearchServiceEsApi;
  /** The engine mode for the domain. */
  engineMode?: EngineModeAmazonOpenSearchServiceEsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainStatusSchema: Schema<DomainStatus> = s.object<DomainStatus>(
  {
    domainId: s.string(),
    domainName: s.string(),
    arn: s.string(),
    created: s.optional(s.boolean()),
    deleted: s.optional(s.boolean()),
    endpoint: s.optional(s.string()),
    endpointV2: s.optional(s.string()),
    endpoints: s.optional(s.record(s.string(), s.string())),
    domainEndpointV2HostedZoneId: s.optional(s.string()),
    processing: s.optional(s.boolean()),
    upgradeProcessing: s.optional(s.boolean()),
    engineVersion: s.optional(s.string()),
    clusterConfig: clusterConfigSchema,
    ebsOptions: s.optional(s.lazy(() => ebsOptionsSchema)),
    accessPolicies: s.optional(s.string()),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonOpenSearchServiceOpenSearchApiSchema)),
    snapshotOptions: s.optional(s.lazy(() => snapshotOptionsSchema)),
    vpcOptions: s.optional(s.lazy(() => vpcDerivedInfoSchema)),
    cognitoOptions: s.optional(s.lazy(() => cognitoOptionsSchema)),
    encryptionAtRestOptions: s.optional(s.lazy(() => encryptionAtRestOptionsSchema)),
    nodeToNodeEncryptionOptions: s.optional(s.lazy(() => nodeToNodeEncryptionOptionsSchema)),
    advancedOptions: s.optional(s.record(s.string(), s.string())),
    logPublishingOptions: s.optional(
      s.record(
        s.string(),
        s.lazy(() => logPublishingOptionSchema),
      ),
    ),
    serviceSoftwareOptions: s.optional(s.lazy(() => serviceSoftwareOptionsSchema)),
    domainEndpointOptions: s.optional(s.lazy(() => domainEndpointOptionsSchema)),
    advancedSecurityOptions: s.optional(s.lazy(() => advancedSecurityOptionsSchema)),
    identityCenterOptions: s.optional(s.lazy(() => identityCenterOptionsSchema)),
    autoTuneOptions: s.optional(s.lazy(() => autoTuneOptionsOutputSchema)),
    changeProgressDetails: s.optional(s.lazy(() => changeProgressDetailsSchema)),
    offPeakWindowOptions: s.optional(s.lazy(() => offPeakWindowOptionsSchema)),
    softwareUpdateOptions: s.optional(s.lazy(() => softwareUpdateOptionsSchema)),
    domainProcessingStatus: s.optional(s.lazy(() => domainProcessingStatusSchema)),
    modifyingProperties: s.optional(s.array(s.lazy(() => modifyingPropertiesSchema))),
    aimlOptions: s.optional(s.lazy(() => aimlOptionsOutputSchema)),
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
      endpointV2: "EndpointV2",
      endpoints: "Endpoints",
      domainEndpointV2HostedZoneId: "DomainEndpointV2HostedZoneId",
      processing: "Processing",
      upgradeProcessing: "UpgradeProcessing",
      engineVersion: "EngineVersion",
      clusterConfig: "ClusterConfig",
      ebsOptions: "EBSOptions",
      accessPolicies: "AccessPolicies",
      ipAddressType: "IPAddressType",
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
      identityCenterOptions: "IdentityCenterOptions",
      autoTuneOptions: "AutoTuneOptions",
      changeProgressDetails: "ChangeProgressDetails",
      offPeakWindowOptions: "OffPeakWindowOptions",
      softwareUpdateOptions: "SoftwareUpdateOptions",
      domainProcessingStatus: "DomainProcessingStatus",
      modifyingProperties: "ModifyingProperties",
      aimlOptions: "AIMLOptions",
      deploymentStrategyOptions: "DeploymentStrategyOptions",
      automatedSnapshotPauseOptions: "AutomatedSnapshotPauseOptions",
      useCase: "UseCase",
      engineMode: "EngineMode",
    },
  },
  { additionalProperties: s.json() },
);

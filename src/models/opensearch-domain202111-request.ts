import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advancedSecurityOptionsInputSchema,
  type AdvancedSecurityOptionsInput,
} from "./advanced-security-options-input.js";
import { aimlOptionsInputSchema, type AimlOptionsInput } from "./aiml-options-input.js";
import { autoTuneOptionsInputSchema, type AutoTuneOptionsInput } from "./auto-tune-options-input.js";
import {
  automatedSnapshotPauseRequestOptionsSchema,
  type AutomatedSnapshotPauseRequestOptions,
} from "./automated-snapshot-pause-request-options.js";
import { clusterConfigSchema, type ClusterConfig } from "./cluster-config.js";
import { cognitoOptionsSchema, type CognitoOptions } from "./cognito-options.js";
import {
  deploymentStrategyOptionsSchema,
  type DeploymentStrategyOptions,
} from "./deployment-strategy-options.js";
import { domainEndpointOptionsSchema, type DomainEndpointOptions } from "./domain-endpoint-options.js";
import { ebsOptionsSchema, type EbsOptions } from "./ebs-options.js";
import { encryptionAtRestOptionsSchema, type EncryptionAtRestOptions } from "./encryption-at-rest-options.js";
import {
  engineModeOpensearchDomain202111RequestSchema,
  type EngineModeOpensearchDomain202111Request,
} from "./engine-mode-opensearch-domain202111-request.js";
import {
  identityCenterOptionsInputSchema,
  type IdentityCenterOptionsInput,
} from "./identity-center-options-input.js";
import {
  ipAddressTypeOpensearchDomain202111RequestSchema,
  type IpAddressTypeOpensearchDomain202111Request,
} from "./ip-address-type-opensearch-domain202111-request.js";
import { logPublishingOptionSchema, type LogPublishingOption } from "./log-publishing-option.js";
import {
  nodeToNodeEncryptionOptionsSchema,
  type NodeToNodeEncryptionOptions,
} from "./node-to-node-encryption-options.js";
import { offPeakWindowOptionsSchema, type OffPeakWindowOptions } from "./off-peak-window-options.js";
import { snapshotOptionsSchema, type SnapshotOptions } from "./snapshot-options.js";
import { softwareUpdateOptionsSchema, type SoftwareUpdateOptions } from "./software-update-options.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  useCaseOpensearchDomain202111RequestSchema,
  type UseCaseOpensearchDomain202111Request,
} from "./use-case-opensearch-domain202111-request.js";
import { vpcOptionsSchema, type VpcOptions } from "./vpc-options.js";

export type OpensearchDomain202111Request = {
  /**
   * Name of the OpenSearch Service domain to create. Domain names are unique across the domains
   * owned by an account within an Amazon Web Services Region.
   */
  domainName: string;
  /**
   * String of format Elasticsearch_X.Y or OpenSearch_X.Y to specify the engine version for the
   * OpenSearch Service domain. For example, OpenSearch_1.0 or Elasticsearch_7.9. For more
   * information, see Creating and managing Amazon OpenSearch Service domains.
   */
  engineVersion?: string;
  clusterConfig?: ClusterConfig;
  ebsOptions?: EbsOptions;
  /**
   * Identity and Access Management (IAM) policy document specifying the access policies for the new
   * domain.
   */
  accessPolicies?: string;
  /**
   * Specify either dual stack or IPv4 as your IP address type. Dual stack allows you to share
   * domain resources across IPv4 and IPv6 address types, and is the recommended option. If you set
   * your IP address type to dual stack, you can't change your address type later.
   */
  ipAddressType?: IpAddressTypeOpensearchDomain202111Request;
  snapshotOptions?: SnapshotOptions;
  vpcOptions?: VpcOptions;
  cognitoOptions?: CognitoOptions;
  encryptionAtRestOptions?: EncryptionAtRestOptions;
  nodeToNodeEncryptionOptions?: NodeToNodeEncryptionOptions;
  /**
   * Key-value pairs to specify advanced configuration options. The following key-value pairs are
   * supported: "rest.action.multi.allow_explicit_index": "true" | "false" - Note the use of a
   * string rather than a boolean. Specifies whether explicit references to indexes are allowed
   * inside the body of HTTP requests. If you want to configure access policies for domain
   * sub-resources, such as specific indexes and domain APIs, you must disable this property.
   * Default is true. "indices.fielddata.cache.size": "80" - Note the use of a string rather than a
   * boolean. Specifies the percentage of heap space allocate
   */
  advancedOptions?: Record<string, string>;
  /** Key-value pairs to configure log publishing. */
  logPublishingOptions?: Record<string, LogPublishingOption>;
  domainEndpointOptions?: DomainEndpointOptions;
  advancedSecurityOptions?: AdvancedSecurityOptionsInput;
  identityCenterOptions?: IdentityCenterOptionsInput;
  /** List of tags to add to the domain upon creation. */
  tagList?: Tag[];
  autoTuneOptions?: AutoTuneOptionsInput;
  offPeakWindowOptions?: OffPeakWindowOptions;
  softwareUpdateOptions?: SoftwareUpdateOptions;
  aimlOptions?: AimlOptionsInput;
  deploymentStrategyOptions?: DeploymentStrategyOptions;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseRequestOptions;
  /** The primary use case for the domain. For valid values, see DomainUseCase. */
  useCase?: UseCaseOpensearchDomain202111Request;
  /** The engine mode for the domain. For valid values and requirements, see EngineMode. */
  engineMode?: EngineModeOpensearchDomain202111Request;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomain202111RequestSchema: Schema<OpensearchDomain202111Request> =
  s.object<OpensearchDomain202111Request>(
    {
      domainName: s.string(),
      engineVersion: s.optional(s.string()),
      clusterConfig: s.optional(s.lazy(() => clusterConfigSchema)),
      ebsOptions: s.optional(s.lazy(() => ebsOptionsSchema)),
      accessPolicies: s.optional(s.string()),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeOpensearchDomain202111RequestSchema)),
      snapshotOptions: s.optional(s.lazy(() => snapshotOptionsSchema)),
      vpcOptions: s.optional(s.lazy(() => vpcOptionsSchema)),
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
      domainEndpointOptions: s.optional(s.lazy(() => domainEndpointOptionsSchema)),
      advancedSecurityOptions: s.optional(s.lazy(() => advancedSecurityOptionsInputSchema)),
      identityCenterOptions: s.optional(s.lazy(() => identityCenterOptionsInputSchema)),
      tagList: s.optional(s.array(s.lazy(() => tagSchema))),
      autoTuneOptions: s.optional(s.lazy(() => autoTuneOptionsInputSchema)),
      offPeakWindowOptions: s.optional(s.lazy(() => offPeakWindowOptionsSchema)),
      softwareUpdateOptions: s.optional(s.lazy(() => softwareUpdateOptionsSchema)),
      aimlOptions: s.optional(s.lazy(() => aimlOptionsInputSchema)),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOptionsSchema)),
      automatedSnapshotPauseOptions: s.optional(s.lazy(() => automatedSnapshotPauseRequestOptionsSchema)),
      useCase: s.optional(s.lazy(() => useCaseOpensearchDomain202111RequestSchema)),
      engineMode: s.optional(s.lazy(() => engineModeOpensearchDomain202111RequestSchema)),
      _keysMap: {
        domainName: "DomainName",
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
        domainEndpointOptions: "DomainEndpointOptions",
        advancedSecurityOptions: "AdvancedSecurityOptions",
        identityCenterOptions: "IdentityCenterOptions",
        tagList: "TagList",
        autoTuneOptions: "AutoTuneOptions",
        offPeakWindowOptions: "OffPeakWindowOptions",
        softwareUpdateOptions: "SoftwareUpdateOptions",
        aimlOptions: "AIMLOptions",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
        automatedSnapshotPauseOptions: "AutomatedSnapshotPauseOptions",
        useCase: "UseCase",
        engineMode: "EngineMode",
      },
    },
    { additionalProperties: s.json() },
  );

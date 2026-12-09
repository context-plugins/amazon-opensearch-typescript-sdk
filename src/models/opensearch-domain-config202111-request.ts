import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advancedSecurityOptionsInputSchema,
  type AdvancedSecurityOptionsInput,
} from "./advanced-security-options-input.js";
import { aimlOptionsInputSchema, type AimlOptionsInput } from "./aiml-options-input.js";
import { autoTuneOptionsSchema, type AutoTuneOptions } from "./auto-tune-options.js";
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
import { dryRunModeSchema, type DryRunMode } from "./dry-run-mode.js";
import { ebsOptionsSchema, type EbsOptions } from "./ebs-options.js";
import { encryptionAtRestOptionsSchema, type EncryptionAtRestOptions } from "./encryption-at-rest-options.js";
import { engineModeSchema, type EngineMode } from "./engine-mode.js";
import {
  identityCenterOptionsInputSchema,
  type IdentityCenterOptionsInput,
} from "./identity-center-options-input.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";
import { logPublishingOptionSchema, type LogPublishingOption } from "./log-publishing-option.js";
import {
  nodeToNodeEncryptionOptionsSchema,
  type NodeToNodeEncryptionOptions,
} from "./node-to-node-encryption-options.js";
import { offPeakWindowOptionsSchema, type OffPeakWindowOptions } from "./off-peak-window-options.js";
import { snapshotOptionsSchema, type SnapshotOptions } from "./snapshot-options.js";
import { softwareUpdateOptionsSchema, type SoftwareUpdateOptions } from "./software-update-options.js";
import { useCaseSchema, type UseCase } from "./use-case.js";
import { vpcOptionsSchema, type VpcOptions } from "./vpc-options.js";

export type OpensearchDomainConfig202111Request = {
  clusterConfig?: ClusterConfig;
  ebsOptions?: EbsOptions;
  snapshotOptions?: SnapshotOptions;
  vpcOptions?: VpcOptions;
  cognitoOptions?: CognitoOptions;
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
  /** Identity and Access Management (IAM) access policy as a JSON-formatted string. */
  accessPolicies?: string;
  /**
   * Specify either dual stack or IPv4 as your IP address type. Dual stack allows you to share
   * domain resources across IPv4 and IPv6 address types, and is the recommended option. If your IP
   * address type is currently set to dual stack, you can't change it.
   */
  ipAddressType?: IpAddressType;
  /** Options to publish OpenSearch logs to Amazon CloudWatch Logs. */
  logPublishingOptions?: Record<string, LogPublishingOption>;
  encryptionAtRestOptions?: EncryptionAtRestOptions;
  domainEndpointOptions?: DomainEndpointOptions;
  nodeToNodeEncryptionOptions?: NodeToNodeEncryptionOptions;
  advancedSecurityOptions?: AdvancedSecurityOptionsInput;
  identityCenterOptions?: IdentityCenterOptionsInput;
  autoTuneOptions?: AutoTuneOptions;
  /**
   * This flag, when set to True, specifies whether the UpdateDomain request should return the
   * results of a dry run analysis without actually applying the change. A dry run determines what
   * type of deployment the update will cause.
   */
  dryRun?: boolean;
  /**
   * The type of dry run to perform. Basic only returns the type of deployment (blue/green or
   * dynamic) that the update will cause. Verbose runs an additional check to validate the changes
   * you're making. For more information, see Validating a domain update.
   */
  dryRunMode?: DryRunMode;
  offPeakWindowOptions?: OffPeakWindowOptions;
  softwareUpdateOptions?: SoftwareUpdateOptions;
  aimlOptions?: AimlOptionsInput;
  deploymentStrategyOptions?: DeploymentStrategyOptions;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseRequestOptions;
  /** The primary use case for the domain. For valid values, see DomainUseCase. */
  useCase?: UseCase;
  /**
   * The engine mode for the domain. The engine mode can't be changed after the domain is created.
   * For valid values, see EngineMode.
   */
  engineMode?: EngineMode;
  /**
   * A list of advisory warning codes to accept for this configuration change. By default, any
   * advisory warning blocks the change. Include the code of each warning you want to accept so the
   * change can proceed. You can find warning codes in the ValidationFailures list returned by
   * DescribeDomainChangeProgress and DescribeDryRunProgress. Critical validation failures cannot be
   * accepted and always block the change. If you omit this parameter or pass an empty list, all
   * warnings block the change. For more information, see Validating a domain update.
   */
  acceptedWarnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainConfig202111RequestSchema: Schema<OpensearchDomainConfig202111Request> =
  s.object<OpensearchDomainConfig202111Request>(
    {
      clusterConfig: s.optional(s.lazy(() => clusterConfigSchema)),
      ebsOptions: s.optional(s.lazy(() => ebsOptionsSchema)),
      snapshotOptions: s.optional(s.lazy(() => snapshotOptionsSchema)),
      vpcOptions: s.optional(s.lazy(() => vpcOptionsSchema)),
      cognitoOptions: s.optional(s.lazy(() => cognitoOptionsSchema)),
      advancedOptions: s.optional(s.record(s.string(), s.string())),
      accessPolicies: s.optional(s.string()),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
      logPublishingOptions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => logPublishingOptionSchema),
        ),
      ),
      encryptionAtRestOptions: s.optional(s.lazy(() => encryptionAtRestOptionsSchema)),
      domainEndpointOptions: s.optional(s.lazy(() => domainEndpointOptionsSchema)),
      nodeToNodeEncryptionOptions: s.optional(s.lazy(() => nodeToNodeEncryptionOptionsSchema)),
      advancedSecurityOptions: s.optional(s.lazy(() => advancedSecurityOptionsInputSchema)),
      identityCenterOptions: s.optional(s.lazy(() => identityCenterOptionsInputSchema)),
      autoTuneOptions: s.optional(s.lazy(() => autoTuneOptionsSchema)),
      dryRun: s.optional(s.boolean()),
      dryRunMode: s.optional(s.lazy(() => dryRunModeSchema)),
      offPeakWindowOptions: s.optional(s.lazy(() => offPeakWindowOptionsSchema)),
      softwareUpdateOptions: s.optional(s.lazy(() => softwareUpdateOptionsSchema)),
      aimlOptions: s.optional(s.lazy(() => aimlOptionsInputSchema)),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOptionsSchema)),
      automatedSnapshotPauseOptions: s.optional(s.lazy(() => automatedSnapshotPauseRequestOptionsSchema)),
      useCase: s.optional(s.lazy(() => useCaseSchema)),
      engineMode: s.optional(s.lazy(() => engineModeSchema)),
      acceptedWarnings: s.optional(s.array(s.string())),
      _keysMap: {
        clusterConfig: "ClusterConfig",
        ebsOptions: "EBSOptions",
        snapshotOptions: "SnapshotOptions",
        vpcOptions: "VPCOptions",
        cognitoOptions: "CognitoOptions",
        advancedOptions: "AdvancedOptions",
        accessPolicies: "AccessPolicies",
        ipAddressType: "IPAddressType",
        logPublishingOptions: "LogPublishingOptions",
        encryptionAtRestOptions: "EncryptionAtRestOptions",
        domainEndpointOptions: "DomainEndpointOptions",
        nodeToNodeEncryptionOptions: "NodeToNodeEncryptionOptions",
        advancedSecurityOptions: "AdvancedSecurityOptions",
        identityCenterOptions: "IdentityCenterOptions",
        autoTuneOptions: "AutoTuneOptions",
        dryRun: "DryRun",
        dryRunMode: "DryRunMode",
        offPeakWindowOptions: "OffPeakWindowOptions",
        softwareUpdateOptions: "SoftwareUpdateOptions",
        aimlOptions: "AIMLOptions",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
        automatedSnapshotPauseOptions: "AutomatedSnapshotPauseOptions",
        useCase: "UseCase",
        engineMode: "EngineMode",
        acceptedWarnings: "AcceptedWarnings",
      },
    },
    { additionalProperties: s.json() },
  );

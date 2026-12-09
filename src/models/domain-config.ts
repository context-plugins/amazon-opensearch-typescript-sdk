import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPoliciesStatusSchema, type AccessPoliciesStatus } from "./access-policies-status.js";
import { advancedOptionsStatusSchema, type AdvancedOptionsStatus } from "./advanced-options-status.js";
import {
  advancedSecurityOptionsStatusSchema,
  type AdvancedSecurityOptionsStatus,
} from "./advanced-security-options-status.js";
import { aimlOptionsStatusSchema, type AimlOptionsStatus } from "./aiml-options-status.js";
import { autoTuneOptionsStatusSchema, type AutoTuneOptionsStatus } from "./auto-tune-options-status.js";
import {
  automatedSnapshotPauseOptionsStatusSchema,
  type AutomatedSnapshotPauseOptionsStatus,
} from "./automated-snapshot-pause-options-status.js";
import { changeProgressDetailsSchema, type ChangeProgressDetails } from "./change-progress-details.js";
import { clusterConfigStatusSchema, type ClusterConfigStatus } from "./cluster-config-status.js";
import { cognitoOptionsStatusSchema, type CognitoOptionsStatus } from "./cognito-options-status.js";
import {
  deploymentStrategyOptionsStatusSchema,
  type DeploymentStrategyOptionsStatus,
} from "./deployment-strategy-options-status.js";
import {
  domainEndpointOptionsStatusSchema,
  type DomainEndpointOptionsStatus,
} from "./domain-endpoint-options-status.js";
import { ebsOptionsStatusSchema, type EbsOptionsStatus } from "./ebs-options-status.js";
import {
  encryptionAtRestOptionsStatusSchema,
  type EncryptionAtRestOptionsStatus,
} from "./encryption-at-rest-options-status.js";
import { engineModeStatusSchema, type EngineModeStatus } from "./engine-mode-status.js";
import {
  identityCenterOptionsStatusSchema,
  type IdentityCenterOptionsStatus,
} from "./identity-center-options-status.js";
import { ipAddressTypeStatusSchema, type IpAddressTypeStatus } from "./ip-address-type-status.js";
import {
  logPublishingOptionsStatusSchema,
  type LogPublishingOptionsStatus,
} from "./log-publishing-options-status.js";
import { modifyingPropertiesSchema, type ModifyingProperties } from "./modifying-properties.js";
import {
  nodeToNodeEncryptionOptionsStatusSchema,
  type NodeToNodeEncryptionOptionsStatus,
} from "./node-to-node-encryption-options-status.js";
import {
  offPeakWindowOptionsStatusSchema,
  type OffPeakWindowOptionsStatus,
} from "./off-peak-window-options-status.js";
import { snapshotOptionsStatusSchema, type SnapshotOptionsStatus } from "./snapshot-options-status.js";
import {
  softwareUpdateOptionsStatusSchema,
  type SoftwareUpdateOptionsStatus,
} from "./software-update-options-status.js";
import { useCaseStatusSchema, type UseCaseStatus } from "./use-case-status.js";
import { versionStatusSchema, type VersionStatus } from "./version-status.js";
import { vpcDerivedInfoStatusSchema, type VpcDerivedInfoStatus } from "./vpc-derived-info-status.js";

export type DomainConfig = {
  engineVersion?: VersionStatus;
  clusterConfig?: ClusterConfigStatus;
  ebsOptions?: EbsOptionsStatus;
  accessPolicies?: AccessPoliciesStatus;
  ipAddressType?: IpAddressTypeStatus;
  snapshotOptions?: SnapshotOptionsStatus;
  vpcOptions?: VpcDerivedInfoStatus;
  cognitoOptions?: CognitoOptionsStatus;
  encryptionAtRestOptions?: EncryptionAtRestOptionsStatus;
  nodeToNodeEncryptionOptions?: NodeToNodeEncryptionOptionsStatus;
  advancedOptions?: AdvancedOptionsStatus;
  logPublishingOptions?: LogPublishingOptionsStatus;
  domainEndpointOptions?: DomainEndpointOptionsStatus;
  advancedSecurityOptions?: AdvancedSecurityOptionsStatus;
  identityCenterOptions?: IdentityCenterOptionsStatus;
  autoTuneOptions?: AutoTuneOptionsStatus;
  changeProgressDetails?: ChangeProgressDetails;
  offPeakWindowOptions?: OffPeakWindowOptionsStatus;
  softwareUpdateOptions?: SoftwareUpdateOptionsStatus;
  /** Information about the domain properties that are currently being modified. */
  modifyingProperties?: ModifyingProperties[];
  aimlOptions?: AimlOptionsStatus;
  deploymentStrategyOptions?: DeploymentStrategyOptionsStatus;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseOptionsStatus;
  useCase?: UseCaseStatus;
  engineMode?: EngineModeStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainConfigSchema: Schema<DomainConfig> = s.object<DomainConfig>(
  {
    engineVersion: s.optional(s.lazy(() => versionStatusSchema)),
    clusterConfig: s.optional(s.lazy(() => clusterConfigStatusSchema)),
    ebsOptions: s.optional(s.lazy(() => ebsOptionsStatusSchema)),
    accessPolicies: s.optional(s.lazy(() => accessPoliciesStatusSchema)),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeStatusSchema)),
    snapshotOptions: s.optional(s.lazy(() => snapshotOptionsStatusSchema)),
    vpcOptions: s.optional(s.lazy(() => vpcDerivedInfoStatusSchema)),
    cognitoOptions: s.optional(s.lazy(() => cognitoOptionsStatusSchema)),
    encryptionAtRestOptions: s.optional(s.lazy(() => encryptionAtRestOptionsStatusSchema)),
    nodeToNodeEncryptionOptions: s.optional(s.lazy(() => nodeToNodeEncryptionOptionsStatusSchema)),
    advancedOptions: s.optional(s.lazy(() => advancedOptionsStatusSchema)),
    logPublishingOptions: s.optional(s.lazy(() => logPublishingOptionsStatusSchema)),
    domainEndpointOptions: s.optional(s.lazy(() => domainEndpointOptionsStatusSchema)),
    advancedSecurityOptions: s.optional(s.lazy(() => advancedSecurityOptionsStatusSchema)),
    identityCenterOptions: s.optional(s.lazy(() => identityCenterOptionsStatusSchema)),
    autoTuneOptions: s.optional(s.lazy(() => autoTuneOptionsStatusSchema)),
    changeProgressDetails: s.optional(s.lazy(() => changeProgressDetailsSchema)),
    offPeakWindowOptions: s.optional(s.lazy(() => offPeakWindowOptionsStatusSchema)),
    softwareUpdateOptions: s.optional(s.lazy(() => softwareUpdateOptionsStatusSchema)),
    modifyingProperties: s.optional(s.array(s.lazy(() => modifyingPropertiesSchema))),
    aimlOptions: s.optional(s.lazy(() => aimlOptionsStatusSchema)),
    deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOptionsStatusSchema)),
    automatedSnapshotPauseOptions: s.optional(s.lazy(() => automatedSnapshotPauseOptionsStatusSchema)),
    useCase: s.optional(s.lazy(() => useCaseStatusSchema)),
    engineMode: s.optional(s.lazy(() => engineModeStatusSchema)),
    _keysMap: {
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
      autoTuneOptions: "AutoTuneOptions",
      changeProgressDetails: "ChangeProgressDetails",
      offPeakWindowOptions: "OffPeakWindowOptions",
      softwareUpdateOptions: "SoftwareUpdateOptions",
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

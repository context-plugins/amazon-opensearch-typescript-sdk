import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advancedSecurityOptionsStatusSchema,
  type AdvancedSecurityOptionsStatus,
} from "./advanced-security-options-status.js";
import { autoTuneOptionsStatusSchema, type AutoTuneOptionsStatus } from "./auto-tune-options-status.js";
import {
  automatedSnapshotPauseOptionsStatusSchema,
  type AutomatedSnapshotPauseOptionsStatus,
} from "./automated-snapshot-pause-options-status.js";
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
  elasticsearchClusterConfigStatusSchema,
  type ElasticsearchClusterConfigStatus,
} from "./elasticsearch-cluster-config-status.js";
import {
  elasticsearchVersionStatusSchema,
  type ElasticsearchVersionStatus,
} from "./elasticsearch-version-status.js";
import {
  encryptionAtRestOptionsStatusSchema,
  type EncryptionAtRestOptionsStatus,
} from "./encryption-at-rest-options-status.js";
import { engineModeStatusSchema, type EngineModeStatus } from "./engine-mode-status.js";
import { esAccessPoliciesStatusSchema, type EsAccessPoliciesStatus } from "./es-access-policies-status.js";
import { esAdvancedOptionsStatusSchema, type EsAdvancedOptionsStatus } from "./es-advanced-options-status.js";
import { esChangeProgressDetailsSchema, type EsChangeProgressDetails } from "./es-change-progress-details.js";
import {
  esLogPublishingOptionsStatusSchema,
  type EsLogPublishingOptionsStatus,
} from "./es-log-publishing-options-status.js";
import { modifyingPropertiesSchema, type ModifyingProperties } from "./modifying-properties.js";
import {
  nodeToNodeEncryptionOptionsStatusSchema,
  type NodeToNodeEncryptionOptionsStatus,
} from "./node-to-node-encryption-options-status.js";
import { snapshotOptionsStatusSchema, type SnapshotOptionsStatus } from "./snapshot-options-status.js";
import { useCaseStatusSchema, type UseCaseStatus } from "./use-case-status.js";
import { vpcDerivedInfoStatusSchema, type VpcDerivedInfoStatus } from "./vpc-derived-info-status.js";

export type ElasticsearchDomainConfig = {
  elasticsearchVersion?: ElasticsearchVersionStatus;
  elasticsearchClusterConfig?: ElasticsearchClusterConfigStatus;
  ebsOptions?: EbsOptionsStatus;
  accessPolicies?: EsAccessPoliciesStatus;
  snapshotOptions?: SnapshotOptionsStatus;
  vpcOptions?: VpcDerivedInfoStatus;
  cognitoOptions?: CognitoOptionsStatus;
  encryptionAtRestOptions?: EncryptionAtRestOptionsStatus;
  nodeToNodeEncryptionOptions?: NodeToNodeEncryptionOptionsStatus;
  advancedOptions?: EsAdvancedOptionsStatus;
  logPublishingOptions?: EsLogPublishingOptionsStatus;
  domainEndpointOptions?: DomainEndpointOptionsStatus;
  advancedSecurityOptions?: AdvancedSecurityOptionsStatus;
  autoTuneOptions?: AutoTuneOptionsStatus;
  changeProgressDetails?: EsChangeProgressDetails;
  /** Information about the domain properties that are currently being modified. */
  modifyingProperties?: ModifyingProperties[];
  deploymentStrategyOptions?: DeploymentStrategyOptionsStatus;
  automatedSnapshotPauseOptions?: AutomatedSnapshotPauseOptionsStatus;
  useCase?: UseCaseStatus;
  engineMode?: EngineModeStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchDomainConfigSchema: Schema<ElasticsearchDomainConfig> =
  s.object<ElasticsearchDomainConfig>(
    {
      elasticsearchVersion: s.optional(s.lazy(() => elasticsearchVersionStatusSchema)),
      elasticsearchClusterConfig: s.optional(s.lazy(() => elasticsearchClusterConfigStatusSchema)),
      ebsOptions: s.optional(s.lazy(() => ebsOptionsStatusSchema)),
      accessPolicies: s.optional(s.lazy(() => esAccessPoliciesStatusSchema)),
      snapshotOptions: s.optional(s.lazy(() => snapshotOptionsStatusSchema)),
      vpcOptions: s.optional(s.lazy(() => vpcDerivedInfoStatusSchema)),
      cognitoOptions: s.optional(s.lazy(() => cognitoOptionsStatusSchema)),
      encryptionAtRestOptions: s.optional(s.lazy(() => encryptionAtRestOptionsStatusSchema)),
      nodeToNodeEncryptionOptions: s.optional(s.lazy(() => nodeToNodeEncryptionOptionsStatusSchema)),
      advancedOptions: s.optional(s.lazy(() => esAdvancedOptionsStatusSchema)),
      logPublishingOptions: s.optional(s.lazy(() => esLogPublishingOptionsStatusSchema)),
      domainEndpointOptions: s.optional(s.lazy(() => domainEndpointOptionsStatusSchema)),
      advancedSecurityOptions: s.optional(s.lazy(() => advancedSecurityOptionsStatusSchema)),
      autoTuneOptions: s.optional(s.lazy(() => autoTuneOptionsStatusSchema)),
      changeProgressDetails: s.optional(s.lazy(() => esChangeProgressDetailsSchema)),
      modifyingProperties: s.optional(s.array(s.lazy(() => modifyingPropertiesSchema))),
      deploymentStrategyOptions: s.optional(s.lazy(() => deploymentStrategyOptionsStatusSchema)),
      automatedSnapshotPauseOptions: s.optional(s.lazy(() => automatedSnapshotPauseOptionsStatusSchema)),
      useCase: s.optional(s.lazy(() => useCaseStatusSchema)),
      engineMode: s.optional(s.lazy(() => engineModeStatusSchema)),
      _keysMap: {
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
        changeProgressDetails: "ChangeProgressDetails",
        modifyingProperties: "ModifyingProperties",
        deploymentStrategyOptions: "DeploymentStrategyOptions",
        automatedSnapshotPauseOptions: "AutomatedSnapshotPauseOptions",
        useCase: "UseCase",
        engineMode: "EngineMode",
      },
    },
    { additionalProperties: s.json() },
  );

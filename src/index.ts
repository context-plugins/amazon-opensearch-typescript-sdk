export { AmazonOpensearchClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AccessPolicy } from "./resources/access-policy.js";
export { Capability } from "./resources/capability.js";
export { Collection } from "./resources/collection.js";
export { CollectionGroup } from "./resources/collection-group.js";
export { Config } from "./resources/config.js";
export { DataSourceApi } from "./resources/data-source-api.js";
export { Domain } from "./resources/domain.js";
export { Es } from "./resources/es.js";
export { Index } from "./resources/index.js";
export { IngestionJob } from "./resources/ingestion-job.js";
export { IngestionStream } from "./resources/ingestion-stream.js";
export { LifecyclePolicy } from "./resources/lifecycle-policy.js";
export { OpenSearch } from "./resources/open-search.js";
export { Operations } from "./resources/operations.js";
export { Osis } from "./resources/osis.js";
export { Packages } from "./resources/packages.js";
export { Replication } from "./resources/replication.js";
export { SecurityConfig } from "./resources/security-config.js";
export { SecurityPolicy } from "./resources/security-policy.js";
export { Tags } from "./resources/tags.js";
export { TagsRemoval } from "./resources/tags-removal.js";

export { aimlOptionsInputSchema, type AimlOptionsInput } from "./models/aiml-options-input.js";
export { aimlOptionsOutputSchema, type AimlOptionsOutput } from "./models/aiml-options-output.js";
export { aimlOptionsStatusSchema, type AimlOptionsStatus } from "./models/aiml-options-status.js";
export { awsDomainInformationSchema, type AwsDomainInformation } from "./models/aws-domain-information.js";
export {
  acceptInboundConnectionResponseSchema,
  type AcceptInboundConnectionResponse,
} from "./models/accept-inbound-connection-response.js";
export {
  acceptInboundCrossClusterSearchConnectionResponseSchema,
  type AcceptInboundCrossClusterSearchConnectionResponse,
} from "./models/accept-inbound-cross-cluster-search-connection-response.js";
export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { accessPoliciesStatusSchema, type AccessPoliciesStatus } from "./models/access-policies-status.js";
export { accessPolicyDetailSchema, type AccessPolicyDetail } from "./models/access-policy-detail.js";
export { accessPolicyStatsSchema, type AccessPolicyStats } from "./models/access-policy-stats.js";
export { accessPolicySummarySchema, type AccessPolicySummary } from "./models/access-policy-summary.js";
export { accountSettingsDetailSchema, type AccountSettingsDetail } from "./models/account-settings-detail.js";
export { Action, actionSchema } from "./models/action.js";
export { ActionType, actionTypeSchema } from "./models/action-type.js";
export {
  ActionTypeAmazonOpenSearchServiceOperationsApi,
  actionTypeAmazonOpenSearchServiceOperationsApiSchema,
} from "./models/action-type-amazon-open-search-service-operations-api.js";
export {
  ActionAmazonOpenSearchServiceOperationsApi,
  actionAmazonOpenSearchServiceOperationsApiSchema,
} from "./models/action-amazon-open-search-service-operations-api.js";
export {
  ActionGetDomainMaintenanceStatusResponse,
  actionGetDomainMaintenanceStatusResponseSchema,
} from "./models/action-get-domain-maintenance-status-response.js";
export {
  addDataSourceResponseSchema,
  type AddDataSourceResponse,
} from "./models/add-data-source-response.js";
export {
  addDirectQueryDataSourceResponseSchema,
  type AddDirectQueryDataSourceResponse,
} from "./models/add-direct-query-data-source-response.js";
export {
  addReplicationPeerResponseSchema,
  type AddReplicationPeerResponse,
} from "./models/add-replication-peer-response.js";
export { additionalLimitSchema, type AdditionalLimit } from "./models/additional-limit.js";
export { advancedOptionsStatusSchema, type AdvancedOptionsStatus } from "./models/advanced-options-status.js";
export {
  advancedSecurityOptionsSchema,
  type AdvancedSecurityOptions,
} from "./models/advanced-security-options.js";
export {
  advancedSecurityOptionsInputSchema,
  type AdvancedSecurityOptionsInput,
} from "./models/advanced-security-options-input.js";
export {
  advancedSecurityOptionsStatusSchema,
  type AdvancedSecurityOptionsStatus,
} from "./models/advanced-security-options-status.js";
export { aossConflictExceptionSchema, type AossConflictException } from "./models/aoss-conflict-exception.js";
export {
  aossConflictExceptionErrorSchema,
  type AossConflictExceptionError,
} from "./models/aoss-conflict-exception-error.js";
export { aossGetIndexResponseSchema, type AossGetIndexResponse } from "./models/aoss-get-index-response.js";
export {
  aossResourceNotFoundExceptionSchema,
  type AossResourceNotFoundException,
} from "./models/aoss-resource-not-found-exception.js";
export {
  aossResourceNotFoundExceptionErrorSchema,
  type AossResourceNotFoundExceptionError,
} from "./models/aoss-resource-not-found-exception-error.js";
export {
  aossServiceQuotaExceededExceptionSchema,
  type AossServiceQuotaExceededException,
} from "./models/aoss-service-quota-exceeded-exception.js";
export {
  aossServiceQuotaExceededExceptionErrorSchema,
  type AossServiceQuotaExceededExceptionError,
} from "./models/aoss-service-quota-exceeded-exception-error.js";
export { aossTagSchema, type AossTag } from "./models/aoss-tag.js";
export {
  aossValidationExceptionSchema,
  type AossValidationException,
} from "./models/aoss-validation-exception.js";
export {
  aossValidationExceptionErrorSchema,
  type AossValidationExceptionError,
} from "./models/aoss-validation-exception-error.js";
export { appConfigSchema, type AppConfig } from "./models/app-config.js";
export { applicationSummarySchema, type ApplicationSummary } from "./models/application-summary.js";
export {
  associatePackageResponseSchema,
  type AssociatePackageResponse,
} from "./models/associate-package-response.js";
export {
  associatePackagesResponseSchema,
  type AssociatePackagesResponse,
} from "./models/associate-packages-response.js";
export {
  attachDataSourceResponseSchema,
  type AttachDataSourceResponse,
} from "./models/attach-data-source-response.js";
export {
  authorizeVpcEndpointAccessResponseSchema,
  type AuthorizeVpcEndpointAccessResponse,
} from "./models/authorize-vpc-endpoint-access-response.js";
export { authorizedPrincipalSchema, type AuthorizedPrincipal } from "./models/authorized-principal.js";
export { autoTuneSchema, type AutoTune } from "./models/auto-tune.js";
export { autoTuneDetailsSchema, type AutoTuneDetails } from "./models/auto-tune-details.js";
export {
  autoTuneMaintenanceScheduleSchema,
  type AutoTuneMaintenanceSchedule,
} from "./models/auto-tune-maintenance-schedule.js";
export { autoTuneOptionsSchema, type AutoTuneOptions } from "./models/auto-tune-options.js";
export { autoTuneOptionsInputSchema, type AutoTuneOptionsInput } from "./models/auto-tune-options-input.js";
export {
  autoTuneOptionsOutputSchema,
  type AutoTuneOptionsOutput,
} from "./models/auto-tune-options-output.js";
export {
  autoTuneOptionsStatusSchema,
  type AutoTuneOptionsStatus,
} from "./models/auto-tune-options-status.js";
export { autoTuneStatusSchema, type AutoTuneStatus } from "./models/auto-tune-status.js";
export { AutoTuneType, autoTuneTypeSchema } from "./models/auto-tune-type.js";
export {
  AutoTuneTypeEsAutoTune,
  autoTuneTypeEsAutoTuneSchema,
} from "./models/auto-tune-type-es-auto-tune.js";
export {
  automatedSnapshotPauseOptionsSchema,
  type AutomatedSnapshotPauseOptions,
} from "./models/automated-snapshot-pause-options.js";
export {
  automatedSnapshotPauseOptionsStatusSchema,
  type AutomatedSnapshotPauseOptionsStatus,
} from "./models/automated-snapshot-pause-options-status.js";
export {
  automatedSnapshotPauseRequestOptionsSchema,
  type AutomatedSnapshotPauseRequestOptions,
} from "./models/automated-snapshot-pause-request-options.js";
export { availabilityZoneInfoSchema, type AvailabilityZoneInfo } from "./models/availability-zone-info.js";
export { baseExceptionSchema, type BaseException } from "./models/base-exception.js";
export { baseExceptionErrorSchema, type BaseExceptionError } from "./models/base-exception-error.js";
export {
  batchGetCollectionGroupRequestSchema,
  type BatchGetCollectionGroupRequest,
} from "./models/batch-get-collection-group-request.js";
export {
  batchGetCollectionGroupResponseSchema,
  type BatchGetCollectionGroupResponse,
} from "./models/batch-get-collection-group-response.js";
export {
  batchGetCollectionRequestSchema,
  type BatchGetCollectionRequest,
} from "./models/batch-get-collection-request.js";
export {
  batchGetCollectionResponseSchema,
  type BatchGetCollectionResponse,
} from "./models/batch-get-collection-response.js";
export {
  batchGetEffectiveLifecyclePolicyRequestSchema,
  type BatchGetEffectiveLifecyclePolicyRequest,
} from "./models/batch-get-effective-lifecycle-policy-request.js";
export {
  batchGetEffectiveLifecyclePolicyResponseSchema,
  type BatchGetEffectiveLifecyclePolicyResponse,
} from "./models/batch-get-effective-lifecycle-policy-response.js";
export {
  batchGetLifecyclePolicyRequestSchema,
  type BatchGetLifecyclePolicyRequest,
} from "./models/batch-get-lifecycle-policy-request.js";
export {
  batchGetLifecyclePolicyResponseSchema,
  type BatchGetLifecyclePolicyResponse,
} from "./models/batch-get-lifecycle-policy-response.js";
export {
  batchGetVpcEndpointRequestSchema,
  type BatchGetVpcEndpointRequest,
} from "./models/batch-get-vpc-endpoint-request.js";
export {
  batchGetVpcEndpointResponseSchema,
  type BatchGetVpcEndpointResponse,
} from "./models/batch-get-vpc-endpoint-response.js";
export { bufferOptionsSchema, type BufferOptions } from "./models/buffer-options.js";
export {
  cancelDomainConfigChangeResponseSchema,
  type CancelDomainConfigChangeResponse,
} from "./models/cancel-domain-config-change-response.js";
export {
  cancelElasticsearchServiceSoftwareUpdateResponseSchema,
  type CancelElasticsearchServiceSoftwareUpdateResponse,
} from "./models/cancel-elasticsearch-service-software-update-response.js";
export {
  cancelIngestionJobRequestSchema,
  type CancelIngestionJobRequest,
} from "./models/cancel-ingestion-job-request.js";
export {
  cancelIngestionJobResponseSchema,
  type CancelIngestionJobResponse,
} from "./models/cancel-ingestion-job-response.js";
export {
  cancelServiceSoftwareUpdateResponseSchema,
  type CancelServiceSoftwareUpdateResponse,
} from "./models/cancel-service-software-update-response.js";
export {
  cancelledChangePropertySchema,
  type CancelledChangeProperty,
} from "./models/cancelled-change-property.js";
export {
  capabilityBaseRequestConfigSchema,
  type CapabilityBaseRequestConfig,
} from "./models/capability-base-request-config.js";
export {
  capabilityBaseResponseConfigSchema,
  type CapabilityBaseResponseConfig,
} from "./models/capability-base-response-config.js";
export {
  capabilityExtendedResponseConfigSchema,
  type CapabilityExtendedResponseConfig,
} from "./models/capability-extended-response-config.js";
export { capabilityFailureSchema, type CapabilityFailure } from "./models/capability-failure.js";
export { capacityDetailsSchema, type CapacityDetails } from "./models/capacity-details.js";
export { capacityLimitsSchema, type CapacityLimits } from "./models/capacity-limits.js";
export { categoryDiffResultSchema, type CategoryDiffResult } from "./models/category-diff-result.js";
export { changeProgressDetailsSchema, type ChangeProgressDetails } from "./models/change-progress-details.js";
export { changeProgressStageSchema, type ChangeProgressStage } from "./models/change-progress-stage.js";
export { changeProgressStatusSchema, type ChangeProgressStatus } from "./models/change-progress-status.js";
export {
  changeProgressStatusDetailsSchema,
  type ChangeProgressStatusDetails,
} from "./models/change-progress-status-details.js";
export {
  clonedBlueGreenOptionsSchema,
  type ClonedBlueGreenOptions,
} from "./models/cloned-blue-green-options.js";
export {
  clonedBlueGreenScheduledActionSchema,
  type ClonedBlueGreenScheduledAction,
} from "./models/cloned-blue-green-scheduled-action.js";
export {
  clonedBlueGreenUpgradeDetailsSchema,
  type ClonedBlueGreenUpgradeDetails,
} from "./models/cloned-blue-green-upgrade-details.js";
export {
  cloudWatchDirectQueryDataSourceSchema,
  type CloudWatchDirectQueryDataSource,
} from "./models/cloud-watch-direct-query-data-source.js";
export {
  cloudWatchLogDestinationSchema,
  type CloudWatchLogDestination,
} from "./models/cloud-watch-log-destination.js";
export { clusterConfigSchema, type ClusterConfig } from "./models/cluster-config.js";
export { clusterConfigStatusSchema, type ClusterConfigStatus } from "./models/cluster-config-status.js";
export { ClusterHealth, clusterHealthSchema } from "./models/cluster-health.js";
export { cognitoOptionsSchema, type CognitoOptions } from "./models/cognito-options.js";
export { cognitoOptionsStatusSchema, type CognitoOptionsStatus } from "./models/cognito-options-status.js";
export { coldStorageOptionsSchema, type ColdStorageOptions } from "./models/cold-storage-options.js";
export { collectionDetailSchema, type CollectionDetail } from "./models/collection-detail.js";
export { collectionErrorDetailSchema, type CollectionErrorDetail } from "./models/collection-error-detail.js";
export { collectionFiltersSchema, type CollectionFilters } from "./models/collection-filters.js";
export {
  collectionGroupCapacityLimitsSchema,
  type CollectionGroupCapacityLimits,
} from "./models/collection-group-capacity-limits.js";
export { collectionGroupDetailSchema, type CollectionGroupDetail } from "./models/collection-group-detail.js";
export {
  collectionGroupErrorDetailSchema,
  type CollectionGroupErrorDetail,
} from "./models/collection-group-error-detail.js";
export {
  collectionGroupSummarySchema,
  type CollectionGroupSummary,
} from "./models/collection-group-summary.js";
export { collectionSummarySchema, type CollectionSummary } from "./models/collection-summary.js";
export {
  compareDomainConfigurationResponseSchema,
  type CompareDomainConfigurationResponse,
} from "./models/compare-domain-configuration-response.js";
export { compatibleVersionsMapSchema, type CompatibleVersionsMap } from "./models/compatible-versions-map.js";
export { ConfigChangeStatus, configChangeStatusSchema } from "./models/config-change-status.js";
export {
  ConfigurationRequirement,
  configurationRequirementSchema,
} from "./models/configuration-requirement.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { ConnectionMode, connectionModeSchema } from "./models/connection-mode.js";
export { connectionPropertiesSchema, type ConnectionProperties } from "./models/connection-properties.js";
export {
  createAccessPolicyRequestSchema,
  type CreateAccessPolicyRequest,
} from "./models/create-access-policy-request.js";
export {
  createAccessPolicyResponseSchema,
  type CreateAccessPolicyResponse,
} from "./models/create-access-policy-response.js";
export {
  createApplicationResponseSchema,
  type CreateApplicationResponse,
} from "./models/create-application-response.js";
export {
  createCollectionDetailSchema,
  type CreateCollectionDetail,
} from "./models/create-collection-detail.js";
export {
  createCollectionGroupDetailSchema,
  type CreateCollectionGroupDetail,
} from "./models/create-collection-group-detail.js";
export {
  createCollectionGroupRequestSchema,
  type CreateCollectionGroupRequest,
} from "./models/create-collection-group-request.js";
export {
  createCollectionGroupResponseSchema,
  type CreateCollectionGroupResponse,
} from "./models/create-collection-group-response.js";
export {
  createCollectionRequestSchema,
  type CreateCollectionRequest,
} from "./models/create-collection-request.js";
export {
  createCollectionResponseSchema,
  type CreateCollectionResponse,
} from "./models/create-collection-response.js";
export { createDomainResponseSchema, type CreateDomainResponse } from "./models/create-domain-response.js";
export {
  createElasticsearchDomainResponseSchema,
  type CreateElasticsearchDomainResponse,
} from "./models/create-elasticsearch-domain-response.js";
export {
  createIamIdentityCenterConfigOptionsSchema,
  type CreateIamIdentityCenterConfigOptions,
} from "./models/create-iam-identity-center-config-options.js";
export { createIndexRequestSchema, type CreateIndexRequest } from "./models/create-index-request.js";
export { createIndexResponseSchema, type CreateIndexResponse } from "./models/create-index-response.js";
export {
  createIngestionJobRequestSchema,
  type CreateIngestionJobRequest,
} from "./models/create-ingestion-job-request.js";
export {
  createIngestionJobResponseSchema,
  type CreateIngestionJobResponse,
} from "./models/create-ingestion-job-response.js";
export {
  createIngestionStreamRequestSchema,
  type CreateIngestionStreamRequest,
} from "./models/create-ingestion-stream-request.js";
export {
  createIngestionStreamResponseSchema,
  type CreateIngestionStreamResponse,
} from "./models/create-ingestion-stream-response.js";
export {
  createLifecyclePolicyRequestSchema,
  type CreateLifecyclePolicyRequest,
} from "./models/create-lifecycle-policy-request.js";
export {
  createLifecyclePolicyResponseSchema,
  type CreateLifecyclePolicyResponse,
} from "./models/create-lifecycle-policy-response.js";
export {
  createOutboundConnectionResponseSchema,
  type CreateOutboundConnectionResponse,
} from "./models/create-outbound-connection-response.js";
export {
  createOutboundCrossClusterSearchConnectionResponseSchema,
  type CreateOutboundCrossClusterSearchConnectionResponse,
} from "./models/create-outbound-cross-cluster-search-connection-response.js";
export { createPackageResponseSchema, type CreatePackageResponse } from "./models/create-package-response.js";
export {
  createPipelineEndpointResponseSchema,
  type CreatePipelineEndpointResponse,
} from "./models/create-pipeline-endpoint-response.js";
export {
  createPipelineResponseSchema,
  type CreatePipelineResponse,
} from "./models/create-pipeline-response.js";
export {
  createSecurityConfigRequestSchema,
  type CreateSecurityConfigRequest,
} from "./models/create-security-config-request.js";
export {
  createSecurityConfigResponseSchema,
  type CreateSecurityConfigResponse,
} from "./models/create-security-config-response.js";
export {
  createSecurityPolicyRequestSchema,
  type CreateSecurityPolicyRequest,
} from "./models/create-security-policy-request.js";
export {
  createSecurityPolicyResponseSchema,
  type CreateSecurityPolicyResponse,
} from "./models/create-security-policy-response.js";
export {
  createVpcEndpointResponseSchema,
  type CreateVpcEndpointResponse,
} from "./models/create-vpc-endpoint-response.js";
export {
  crossClusterSearchConnectionPropertiesSchema,
  type CrossClusterSearchConnectionProperties,
} from "./models/cross-cluster-search-connection-properties.js";
export { currentCapacitySchema, type CurrentCapacity } from "./models/current-capacity.js";
export { CurrentState, currentStateSchema } from "./models/current-state.js";
export { cutoverOptionsSchema, type CutoverOptions } from "./models/cutover-options.js";
export { cutoverRequestOptionsSchema, type CutoverRequestOptions } from "./models/cutover-request-options.js";
export { dataSourceSchema, type DataSource } from "./models/data-source.js";
export {
  dataSourceAttachmentSummarySchema,
  type DataSourceAttachmentSummary,
} from "./models/data-source-attachment-summary.js";
export { dataSourceDetailsSchema, type DataSourceDetails } from "./models/data-source-details.js";
export { dataSourceTypeSchema, type DataSourceType } from "./models/data-source-type.js";
export { DedicatedMasterType, dedicatedMasterTypeSchema } from "./models/dedicated-master-type.js";
export {
  DedicatedMasterTypeElasticsearchClusterConfig,
  dedicatedMasterTypeElasticsearchClusterConfigSchema,
} from "./models/dedicated-master-type-elasticsearch-cluster-config.js";
export {
  deleteAccessPolicyRequestSchema,
  type DeleteAccessPolicyRequest,
} from "./models/delete-access-policy-request.js";
export {
  deleteCollectionDetailSchema,
  type DeleteCollectionDetail,
} from "./models/delete-collection-detail.js";
export {
  deleteCollectionGroupRequestSchema,
  type DeleteCollectionGroupRequest,
} from "./models/delete-collection-group-request.js";
export {
  deleteCollectionRequestSchema,
  type DeleteCollectionRequest,
} from "./models/delete-collection-request.js";
export {
  deleteCollectionResponseSchema,
  type DeleteCollectionResponse,
} from "./models/delete-collection-response.js";
export {
  deleteDataSourceResponseSchema,
  type DeleteDataSourceResponse,
} from "./models/delete-data-source-response.js";
export { deleteDomainResponseSchema, type DeleteDomainResponse } from "./models/delete-domain-response.js";
export {
  deleteElasticsearchDomainResponseSchema,
  type DeleteElasticsearchDomainResponse,
} from "./models/delete-elasticsearch-domain-response.js";
export {
  deleteInboundConnectionResponseSchema,
  type DeleteInboundConnectionResponse,
} from "./models/delete-inbound-connection-response.js";
export {
  deleteInboundCrossClusterSearchConnectionResponseSchema,
  type DeleteInboundCrossClusterSearchConnectionResponse,
} from "./models/delete-inbound-cross-cluster-search-connection-response.js";
export { deleteIndexRequestSchema, type DeleteIndexRequest } from "./models/delete-index-request.js";
export { deleteIndexResponseSchema, type DeleteIndexResponse } from "./models/delete-index-response.js";
export {
  deleteIngestionStreamRequestSchema,
  type DeleteIngestionStreamRequest,
} from "./models/delete-ingestion-stream-request.js";
export {
  deleteIngestionStreamResponseSchema,
  type DeleteIngestionStreamResponse,
} from "./models/delete-ingestion-stream-response.js";
export {
  deleteLifecyclePolicyRequestSchema,
  type DeleteLifecyclePolicyRequest,
} from "./models/delete-lifecycle-policy-request.js";
export {
  deleteOutboundConnectionResponseSchema,
  type DeleteOutboundConnectionResponse,
} from "./models/delete-outbound-connection-response.js";
export {
  deleteOutboundCrossClusterSearchConnectionResponseSchema,
  type DeleteOutboundCrossClusterSearchConnectionResponse,
} from "./models/delete-outbound-cross-cluster-search-connection-response.js";
export { deletePackageResponseSchema, type DeletePackageResponse } from "./models/delete-package-response.js";
export {
  deleteSecurityConfigRequestSchema,
  type DeleteSecurityConfigRequest,
} from "./models/delete-security-config-request.js";
export {
  deleteSecurityPolicyRequestSchema,
  type DeleteSecurityPolicyRequest,
} from "./models/delete-security-policy-request.js";
export {
  deleteVpcEndpointResponseSchema,
  type DeleteVpcEndpointResponse,
} from "./models/delete-vpc-endpoint-response.js";
export {
  dependencyFailureExceptionSchema,
  type DependencyFailureException,
} from "./models/dependency-failure-exception.js";
export {
  dependencyFailureExceptionErrorSchema,
  type DependencyFailureExceptionError,
} from "./models/dependency-failure-exception-error.js";
export { DeploymentStrategy, deploymentStrategySchema } from "./models/deployment-strategy.js";
export {
  deploymentStrategyOptionsSchema,
  type DeploymentStrategyOptions,
} from "./models/deployment-strategy-options.js";
export {
  deploymentStrategyOptionsStatusSchema,
  type DeploymentStrategyOptionsStatus,
} from "./models/deployment-strategy-options-status.js";
export {
  deploymentStrategyOverrideOptionsSchema,
  type DeploymentStrategyOverrideOptions,
} from "./models/deployment-strategy-override-options.js";
export {
  deregisterCapabilityResponseSchema,
  type DeregisterCapabilityResponse,
} from "./models/deregister-capability-response.js";
export {
  describeDataSourceAttachmentResponseSchema,
  type DescribeDataSourceAttachmentResponse,
} from "./models/describe-data-source-attachment-response.js";
export {
  describeDomainAutoTunesResponseSchema,
  type DescribeDomainAutoTunesResponse,
} from "./models/describe-domain-auto-tunes-response.js";
export {
  describeDomainChangeProgressResponseSchema,
  type DescribeDomainChangeProgressResponse,
} from "./models/describe-domain-change-progress-response.js";
export {
  describeDomainConfigResponseSchema,
  type DescribeDomainConfigResponse,
} from "./models/describe-domain-config-response.js";
export {
  describeDomainHealthResponseSchema,
  type DescribeDomainHealthResponse,
} from "./models/describe-domain-health-response.js";
export {
  describeDomainNodesResponseSchema,
  type DescribeDomainNodesResponse,
} from "./models/describe-domain-nodes-response.js";
export {
  describeDomainReplicationResponseSchema,
  type DescribeDomainReplicationResponse,
} from "./models/describe-domain-replication-response.js";
export {
  describeDomainResponseSchema,
  type DescribeDomainResponse,
} from "./models/describe-domain-response.js";
export {
  describeDomainsResponseSchema,
  type DescribeDomainsResponse,
} from "./models/describe-domains-response.js";
export {
  describeDryRunProgressResponseSchema,
  type DescribeDryRunProgressResponse,
} from "./models/describe-dry-run-progress-response.js";
export {
  describeElasticsearchDomainConfigResponseSchema,
  type DescribeElasticsearchDomainConfigResponse,
} from "./models/describe-elasticsearch-domain-config-response.js";
export {
  describeElasticsearchDomainResponseSchema,
  type DescribeElasticsearchDomainResponse,
} from "./models/describe-elasticsearch-domain-response.js";
export {
  describeElasticsearchDomainsResponseSchema,
  type DescribeElasticsearchDomainsResponse,
} from "./models/describe-elasticsearch-domains-response.js";
export {
  describeElasticsearchInstanceTypeLimitsResponseSchema,
  type DescribeElasticsearchInstanceTypeLimitsResponse,
} from "./models/describe-elasticsearch-instance-type-limits-response.js";
export {
  describeInboundConnectionsResponseSchema,
  type DescribeInboundConnectionsResponse,
} from "./models/describe-inbound-connections-response.js";
export {
  describeInboundCrossClusterSearchConnectionsResponseSchema,
  type DescribeInboundCrossClusterSearchConnectionsResponse,
} from "./models/describe-inbound-cross-cluster-search-connections-response.js";
export {
  describeInsightDetailsResponseSchema,
  type DescribeInsightDetailsResponse,
} from "./models/describe-insight-details-response.js";
export {
  describeInstanceTypeLimitsResponseSchema,
  type DescribeInstanceTypeLimitsResponse,
} from "./models/describe-instance-type-limits-response.js";
export {
  describeOutboundConnectionsResponseSchema,
  type DescribeOutboundConnectionsResponse,
} from "./models/describe-outbound-connections-response.js";
export {
  describeOutboundCrossClusterSearchConnectionsResponseSchema,
  type DescribeOutboundCrossClusterSearchConnectionsResponse,
} from "./models/describe-outbound-cross-cluster-search-connections-response.js";
export {
  describePackagesFilterSchema,
  type DescribePackagesFilter,
} from "./models/describe-packages-filter.js";
export {
  describePackagesResponseSchema,
  type DescribePackagesResponse,
} from "./models/describe-packages-response.js";
export {
  describeReservedElasticsearchInstanceOfferingsResponseSchema,
  type DescribeReservedElasticsearchInstanceOfferingsResponse,
} from "./models/describe-reserved-elasticsearch-instance-offerings-response.js";
export {
  describeReservedElasticsearchInstancesResponseSchema,
  type DescribeReservedElasticsearchInstancesResponse,
} from "./models/describe-reserved-elasticsearch-instances-response.js";
export {
  describeReservedInstanceOfferingsResponseSchema,
  type DescribeReservedInstanceOfferingsResponse,
} from "./models/describe-reserved-instance-offerings-response.js";
export {
  describeReservedInstancesResponseSchema,
  type DescribeReservedInstancesResponse,
} from "./models/describe-reserved-instances-response.js";
export {
  describeVpcEndpointsResponseSchema,
  type DescribeVpcEndpointsResponse,
} from "./models/describe-vpc-endpoints-response.js";
export { DesiredState, desiredStateSchema } from "./models/desired-state.js";
export {
  DesiredStateAutoTuneOptions,
  desiredStateAutoTuneOptionsSchema,
} from "./models/desired-state-auto-tune-options.js";
export {
  DesiredStateAutoTuneOptionsInput,
  desiredStateAutoTuneOptionsInputSchema,
} from "./models/desired-state-auto-tune-options-input.js";
export {
  DesiredStateEsAutoTuneOptions,
  desiredStateEsAutoTuneOptionsSchema,
} from "./models/desired-state-es-auto-tune-options.js";
export {
  DesiredStateVariantUpvjhq,
  desiredStateVariantUpvjhqSchema,
} from "./models/desired-state-variant-upvjhq.js";
export {
  detachDataSourceResponseSchema,
  type DetachDataSourceResponse,
} from "./models/detach-data-source-response.js";
export { diffItemsSchema, type DiffItems } from "./models/diff-items.js";
export {
  directQueryDataSourceSchema,
  type DirectQueryDataSource,
} from "./models/direct-query-data-source.js";
export {
  directQueryDataSourceTypeSchema,
  type DirectQueryDataSourceType,
} from "./models/direct-query-data-source-type.js";
export {
  disabledOperationExceptionSchema,
  type DisabledOperationException,
} from "./models/disabled-operation-exception.js";
export {
  disabledOperationExceptionErrorSchema,
  type DisabledOperationExceptionError,
} from "./models/disabled-operation-exception-error.js";
export {
  dissociatePackageResponseSchema,
  type DissociatePackageResponse,
} from "./models/dissociate-package-response.js";
export {
  dissociatePackagesResponseSchema,
  type DissociatePackagesResponse,
} from "./models/dissociate-packages-response.js";
export { divergentFieldSchema, type DivergentField } from "./models/divergent-field.js";
export { divergentItemSchema, type DivergentItem } from "./models/divergent-item.js";
export { domainConfigSchema, type DomainConfig } from "./models/domain-config.js";
export { domainEndpointOptionsSchema, type DomainEndpointOptions } from "./models/domain-endpoint-options.js";
export {
  domainEndpointOptionsStatusSchema,
  type DomainEndpointOptionsStatus,
} from "./models/domain-endpoint-options-status.js";
export {
  domainEndpointOptionsAmazonOpenSearchServiceEsApiSchema,
  type DomainEndpointOptionsAmazonOpenSearchServiceEsApi,
} from "./models/domain-endpoint-options-amazon-open-search-service-es-api.js";
export { domainInfoSchema, type DomainInfo } from "./models/domain-info.js";
export { domainInformationSchema, type DomainInformation } from "./models/domain-information.js";
export {
  domainInformationContainerSchema,
  type DomainInformationContainer,
} from "./models/domain-information-container.js";
export {
  domainMaintenanceDetailsSchema,
  type DomainMaintenanceDetails,
} from "./models/domain-maintenance-details.js";
export { domainNodesStatusSchema, type DomainNodesStatus } from "./models/domain-nodes-status.js";
export { domainPackageDetailsSchema, type DomainPackageDetails } from "./models/domain-package-details.js";
export { DomainPackageStatus, domainPackageStatusSchema } from "./models/domain-package-status.js";
export {
  DomainPackageStatusEsDomainPackageDetails,
  domainPackageStatusEsDomainPackageDetailsSchema,
} from "./models/domain-package-status-es-domain-package-details.js";
export { DomainProcessingStatus, domainProcessingStatusSchema } from "./models/domain-processing-status.js";
export { DomainState, domainStateSchema } from "./models/domain-state.js";
export { domainStatusSchema, type DomainStatus } from "./models/domain-status.js";
export { DryRunMode, dryRunModeSchema } from "./models/dry-run-mode.js";
export { dryRunProgressStatusSchema, type DryRunProgressStatus } from "./models/dry-run-progress-status.js";
export { dryRunResultsSchema, type DryRunResults } from "./models/dry-run-results.js";
export { durationSchema, type Duration } from "./models/duration.js";
export { ebsOptionsSchema, type EbsOptions } from "./models/ebs-options.js";
export { ebsOptionsStatusSchema, type EbsOptionsStatus } from "./models/ebs-options-status.js";
export {
  ebsOptionsAmazonOpenSearchServiceEsApiSchema,
  type EbsOptionsAmazonOpenSearchServiceEsApi,
} from "./models/ebs-options-amazon-open-search-service-es-api.js";
export {
  effectiveLifecyclePolicyDetailSchema,
  type EffectiveLifecyclePolicyDetail,
} from "./models/effective-lifecycle-policy-detail.js";
export {
  effectiveLifecyclePolicyErrorDetailSchema,
  type EffectiveLifecyclePolicyErrorDetail,
} from "./models/effective-lifecycle-policy-error-detail.js";
export {
  elasticsearchClusterConfigSchema,
  type ElasticsearchClusterConfig,
} from "./models/elasticsearch-cluster-config.js";
export {
  elasticsearchClusterConfigStatusSchema,
  type ElasticsearchClusterConfigStatus,
} from "./models/elasticsearch-cluster-config-status.js";
export {
  elasticsearchDomainConfigSchema,
  type ElasticsearchDomainConfig,
} from "./models/elasticsearch-domain-config.js";
export {
  elasticsearchDomainStatusSchema,
  type ElasticsearchDomainStatus,
} from "./models/elasticsearch-domain-status.js";
export {
  ElasticsearchInstanceType,
  elasticsearchInstanceTypeSchema,
} from "./models/elasticsearch-instance-type.js";
export {
  ElasticsearchInstanceTypeListElasticsearchInstanceTypesResponse,
  elasticsearchInstanceTypeListElasticsearchInstanceTypesResponseSchema,
} from "./models/elasticsearch-instance-type-list-elasticsearch-instance-types-response.js";
export {
  elasticsearchVersionStatusSchema,
  type ElasticsearchVersionStatus,
} from "./models/elasticsearch-version-status.js";
export {
  encryptionAtRestOptionsSchema,
  type EncryptionAtRestOptions,
} from "./models/encryption-at-rest-options.js";
export {
  encryptionAtRestOptionsStatusSchema,
  type EncryptionAtRestOptionsStatus,
} from "./models/encryption-at-rest-options-status.js";
export { encryptionConfigSchema, type EncryptionConfig } from "./models/encryption-config.js";
export { EncryptionMode, encryptionModeSchema } from "./models/encryption-mode.js";
export { EngineMode, engineModeSchema } from "./models/engine-mode.js";
export { engineModeStatusSchema, type EngineModeStatus } from "./models/engine-mode-status.js";
export {
  EngineModeAmazonOpenSearchServiceEsApi,
  engineModeAmazonOpenSearchServiceEsApiSchema,
} from "./models/engine-mode-amazon-open-search-service-es-api.js";
export {
  EngineModeEsDomainConfig201511Request,
  engineModeEsDomainConfig201511RequestSchema,
} from "./models/engine-mode-es-domain-config201511-request.js";
export {
  EngineModeOpensearchDomain202111Request,
  engineModeOpensearchDomain202111RequestSchema,
} from "./models/engine-mode-opensearch-domain202111-request.js";
export {
  EngineModeVariantHonqya,
  engineModeVariantHonqyaSchema,
} from "./models/engine-mode-variant-honqya.js";
export { EngineType, engineTypeSchema } from "./models/engine-type.js";
export { EngineTypeEsDomainInfo, engineTypeEsDomainInfoSchema } from "./models/engine-type-es-domain-info.js";
export { environmentInfoSchema, type EnvironmentInfo } from "./models/environment-info.js";
export { ErrorCode, errorCodeSchema } from "./models/error-code.js";
export { errorDetailsSchema, type ErrorDetails } from "./models/error-details.js";
export {
  esCcsInboundConnectionSearch201511RequestSchema,
  type EsCcsInboundConnectionSearch201511Request,
} from "./models/es-ccs-inbound-connection-search201511-request.js";
export {
  esCcsOutboundConnection201511RequestSchema,
  type EsCcsOutboundConnection201511Request,
} from "./models/es-ccs-outbound-connection201511-request.js";
export {
  esCcsOutboundConnectionSearch201511RequestSchema,
  type EsCcsOutboundConnectionSearch201511Request,
} from "./models/es-ccs-outbound-connection-search201511-request.js";
export { esDomain201511RequestSchema, type EsDomain201511Request } from "./models/es-domain201511-request.js";
export {
  esDomainAuthorizeVpcEndpointAccess201511RequestSchema,
  type EsDomainAuthorizeVpcEndpointAccess201511Request,
} from "./models/es-domain-authorize-vpc-endpoint-access201511-request.js";
export {
  esDomainClone201511RequestSchema,
  type EsDomainClone201511Request,
} from "./models/es-domain-clone201511-request.js";
export {
  esDomainConfig201511RequestSchema,
  type EsDomainConfig201511Request,
} from "./models/es-domain-config201511-request.js";
export {
  esDomainConfig201511RequestAmazonOpenSearchServiceEsApiSchema,
  type EsDomainConfig201511RequestAmazonOpenSearchServiceEsApi,
} from "./models/es-domain-config201511-request-amazon-open-search-service-es-api.js";
export {
  esDomainConfigCancel201511RequestSchema,
  type EsDomainConfigCancel201511Request,
} from "./models/es-domain-config-cancel201511-request.js";
export {
  esDomainInfo201511RequestSchema,
  type EsDomainInfo201511Request,
} from "./models/es-domain-info201511-request.js";
export {
  esDomainRevokeVpcEndpointAccess201511RequestSchema,
  type EsDomainRevokeVpcEndpointAccess201511Request,
} from "./models/es-domain-revoke-vpc-endpoint-access201511-request.js";
export {
  esPurchaseReservedInstanceOffering201511RequestSchema,
  type EsPurchaseReservedInstanceOffering201511Request,
} from "./models/es-purchase-reserved-instance-offering201511-request.js";
export {
  esServiceSoftwareUpdateCancel201511RequestSchema,
  type EsServiceSoftwareUpdateCancel201511Request,
} from "./models/es-service-software-update-cancel201511-request.js";
export {
  esServiceSoftwareUpdateStart201511RequestSchema,
  type EsServiceSoftwareUpdateStart201511Request,
} from "./models/es-service-software-update-start201511-request.js";
export {
  esUpgradeDomain201511RequestSchema,
  type EsUpgradeDomain201511Request,
} from "./models/es-upgrade-domain201511-request.js";
export {
  esVpcEndpoints201511RequestSchema,
  type EsVpcEndpoints201511Request,
} from "./models/es-vpc-endpoints201511-request.js";
export {
  esVpcEndpointsDescribe201511RequestSchema,
  type EsVpcEndpointsDescribe201511Request,
} from "./models/es-vpc-endpoints-describe201511-request.js";
export {
  esVpcEndpointsUpdate201511RequestSchema,
  type EsVpcEndpointsUpdate201511Request,
} from "./models/es-vpc-endpoints-update201511-request.js";
export {
  esAccessPoliciesStatusSchema,
  type EsAccessPoliciesStatus,
} from "./models/es-access-policies-status.js";
export { esAdditionalLimitSchema, type EsAdditionalLimit } from "./models/es-additional-limit.js";
export {
  esAdvancedOptionsStatusSchema,
  type EsAdvancedOptionsStatus,
} from "./models/es-advanced-options-status.js";
export {
  esAdvancedSecurityOptionsSchema,
  type EsAdvancedSecurityOptions,
} from "./models/es-advanced-security-options.js";
export {
  esAdvancedSecurityOptionsInputSchema,
  type EsAdvancedSecurityOptionsInput,
} from "./models/es-advanced-security-options-input.js";
export { esAuthorizedPrincipalSchema, type EsAuthorizedPrincipal } from "./models/es-authorized-principal.js";
export { esAutoTuneSchema, type EsAutoTune } from "./models/es-auto-tune.js";
export {
  esAutoTuneMaintenanceScheduleSchema,
  type EsAutoTuneMaintenanceSchedule,
} from "./models/es-auto-tune-maintenance-schedule.js";
export { esAutoTuneOptionsSchema, type EsAutoTuneOptions } from "./models/es-auto-tune-options.js";
export {
  esAutoTuneOptionsInputSchema,
  type EsAutoTuneOptionsInput,
} from "./models/es-auto-tune-options-input.js";
export {
  esAutoTuneOptionsOutputSchema,
  type EsAutoTuneOptionsOutput,
} from "./models/es-auto-tune-options-output.js";
export {
  esAutoTuneOptionsAmazonOpenSearchServiceEsApiSchema,
  type EsAutoTuneOptionsAmazonOpenSearchServiceEsApi,
} from "./models/es-auto-tune-options-amazon-open-search-service-es-api.js";
export {
  esChangeProgressDetailsSchema,
  type EsChangeProgressDetails,
} from "./models/es-change-progress-details.js";
export { esCognitoOptionsSchema, type EsCognitoOptions } from "./models/es-cognito-options.js";
export { esColdStorageOptionsSchema, type EsColdStorageOptions } from "./models/es-cold-storage-options.js";
export {
  esCompatibleVersionsMapSchema,
  type EsCompatibleVersionsMap,
} from "./models/es-compatible-versions-map.js";
export {
  esDescribeDomainAutoTunesResponseSchema,
  type EsDescribeDomainAutoTunesResponse,
} from "./models/es-describe-domain-auto-tunes-response.js";
export {
  esDescribePackagesFilterSchema,
  type EsDescribePackagesFilter,
} from "./models/es-describe-packages-filter.js";
export {
  esDescribePackagesResponseSchema,
  type EsDescribePackagesResponse,
} from "./models/es-describe-packages-response.js";
export {
  esDomainEndpointOptionsSchema,
  type EsDomainEndpointOptions,
} from "./models/es-domain-endpoint-options.js";
export { esDomainInfoSchema, type EsDomainInfo } from "./models/es-domain-info.js";
export {
  esDomainPackageDetailsSchema,
  type EsDomainPackageDetails,
} from "./models/es-domain-package-details.js";
export {
  esDomainPackageDetailsAmazonOpenSearchServicePackagesApiSchema,
  type EsDomainPackageDetailsAmazonOpenSearchServicePackagesApi,
} from "./models/es-domain-package-details-amazon-open-search-service-packages-api.js";
export { esDryRunResultsSchema, type EsDryRunResults } from "./models/es-dry-run-results.js";
export { esDurationSchema, type EsDuration } from "./models/es-duration.js";
export { esEbsOptionsSchema, type EsEbsOptions } from "./models/es-ebs-options.js";
export {
  esEncryptionAtRestOptionsSchema,
  type EsEncryptionAtRestOptions,
} from "./models/es-encryption-at-rest-options.js";
export { esErrorDetailsSchema, type EsErrorDetails } from "./models/es-error-details.js";
export { esFilterSchema, type EsFilter } from "./models/es-filter.js";
export {
  esGetPackageVersionHistoryResponseSchema,
  type EsGetPackageVersionHistoryResponse,
} from "./models/es-get-package-version-history-response.js";
export {
  esGetUpgradeHistoryResponseSchema,
  type EsGetUpgradeHistoryResponse,
} from "./models/es-get-upgrade-history-response.js";
export {
  esGetUpgradeStatusResponseSchema,
  type EsGetUpgradeStatusResponse,
} from "./models/es-get-upgrade-status-response.js";
export { esLimitsSchema, type EsLimits } from "./models/es-limits.js";
export {
  esListDomainNamesResponseSchema,
  type EsListDomainNamesResponse,
} from "./models/es-list-domain-names-response.js";
export {
  esListDomainsForPackageResponseSchema,
  type EsListDomainsForPackageResponse,
} from "./models/es-list-domains-for-package-response.js";
export {
  esListPackagesForDomainResponseSchema,
  type EsListPackagesForDomainResponse,
} from "./models/es-list-packages-for-domain-response.js";
export { esListTagsResponseSchema, type EsListTagsResponse } from "./models/es-list-tags-response.js";
export {
  esListVpcEndpointAccessResponseSchema,
  type EsListVpcEndpointAccessResponse,
} from "./models/es-list-vpc-endpoint-access-response.js";
export {
  esListVpcEndpointsForDomainResponseSchema,
  type EsListVpcEndpointsForDomainResponse,
} from "./models/es-list-vpc-endpoints-for-domain-response.js";
export {
  esListVpcEndpointsResponseSchema,
  type EsListVpcEndpointsResponse,
} from "./models/es-list-vpc-endpoints-response.js";
export {
  esLogPublishingOptionSchema,
  type EsLogPublishingOption,
} from "./models/es-log-publishing-option.js";
export {
  esLogPublishingOptionsStatusSchema,
  type EsLogPublishingOptionsStatus,
} from "./models/es-log-publishing-options-status.js";
export { esMasterUserOptionsSchema, type EsMasterUserOptions } from "./models/es-master-user-options.js";
export {
  esNodeToNodeEncryptionOptionsSchema,
  type EsNodeToNodeEncryptionOptions,
} from "./models/es-node-to-node-encryption-options.js";
export { esOptionStatusSchema, type EsOptionStatus } from "./models/es-option-status.js";
export { esPackageDetailsSchema, type EsPackageDetails } from "./models/es-package-details.js";
export { esPackageSourceSchema, type EsPackageSource } from "./models/es-package-source.js";
export {
  esPackageVersionHistorySchema,
  type EsPackageVersionHistory,
} from "./models/es-package-version-history.js";
export { esSamlIdpSchema, type EsSamlIdp } from "./models/es-saml-idp.js";
export { esSamlOptionsInputSchema, type EsSamlOptionsInput } from "./models/es-saml-options-input.js";
export { esSamlOptionsOutputSchema, type EsSamlOptionsOutput } from "./models/es-saml-options-output.js";
export {
  esServiceSoftwareOptionsSchema,
  type EsServiceSoftwareOptions,
} from "./models/es-service-software-options.js";
export { esSnapshotOptionsSchema, type EsSnapshotOptions } from "./models/es-snapshot-options.js";
export { esStorageTypeSchema, type EsStorageType } from "./models/es-storage-type.js";
export { esStorageTypeLimitSchema, type EsStorageTypeLimit } from "./models/es-storage-type-limit.js";
export { esTagSchema, type EsTag } from "./models/es-tag.js";
export { esUpgradeHistorySchema, type EsUpgradeHistory } from "./models/es-upgrade-history.js";
export { esUpgradeStepItemSchema, type EsUpgradeStepItem } from "./models/es-upgrade-step-item.js";
export { esVpcDerivedInfoSchema, type EsVpcDerivedInfo } from "./models/es-vpc-derived-info.js";
export { esVpcOptionsSchema, type EsVpcOptions } from "./models/es-vpc-options.js";
export {
  esZoneAwarenessConfigSchema,
  type EsZoneAwarenessConfig,
} from "./models/es-zone-awareness-config.js";
export { exportOptionsSchema, type ExportOptions } from "./models/export-options.js";
export {
  failoverReplicationResponseSchema,
  type FailoverReplicationResponse,
} from "./models/failover-replication-response.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { fipsEndpointsSchema, type FipsEndpoints } from "./models/fips-endpoints.js";
export {
  getAccessPolicyRequestSchema,
  type GetAccessPolicyRequest,
} from "./models/get-access-policy-request.js";
export {
  getAccessPolicyResponseSchema,
  type GetAccessPolicyResponse,
} from "./models/get-access-policy-response.js";
export {
  getAccountSettingsResponseSchema,
  type GetAccountSettingsResponse,
} from "./models/get-account-settings-response.js";
export {
  getApplicationResponseSchema,
  type GetApplicationResponse,
} from "./models/get-application-response.js";
export { getCapabilityResponseSchema, type GetCapabilityResponse } from "./models/get-capability-response.js";
export {
  getCompatibleElasticsearchVersionsResponseSchema,
  type GetCompatibleElasticsearchVersionsResponse,
} from "./models/get-compatible-elasticsearch-versions-response.js";
export {
  getCompatibleVersionsResponseSchema,
  type GetCompatibleVersionsResponse,
} from "./models/get-compatible-versions-response.js";
export {
  getDataSourceResponseSchema,
  type GetDataSourceResponse,
} from "./models/get-data-source-response.js";
export {
  getDefaultApplicationSettingResponseSchema,
  type GetDefaultApplicationSettingResponse,
} from "./models/get-default-application-setting-response.js";
export {
  getDirectQueryDataSourceResponseSchema,
  type GetDirectQueryDataSourceResponse,
} from "./models/get-direct-query-data-source-response.js";
export {
  getDomainMaintenanceStatusResponseSchema,
  type GetDomainMaintenanceStatusResponse,
} from "./models/get-domain-maintenance-status-response.js";
export { getIndexRequestSchema, type GetIndexRequest } from "./models/get-index-request.js";
export { getIndexResponseSchema, type GetIndexResponse } from "./models/get-index-response.js";
export {
  getIngestionJobRequestSchema,
  type GetIngestionJobRequest,
} from "./models/get-ingestion-job-request.js";
export {
  getIngestionJobResponseSchema,
  type GetIngestionJobResponse,
} from "./models/get-ingestion-job-response.js";
export {
  getIngestionStreamRequestSchema,
  type GetIngestionStreamRequest,
} from "./models/get-ingestion-stream-request.js";
export {
  getIngestionStreamResponseSchema,
  type GetIngestionStreamResponse,
} from "./models/get-ingestion-stream-response.js";
export { getMigrationResponseSchema, type GetMigrationResponse } from "./models/get-migration-response.js";
export {
  getPackageVersionHistoryResponseSchema,
  type GetPackageVersionHistoryResponse,
} from "./models/get-package-version-history-response.js";
export {
  getPipelineBlueprintResponseSchema,
  type GetPipelineBlueprintResponse,
} from "./models/get-pipeline-blueprint-response.js";
export {
  getPipelineChangeProgressResponseSchema,
  type GetPipelineChangeProgressResponse,
} from "./models/get-pipeline-change-progress-response.js";
export { getPipelineResponseSchema, type GetPipelineResponse } from "./models/get-pipeline-response.js";
export {
  getPoliciesStatsResponseSchema,
  type GetPoliciesStatsResponse,
} from "./models/get-policies-stats-response.js";
export {
  getResourcePolicyResponseSchema,
  type GetResourcePolicyResponse,
} from "./models/get-resource-policy-response.js";
export {
  getSecurityConfigRequestSchema,
  type GetSecurityConfigRequest,
} from "./models/get-security-config-request.js";
export {
  getSecurityConfigResponseSchema,
  type GetSecurityConfigResponse,
} from "./models/get-security-config-response.js";
export {
  getSecurityPolicyRequestSchema,
  type GetSecurityPolicyRequest,
} from "./models/get-security-policy-request.js";
export {
  getSecurityPolicyResponseSchema,
  type GetSecurityPolicyResponse,
} from "./models/get-security-policy-response.js";
export {
  getUpgradeHistoryResponseSchema,
  type GetUpgradeHistoryResponse,
} from "./models/get-upgrade-history-response.js";
export {
  getUpgradeStatusResponseSchema,
  type GetUpgradeStatusResponse,
} from "./models/get-upgrade-status-response.js";
export {
  iamFederationOptionsInputSchema,
  type IamFederationOptionsInput,
} from "./models/iam-federation-options-input.js";
export {
  iamFederationOptionsOutputSchema,
  type IamFederationOptionsOutput,
} from "./models/iam-federation-options-output.js";
export { IpAddressType, ipAddressTypeSchema } from "./models/ip-address-type.js";
export { ipAddressTypeStatusSchema, type IpAddressTypeStatus } from "./models/ip-address-type-status.js";
export {
  IpAddressTypeAmazonOpenSearchServiceOpenSearchApi,
  ipAddressTypeAmazonOpenSearchServiceOpenSearchApiSchema,
} from "./models/ip-address-type-amazon-open-search-service-open-search-api.js";
export {
  IpAddressTypeOpensearchDomain202111Request,
  ipAddressTypeOpensearchDomain202111RequestSchema,
} from "./models/ip-address-type-opensearch-domain202111-request.js";
export {
  iamFederationConfigOptionsSchema,
  type IamFederationConfigOptions,
} from "./models/iam-federation-config-options.js";
export {
  iamIdentityCenterConfigOptionsSchema,
  type IamIdentityCenterConfigOptions,
} from "./models/iam-identity-center-config-options.js";
export {
  iamIdentityCenterOptionsSchema,
  type IamIdentityCenterOptions,
} from "./models/iam-identity-center-options.js";
export {
  iamIdentityCenterOptionsInputSchema,
  type IamIdentityCenterOptionsInput,
} from "./models/iam-identity-center-options-input.js";
export { identityCenterOptionsSchema, type IdentityCenterOptions } from "./models/identity-center-options.js";
export {
  identityCenterOptionsInputSchema,
  type IdentityCenterOptionsInput,
} from "./models/identity-center-options-input.js";
export {
  identityCenterOptionsStatusSchema,
  type IdentityCenterOptionsStatus,
} from "./models/identity-center-options-status.js";
export { inboundConnectionSchema, type InboundConnection } from "./models/inbound-connection.js";
export {
  inboundConnectionStatusSchema,
  type InboundConnectionStatus,
} from "./models/inbound-connection-status.js";
export {
  inboundCrossClusterSearchConnectionSchema,
  type InboundCrossClusterSearchConnection,
} from "./models/inbound-cross-cluster-search-connection.js";
export {
  inboundCrossClusterSearchConnectionStatusSchema,
  type InboundCrossClusterSearchConnectionStatus,
} from "./models/inbound-cross-cluster-search-connection-status.js";
export {
  inboundCrossClusterSearchConnectionStatusAmazonOpenSearchServiceOperationsApiSchema,
  type InboundCrossClusterSearchConnectionStatusAmazonOpenSearchServiceOperationsApi,
} from "./models/inbound-cross-cluster-search-connection-status-amazon-open-search-service-operations-api.js";
export { ingestionAlertSchema, type IngestionAlert } from "./models/ingestion-alert.js";
export {
  ingestionFailureReasonSchema,
  type IngestionFailureReason,
} from "./models/ingestion-failure-reason.js";
export { ingestionJobDetailSchema, type IngestionJobDetail } from "./models/ingestion-job-detail.js";
export { ingestionJobS3SourceSchema, type IngestionJobS3Source } from "./models/ingestion-job-s3-source.js";
export { ingestionJobSourceSchema, type IngestionJobSource } from "./models/ingestion-job-source.js";
export { ingestionJobSummarySchema, type IngestionJobSummary } from "./models/ingestion-job-summary.js";
export { ingestionStatisticsSchema, type IngestionStatistics } from "./models/ingestion-statistics.js";
export { ingestionStreamDetailSchema, type IngestionStreamDetail } from "./models/ingestion-stream-detail.js";
export {
  ingestionStreamS3SourceSchema,
  type IngestionStreamS3Source,
} from "./models/ingestion-stream-s3-source.js";
export { ingestionStreamSourceSchema, type IngestionStreamSource } from "./models/ingestion-stream-source.js";
export {
  ingestionStreamSummarySchema,
  type IngestionStreamSummary,
} from "./models/ingestion-stream-summary.js";
export { InitiatedBy, initiatedBySchema } from "./models/initiated-by.js";
export { insightSchema, type Insight } from "./models/insight.js";
export { insightEntitySchema, type InsightEntity } from "./models/insight-entity.js";
export { insightFeedbackEntitySchema, type InsightFeedbackEntity } from "./models/insight-feedback-entity.js";
export {
  insightFeedbackResponseSchema,
  type InsightFeedbackResponse,
} from "./models/insight-feedback-response.js";
export { insightFieldSchema, type InsightField } from "./models/insight-field.js";
export { insightTimeRangeSchema, type InsightTimeRange } from "./models/insight-time-range.js";
export { instanceCountLimitsSchema, type InstanceCountLimits } from "./models/instance-count-limits.js";
export { instanceLimitsSchema, type InstanceLimits } from "./models/instance-limits.js";
export { InstanceType, instanceTypeSchema } from "./models/instance-type.js";
export { instanceTypeDetailsSchema, type InstanceTypeDetails } from "./models/instance-type-details.js";
export {
  InstanceTypeDescribeElasticsearchInstanceTypeLimits,
  instanceTypeDescribeElasticsearchInstanceTypeLimitsSchema,
} from "./models/instance-type-describe-elasticsearch-instance-type-limits.js";
export {
  InstanceTypeDescribeInstanceTypeLimits,
  instanceTypeDescribeInstanceTypeLimitsSchema,
} from "./models/instance-type-describe-instance-type-limits.js";
export {
  InstanceTypeDomainNodesStatus,
  instanceTypeDomainNodesStatusSchema,
} from "./models/instance-type-domain-nodes-status.js";
export {
  InstanceTypeElasticsearchClusterConfig,
  instanceTypeElasticsearchClusterConfigSchema,
} from "./models/instance-type-elasticsearch-cluster-config.js";
export {
  InstanceTypeInstanceTypeDetails,
  instanceTypeInstanceTypeDetailsSchema,
} from "./models/instance-type-instance-type-details.js";
export {
  InstanceTypeReservedInstance,
  instanceTypeReservedInstanceSchema,
} from "./models/instance-type-reserved-instance.js";
export {
  InstanceTypeReservedInstanceOffering,
  instanceTypeReservedInstanceOfferingSchema,
} from "./models/instance-type-reserved-instance-offering.js";
export { internalExceptionSchema, type InternalException } from "./models/internal-exception.js";
export {
  internalExceptionErrorSchema,
  type InternalExceptionError,
} from "./models/internal-exception-error.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  invalidPaginationTokenExceptionSchema,
  type InvalidPaginationTokenException,
} from "./models/invalid-pagination-token-exception.js";
export {
  invalidPaginationTokenExceptionErrorSchema,
  type InvalidPaginationTokenExceptionError,
} from "./models/invalid-pagination-token-exception-error.js";
export { invalidTypeExceptionSchema, type InvalidTypeException } from "./models/invalid-type-exception.js";
export {
  invalidTypeExceptionErrorSchema,
  type InvalidTypeExceptionError,
} from "./models/invalid-type-exception-error.js";
export { jwtOptionsInputSchema, type JwtOptionsInput } from "./models/jwt-options-input.js";
export { jwtOptionsOutputSchema, type JwtOptionsOutput } from "./models/jwt-options-output.js";
export { Key, keySchema } from "./models/key.js";
export { keyStoreAccessOptionSchema, type KeyStoreAccessOption } from "./models/key-store-access-option.js";
export { LicenseRequirement, licenseRequirementSchema } from "./models/license-requirement.js";
export { lifecyclePolicyDetailSchema, type LifecyclePolicyDetail } from "./models/lifecycle-policy-detail.js";
export {
  lifecyclePolicyErrorDetailSchema,
  type LifecyclePolicyErrorDetail,
} from "./models/lifecycle-policy-error-detail.js";
export {
  lifecyclePolicyIdentifierSchema,
  type LifecyclePolicyIdentifier,
} from "./models/lifecycle-policy-identifier.js";
export {
  lifecyclePolicyResourceIdentifierSchema,
  type LifecyclePolicyResourceIdentifier,
} from "./models/lifecycle-policy-resource-identifier.js";
export { lifecyclePolicyStatsSchema, type LifecyclePolicyStats } from "./models/lifecycle-policy-stats.js";
export {
  lifecyclePolicySummarySchema,
  type LifecyclePolicySummary,
} from "./models/lifecycle-policy-summary.js";
export {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "./models/limit-exceeded-exception.js";
export {
  limitExceededExceptionErrorSchema,
  type LimitExceededExceptionError,
} from "./models/limit-exceeded-exception-error.js";
export { limitsSchema, type Limits } from "./models/limits.js";
export {
  listAccessPoliciesRequestSchema,
  type ListAccessPoliciesRequest,
} from "./models/list-access-policies-request.js";
export {
  listAccessPoliciesResponseSchema,
  type ListAccessPoliciesResponse,
} from "./models/list-access-policies-response.js";
export {
  listApplicationsResponseSchema,
  type ListApplicationsResponse,
} from "./models/list-applications-response.js";
export {
  listCollectionGroupsRequestSchema,
  type ListCollectionGroupsRequest,
} from "./models/list-collection-groups-request.js";
export {
  listCollectionGroupsResponseSchema,
  type ListCollectionGroupsResponse,
} from "./models/list-collection-groups-response.js";
export {
  listCollectionsRequestSchema,
  type ListCollectionsRequest,
} from "./models/list-collections-request.js";
export {
  listCollectionsResponseSchema,
  type ListCollectionsResponse,
} from "./models/list-collections-response.js";
export {
  listDataSourceAttachmentsResponseSchema,
  type ListDataSourceAttachmentsResponse,
} from "./models/list-data-source-attachments-response.js";
export {
  listDataSourcesResponseSchema,
  type ListDataSourcesResponse,
} from "./models/list-data-sources-response.js";
export {
  listDirectQueryDataSourcesResponseSchema,
  type ListDirectQueryDataSourcesResponse,
} from "./models/list-direct-query-data-sources-response.js";
export {
  listDomainMaintenancesResponseSchema,
  type ListDomainMaintenancesResponse,
} from "./models/list-domain-maintenances-response.js";
export {
  listDomainNamesResponseSchema,
  type ListDomainNamesResponse,
} from "./models/list-domain-names-response.js";
export {
  listDomainsForPackageResponseSchema,
  type ListDomainsForPackageResponse,
} from "./models/list-domains-for-package-response.js";
export {
  listElasticsearchInstanceTypesResponseSchema,
  type ListElasticsearchInstanceTypesResponse,
} from "./models/list-elasticsearch-instance-types-response.js";
export {
  listElasticsearchVersionsResponseSchema,
  type ListElasticsearchVersionsResponse,
} from "./models/list-elasticsearch-versions-response.js";
export {
  listIngestionJobsRequestSchema,
  type ListIngestionJobsRequest,
} from "./models/list-ingestion-jobs-request.js";
export {
  listIngestionJobsResponseSchema,
  type ListIngestionJobsResponse,
} from "./models/list-ingestion-jobs-response.js";
export {
  listIngestionStreamsRequestSchema,
  type ListIngestionStreamsRequest,
} from "./models/list-ingestion-streams-request.js";
export {
  listIngestionStreamsResponseSchema,
  type ListIngestionStreamsResponse,
} from "./models/list-ingestion-streams-response.js";
export { listInsightsResponseSchema, type ListInsightsResponse } from "./models/list-insights-response.js";
export {
  listInstanceTypeDetailsResponseSchema,
  type ListInstanceTypeDetailsResponse,
} from "./models/list-instance-type-details-response.js";
export {
  listLifecyclePoliciesRequestSchema,
  type ListLifecyclePoliciesRequest,
} from "./models/list-lifecycle-policies-request.js";
export {
  listLifecyclePoliciesResponseSchema,
  type ListLifecyclePoliciesResponse,
} from "./models/list-lifecycle-policies-response.js";
export {
  listMigrationsResponseSchema,
  type ListMigrationsResponse,
} from "./models/list-migrations-response.js";
export {
  listPackagesForDomainResponseSchema,
  type ListPackagesForDomainResponse,
} from "./models/list-packages-for-domain-response.js";
export {
  listPipelineBlueprintsResponseSchema,
  type ListPipelineBlueprintsResponse,
} from "./models/list-pipeline-blueprints-response.js";
export {
  listPipelineEndpointConnectionsResponseSchema,
  type ListPipelineEndpointConnectionsResponse,
} from "./models/list-pipeline-endpoint-connections-response.js";
export {
  listPipelineEndpointsResponseSchema,
  type ListPipelineEndpointsResponse,
} from "./models/list-pipeline-endpoints-response.js";
export { listPipelinesResponseSchema, type ListPipelinesResponse } from "./models/list-pipelines-response.js";
export {
  listScheduledActionsResponseSchema,
  type ListScheduledActionsResponse,
} from "./models/list-scheduled-actions-response.js";
export {
  listSecurityConfigsRequestSchema,
  type ListSecurityConfigsRequest,
} from "./models/list-security-configs-request.js";
export {
  listSecurityConfigsResponseSchema,
  type ListSecurityConfigsResponse,
} from "./models/list-security-configs-response.js";
export {
  listSecurityPoliciesRequestSchema,
  type ListSecurityPoliciesRequest,
} from "./models/list-security-policies-request.js";
export {
  listSecurityPoliciesResponseSchema,
  type ListSecurityPoliciesResponse,
} from "./models/list-security-policies-response.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { listTagsResponseSchema, type ListTagsResponse } from "./models/list-tags-response.js";
export { listVersionsResponseSchema, type ListVersionsResponse } from "./models/list-versions-response.js";
export {
  listVpcEndpointAccessResponseSchema,
  type ListVpcEndpointAccessResponse,
} from "./models/list-vpc-endpoint-access-response.js";
export {
  listVpcEndpointsForDomainResponseSchema,
  type ListVpcEndpointsForDomainResponse,
} from "./models/list-vpc-endpoints-for-domain-response.js";
export {
  listVpcEndpointsResponseSchema,
  type ListVpcEndpointsResponse,
} from "./models/list-vpc-endpoints-response.js";
export { logPublishingOptionSchema, type LogPublishingOption } from "./models/log-publishing-option.js";
export { logPublishingOptionsSchema, type LogPublishingOptions } from "./models/log-publishing-options.js";
export {
  logPublishingOptionsStatusSchema,
  type LogPublishingOptionsStatus,
} from "./models/log-publishing-options-status.js";
export { MasterNode, masterNodeSchema } from "./models/master-node.js";
export { masterUserOptionsSchema, type MasterUserOptions } from "./models/master-user-options.js";
export { migrationErrorSchema, type MigrationError } from "./models/migration-error.js";
export { migrationOptionsSchema, type MigrationOptions } from "./models/migration-options.js";
export { migrationSourceSchema, type MigrationSource } from "./models/migration-source.js";
export { migrationSummarySchema, type MigrationSummary } from "./models/migration-summary.js";
export { migrationWorkspaceSchema, type MigrationWorkspace } from "./models/migration-workspace.js";
export { modifyingPropertiesSchema, type ModifyingProperties } from "./models/modifying-properties.js";
export { Name, nameSchema } from "./models/name.js";
export {
  NameEsDescribePackagesFilter,
  nameEsDescribePackagesFilterSchema,
} from "./models/name-es-describe-packages-filter.js";
export {
  naturalLanguageQueryGenerationOptionsInputSchema,
  type NaturalLanguageQueryGenerationOptionsInput,
} from "./models/natural-language-query-generation-options-input.js";
export {
  naturalLanguageQueryGenerationOptionsOutputSchema,
  type NaturalLanguageQueryGenerationOptionsOutput,
} from "./models/natural-language-query-generation-options-output.js";
export { nodeConfigSchema, type NodeConfig } from "./models/node-config.js";
export { nodeOptionSchema, type NodeOption } from "./models/node-option.js";
export { NodeStatus, nodeStatusSchema } from "./models/node-status.js";
export {
  nodeToNodeEncryptionOptionsSchema,
  type NodeToNodeEncryptionOptions,
} from "./models/node-to-node-encryption-options.js";
export {
  nodeToNodeEncryptionOptionsStatusSchema,
  type NodeToNodeEncryptionOptionsStatus,
} from "./models/node-to-node-encryption-options-status.js";
export { NodeType, nodeTypeSchema } from "./models/node-type.js";
export {
  NodeTypeDomainNodesStatus,
  nodeTypeDomainNodesStatusSchema,
} from "./models/node-type-domain-nodes-status.js";
export {
  ocuLimitExceededExceptionSchema,
  type OcuLimitExceededException,
} from "./models/ocu-limit-exceeded-exception.js";
export {
  ocuLimitExceededExceptionErrorSchema,
  type OcuLimitExceededExceptionError,
} from "./models/ocu-limit-exceeded-exception-error.js";
export { offPeakWindowSchema, type OffPeakWindow } from "./models/off-peak-window.js";
export { offPeakWindowOptionsSchema, type OffPeakWindowOptions } from "./models/off-peak-window-options.js";
export {
  offPeakWindowOptionsStatusSchema,
  type OffPeakWindowOptionsStatus,
} from "./models/off-peak-window-options-status.js";
export {
  opensearchAppMigrations202111RequestSchema,
  type OpensearchAppMigrations202111Request,
} from "./models/opensearch-app-migrations202111-request.js";
export {
  opensearchApplication202111RequestSchema,
  type OpensearchApplication202111Request,
} from "./models/opensearch-application202111-request.js";
export {
  opensearchApplication202111RequestUpdateApplicationSchema,
  type OpensearchApplication202111RequestUpdateApplication,
} from "./models/opensearch-application202111-request-update-application.js";
export {
  opensearchApplicationAttachDataSource202111RequestSchema,
  type OpensearchApplicationAttachDataSource202111Request,
} from "./models/opensearch-application-attach-data-source202111-request.js";
export {
  opensearchApplicationCapabilityRegister202111RequestSchema,
  type OpensearchApplicationCapabilityRegister202111Request,
} from "./models/opensearch-application-capability-register202111-request.js";
export {
  opensearchApplicationDescribeDataSourceAttachment202111RequestSchema,
  type OpensearchApplicationDescribeDataSourceAttachment202111Request,
} from "./models/opensearch-application-describe-data-source-attachment202111-request.js";
export {
  opensearchApplicationDetachDataSource202111RequestSchema,
  type OpensearchApplicationDetachDataSource202111Request,
} from "./models/opensearch-application-detach-data-source202111-request.js";
export {
  opensearchApplicationListDataSourceAttachments202111RequestSchema,
  type OpensearchApplicationListDataSourceAttachments202111Request,
} from "./models/opensearch-application-list-data-source-attachments202111-request.js";
export {
  opensearchCcInboundConnectionSearch202111RequestSchema,
  type OpensearchCcInboundConnectionSearch202111Request,
} from "./models/opensearch-cc-inbound-connection-search202111-request.js";
export {
  opensearchCcOutboundConnection202111RequestSchema,
  type OpensearchCcOutboundConnection202111Request,
} from "./models/opensearch-cc-outbound-connection202111-request.js";
export {
  opensearchCcOutboundConnectionSearch202111RequestSchema,
  type OpensearchCcOutboundConnectionSearch202111Request,
} from "./models/opensearch-cc-outbound-connection-search202111-request.js";
export {
  opensearchCompareDomainConfiguration202111RequestSchema,
  type OpensearchCompareDomainConfiguration202111Request,
} from "./models/opensearch-compare-domain-configuration202111-request.js";
export {
  opensearchDefaultApplicationSetting202111RequestSchema,
  type OpensearchDefaultApplicationSetting202111Request,
} from "./models/opensearch-default-application-setting202111-request.js";
export {
  opensearchDirectQueryDataSource202111RequestSchema,
  type OpensearchDirectQueryDataSource202111Request,
} from "./models/opensearch-direct-query-data-source202111-request.js";
export {
  opensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSourceSchema,
  type OpensearchDirectQueryDataSource202111RequestUpdateDirectQueryDataSource,
} from "./models/opensearch-direct-query-data-source202111-request-update-direct-query-data-source.js";
export {
  opensearchDomain202111RequestSchema,
  type OpensearchDomain202111Request,
} from "./models/opensearch-domain202111-request.js";
export {
  opensearchDomainAuthorizeVpcEndpointAccess202111RequestSchema,
  type OpensearchDomainAuthorizeVpcEndpointAccess202111Request,
} from "./models/opensearch-domain-authorize-vpc-endpoint-access202111-request.js";
export {
  opensearchDomainClone202111RequestSchema,
  type OpensearchDomainClone202111Request,
} from "./models/opensearch-domain-clone202111-request.js";
export {
  opensearchDomainConfig202111RequestSchema,
  type OpensearchDomainConfig202111Request,
} from "./models/opensearch-domain-config202111-request.js";
export {
  opensearchDomainConfigCancel202111RequestSchema,
  type OpensearchDomainConfigCancel202111Request,
} from "./models/opensearch-domain-config-cancel202111-request.js";
export {
  opensearchDomainDataSource202111RequestSchema,
  type OpensearchDomainDataSource202111Request,
} from "./models/opensearch-domain-data-source202111-request.js";
export {
  opensearchDomainDataSource202111RequestUpdateDataSourceSchema,
  type OpensearchDomainDataSource202111RequestUpdateDataSource,
} from "./models/opensearch-domain-data-source202111-request-update-data-source.js";
export {
  opensearchDomainDomainMaintenance202111RequestSchema,
  type OpensearchDomainDomainMaintenance202111Request,
} from "./models/opensearch-domain-domain-maintenance202111-request.js";
export {
  opensearchDomainIndex202111RequestSchema,
  type OpensearchDomainIndex202111Request,
} from "./models/opensearch-domain-index202111-request.js";
export {
  opensearchDomainIndex202111RequestUpdateIndexSchema,
  type OpensearchDomainIndex202111RequestUpdateIndex,
} from "./models/opensearch-domain-index202111-request-update-index.js";
export {
  opensearchDomainInfo202111RequestSchema,
  type OpensearchDomainInfo202111Request,
} from "./models/opensearch-domain-info202111-request.js";
export {
  opensearchDomainReplicationAddPeer202111RequestSchema,
  type OpensearchDomainReplicationAddPeer202111Request,
} from "./models/opensearch-domain-replication-add-peer202111-request.js";
export {
  opensearchDomainReplicationFailover202111RequestSchema,
  type OpensearchDomainReplicationFailover202111Request,
} from "./models/opensearch-domain-replication-failover202111-request.js";
export {
  opensearchDomainReplicationRemovePeer202111RequestSchema,
  type OpensearchDomainReplicationRemovePeer202111Request,
} from "./models/opensearch-domain-replication-remove-peer202111-request.js";
export {
  opensearchDomainReplicationSwitchover202111RequestSchema,
  type OpensearchDomainReplicationSwitchover202111Request,
} from "./models/opensearch-domain-replication-switchover202111-request.js";
export {
  opensearchDomainRevokeVpcEndpointAccess202111RequestSchema,
  type OpensearchDomainRevokeVpcEndpointAccess202111Request,
} from "./models/opensearch-domain-revoke-vpc-endpoint-access202111-request.js";
export {
  opensearchDomainScheduledActionUpdate202111RequestSchema,
  type OpensearchDomainScheduledActionUpdate202111Request,
} from "./models/opensearch-domain-scheduled-action-update202111-request.js";
export {
  opensearchInsightDetails202111RequestSchema,
  type OpensearchInsightDetails202111Request,
} from "./models/opensearch-insight-details202111-request.js";
export {
  opensearchInsightFeedback202111RequestSchema,
  type OpensearchInsightFeedback202111Request,
} from "./models/opensearch-insight-feedback202111-request.js";
export {
  opensearchInsights202111RequestSchema,
  type OpensearchInsights202111Request,
} from "./models/opensearch-insights202111-request.js";
export {
  opensearchPurchaseReservedInstanceOffering202111RequestSchema,
  type OpensearchPurchaseReservedInstanceOffering202111Request,
} from "./models/opensearch-purchase-reserved-instance-offering202111-request.js";
export {
  opensearchServiceSoftwareUpdateCancel202111RequestSchema,
  type OpensearchServiceSoftwareUpdateCancel202111Request,
} from "./models/opensearch-service-software-update-cancel202111-request.js";
export {
  opensearchServiceSoftwareUpdateRollback202111RequestSchema,
  type OpensearchServiceSoftwareUpdateRollback202111Request,
} from "./models/opensearch-service-software-update-rollback202111-request.js";
export {
  opensearchServiceSoftwareUpdateStart202111RequestSchema,
  type OpensearchServiceSoftwareUpdateStart202111Request,
} from "./models/opensearch-service-software-update-start202111-request.js";
export {
  opensearchUpgradeDomain202111RequestSchema,
  type OpensearchUpgradeDomain202111Request,
} from "./models/opensearch-upgrade-domain202111-request.js";
export {
  opensearchVpcEndpoints202111RequestSchema,
  type OpensearchVpcEndpoints202111Request,
} from "./models/opensearch-vpc-endpoints202111-request.js";
export {
  opensearchVpcEndpointsDescribe202111RequestSchema,
  type OpensearchVpcEndpointsDescribe202111Request,
} from "./models/opensearch-vpc-endpoints-describe202111-request.js";
export {
  opensearchVpcEndpointsUpdate202111RequestSchema,
  type OpensearchVpcEndpointsUpdate202111Request,
} from "./models/opensearch-vpc-endpoints-update202111-request.js";
export { Operation, operationSchema } from "./models/operation.js";
export {
  OperationPackagesUpdateScope202111Request,
  operationPackagesUpdateScope202111RequestSchema,
} from "./models/operation-packages-update-scope202111-request.js";
export { optionStatusSchema, type OptionStatus } from "./models/option-status.js";
export { Options, optionsSchema } from "./models/options.js";
export {
  OptionsEngineModeStatus,
  optionsEngineModeStatusSchema,
} from "./models/options-engine-mode-status.js";
export { OptionsUseCaseStatus, optionsUseCaseStatusSchema } from "./models/options-use-case-status.js";
export {
  osisCreatePipeline202211RequestSchema,
  type OsisCreatePipeline202211Request,
} from "./models/osis-create-pipeline202211-request.js";
export {
  osisCreatePipelineEndpoint202211RequestSchema,
  type OsisCreatePipelineEndpoint202211Request,
} from "./models/osis-create-pipeline-endpoint202211-request.js";
export {
  osisResourcePolicy202211RequestSchema,
  type OsisResourcePolicy202211Request,
} from "./models/osis-resource-policy202211-request.js";
export {
  osisRevokePipelineEndpointConnections202211RequestSchema,
  type OsisRevokePipelineEndpointConnections202211Request,
} from "./models/osis-revoke-pipeline-endpoint-connections202211-request.js";
export {
  osisTagResource202211RequestSchema,
  type OsisTagResource202211Request,
} from "./models/osis-tag-resource202211-request.js";
export {
  osisUntagResource202211RequestSchema,
  type OsisUntagResource202211Request,
} from "./models/osis-untag-resource202211-request.js";
export {
  osisUpdatePipeline202211RequestSchema,
  type OsisUpdatePipeline202211Request,
} from "./models/osis-update-pipeline202211-request.js";
export {
  osisValidatePipeline202211RequestSchema,
  type OsisValidatePipeline202211Request,
} from "./models/osis-validate-pipeline202211-request.js";
export {
  osisAccessDeniedExceptionSchema,
  type OsisAccessDeniedException,
} from "./models/osis-access-denied-exception.js";
export {
  osisAccessDeniedExceptionErrorSchema,
  type OsisAccessDeniedExceptionError,
} from "./models/osis-access-denied-exception-error.js";
export {
  osisChangeProgressStageSchema,
  type OsisChangeProgressStage,
} from "./models/osis-change-progress-stage.js";
export { osisConflictExceptionSchema, type OsisConflictException } from "./models/osis-conflict-exception.js";
export {
  osisConflictExceptionErrorSchema,
  type OsisConflictExceptionError,
} from "./models/osis-conflict-exception-error.js";
export {
  osisDisabledOperationExceptionSchema,
  type OsisDisabledOperationException,
} from "./models/osis-disabled-operation-exception.js";
export {
  osisDisabledOperationExceptionErrorSchema,
  type OsisDisabledOperationExceptionError,
} from "./models/osis-disabled-operation-exception-error.js";
export {
  osisEncryptionAtRestOptionsSchema,
  type OsisEncryptionAtRestOptions,
} from "./models/osis-encryption-at-rest-options.js";
export { osisInternalExceptionSchema, type OsisInternalException } from "./models/osis-internal-exception.js";
export {
  osisInternalExceptionErrorSchema,
  type OsisInternalExceptionError,
} from "./models/osis-internal-exception-error.js";
export {
  osisInvalidPaginationTokenExceptionSchema,
  type OsisInvalidPaginationTokenException,
} from "./models/osis-invalid-pagination-token-exception.js";
export {
  osisInvalidPaginationTokenExceptionErrorSchema,
  type OsisInvalidPaginationTokenExceptionError,
} from "./models/osis-invalid-pagination-token-exception-error.js";
export {
  osisListTagsForResourceResponseSchema,
  type OsisListTagsForResourceResponse,
} from "./models/osis-list-tags-for-resource-response.js";
export {
  osisResourceNotFoundExceptionSchema,
  type OsisResourceNotFoundException,
} from "./models/osis-resource-not-found-exception.js";
export {
  osisResourceNotFoundExceptionErrorSchema,
  type OsisResourceNotFoundExceptionError,
} from "./models/osis-resource-not-found-exception-error.js";
export { osisTagSchema, type OsisTag } from "./models/osis-tag.js";
export {
  osisValidationExceptionSchema,
  type OsisValidationException,
} from "./models/osis-validation-exception.js";
export {
  osisValidationExceptionErrorSchema,
  type OsisValidationExceptionError,
} from "./models/osis-validation-exception-error.js";
export { osisVpcEndpointSchema, type OsisVpcEndpoint } from "./models/osis-vpc-endpoint.js";
export { outboundConnectionSchema, type OutboundConnection } from "./models/outbound-connection.js";
export {
  outboundConnectionStatusSchema,
  type OutboundConnectionStatus,
} from "./models/outbound-connection-status.js";
export {
  outboundCrossClusterSearchConnectionSchema,
  type OutboundCrossClusterSearchConnection,
} from "./models/outbound-cross-cluster-search-connection.js";
export {
  outboundCrossClusterSearchConnectionStatusSchema,
  type OutboundCrossClusterSearchConnectionStatus,
} from "./models/outbound-cross-cluster-search-connection-status.js";
export {
  packageAssociationConfigurationSchema,
  type PackageAssociationConfiguration,
} from "./models/package-association-configuration.js";
export { packageConfigurationSchema, type PackageConfiguration } from "./models/package-configuration.js";
export { packageDetailsSchema, type PackageDetails } from "./models/package-details.js";
export {
  packageDetailsForAssociationSchema,
  type PackageDetailsForAssociation,
} from "./models/package-details-for-association.js";
export {
  packageEncryptionOptionsSchema,
  type PackageEncryptionOptions,
} from "./models/package-encryption-options.js";
export { packageSourceSchema, type PackageSource } from "./models/package-source.js";
export { PackageStatus, packageStatusSchema } from "./models/package-status.js";
export {
  PackageStatusEsPackageDetails,
  packageStatusEsPackageDetailsSchema,
} from "./models/package-status-es-package-details.js";
export { PackageType, packageTypeSchema } from "./models/package-type.js";
export {
  PackageTypeEsDomainPackageDetails,
  packageTypeEsDomainPackageDetailsSchema,
} from "./models/package-type-es-domain-package-details.js";
export {
  PackageTypeWithoutZipplugin,
  packageTypeWithoutZippluginSchema,
} from "./models/package-type-without-zipplugin.js";
export { packageVendingOptionsSchema, type PackageVendingOptions } from "./models/package-vending-options.js";
export { packageVersionHistorySchema, type PackageVersionHistory } from "./models/package-version-history.js";
export { packages201511RequestSchema, type Packages201511Request } from "./models/packages201511-request.js";
export { packages202111RequestSchema, type Packages202111Request } from "./models/packages202111-request.js";
export {
  packagesAssociate202111RequestSchema,
  type PackagesAssociate202111Request,
} from "./models/packages-associate202111-request.js";
export {
  packagesAssociateMultiple202111RequestSchema,
  type PackagesAssociateMultiple202111Request,
} from "./models/packages-associate-multiple202111-request.js";
export {
  packagesDescribe201511RequestSchema,
  type PackagesDescribe201511Request,
} from "./models/packages-describe201511-request.js";
export {
  packagesDescribe202111RequestSchema,
  type PackagesDescribe202111Request,
} from "./models/packages-describe202111-request.js";
export {
  packagesDissociateMultiple202111RequestSchema,
  type PackagesDissociateMultiple202111Request,
} from "./models/packages-dissociate-multiple202111-request.js";
export {
  packagesUpdate201511RequestSchema,
  type PackagesUpdate201511Request,
} from "./models/packages-update201511-request.js";
export {
  packagesUpdate202111RequestSchema,
  type PackagesUpdate202111Request,
} from "./models/packages-update202111-request.js";
export {
  packagesUpdateScope202111RequestSchema,
  type PackagesUpdateScope202111Request,
} from "./models/packages-update-scope202111-request.js";
export { PaymentOption, paymentOptionSchema } from "./models/payment-option.js";
export {
  PaymentOptionAmazonOpenSearchServiceOpenSearchApi,
  paymentOptionAmazonOpenSearchServiceOpenSearchApiSchema,
} from "./models/payment-option-amazon-open-search-service-open-search-api.js";
export {
  PaymentOptionReservedElasticsearchInstance,
  paymentOptionReservedElasticsearchInstanceSchema,
} from "./models/payment-option-reserved-elasticsearch-instance.js";
export {
  PaymentOptionReservedInstance,
  paymentOptionReservedInstanceSchema,
} from "./models/payment-option-reserved-instance.js";
export { PeerRole, peerRoleSchema } from "./models/peer-role.js";
export { pipelineSchema, type Pipeline } from "./models/pipeline.js";
export { pipelineBlueprintSchema, type PipelineBlueprint } from "./models/pipeline-blueprint.js";
export {
  pipelineBlueprintSummarySchema,
  type PipelineBlueprintSummary,
} from "./models/pipeline-blueprint-summary.js";
export { pipelineDestinationSchema, type PipelineDestination } from "./models/pipeline-destination.js";
export { pipelineEndpointSchema, type PipelineEndpoint } from "./models/pipeline-endpoint.js";
export {
  pipelineEndpointConnectionSchema,
  type PipelineEndpointConnection,
} from "./models/pipeline-endpoint-connection.js";
export {
  pipelineEndpointVpcOptionsSchema,
  type PipelineEndpointVpcOptions,
} from "./models/pipeline-endpoint-vpc-options.js";
export { pipelineStatusReasonSchema, type PipelineStatusReason } from "./models/pipeline-status-reason.js";
export { pipelineSummarySchema, type PipelineSummary } from "./models/pipeline-summary.js";
export { pluginPropertiesSchema, type PluginProperties } from "./models/plugin-properties.js";
export { Policy, policySchema } from "./models/policy.js";
export { PrincipalType, principalTypeSchema } from "./models/principal-type.js";
export { Priority, prioritySchema } from "./models/priority.js";
export {
  prometheusDirectQueryDataSourceSchema,
  type PrometheusDirectQueryDataSource,
} from "./models/prometheus-direct-query-data-source.js";
export {
  purchaseReservedElasticsearchInstanceOfferingResponseSchema,
  type PurchaseReservedElasticsearchInstanceOfferingResponse,
} from "./models/purchase-reserved-elasticsearch-instance-offering-response.js";
export {
  purchaseReservedInstanceOfferingResponseSchema,
  type PurchaseReservedInstanceOfferingResponse,
} from "./models/purchase-reserved-instance-offering-response.js";
export {
  putDefaultApplicationSettingResponseSchema,
  type PutDefaultApplicationSettingResponse,
} from "./models/put-default-application-setting-response.js";
export {
  putResourcePolicyResponseSchema,
  type PutResourcePolicyResponse,
} from "./models/put-resource-policy-response.js";
export { Reason, reasonSchema } from "./models/reason.js";
export { recurringChargeSchema, type RecurringCharge } from "./models/recurring-charge.js";
export {
  registerCapabilityResponseSchema,
  type RegisterCapabilityResponse,
} from "./models/register-capability-response.js";
export {
  rejectInboundConnectionResponseSchema,
  type RejectInboundConnectionResponse,
} from "./models/reject-inbound-connection-response.js";
export {
  rejectInboundCrossClusterSearchConnectionResponseSchema,
  type RejectInboundCrossClusterSearchConnectionResponse,
} from "./models/reject-inbound-cross-cluster-search-connection-response.js";
export {
  removeReplicationPeerResponseSchema,
  type RemoveReplicationPeerResponse,
} from "./models/remove-replication-peer-response.js";
export { replicationPeerSchema, type ReplicationPeer } from "./models/replication-peer.js";
export {
  reservedElasticsearchInstanceSchema,
  type ReservedElasticsearchInstance,
} from "./models/reserved-elasticsearch-instance.js";
export {
  reservedElasticsearchInstanceOfferingSchema,
  type ReservedElasticsearchInstanceOffering,
} from "./models/reserved-elasticsearch-instance-offering.js";
export { reservedInstanceSchema, type ReservedInstance } from "./models/reserved-instance.js";
export {
  reservedInstanceOfferingSchema,
  type ReservedInstanceOffering,
} from "./models/reserved-instance-offering.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { RetentionAction, retentionActionSchema } from "./models/retention-action.js";
export { retentionOptionsSchema, type RetentionOptions } from "./models/retention-options.js";
export {
  revokePipelineEndpointConnectionsResponseSchema,
  type RevokePipelineEndpointConnectionsResponse,
} from "./models/revoke-pipeline-endpoint-connections-response.js";
export { Role, roleSchema } from "./models/role.js";
export { RolesKey, rolesKeySchema } from "./models/roles-key.js";
export { RollbackOnDisable, rollbackOnDisableSchema } from "./models/rollback-on-disable.js";
export {
  RollbackOnDisableEsAutoTuneOptions,
  rollbackOnDisableEsAutoTuneOptionsSchema,
} from "./models/rollback-on-disable-es-auto-tune-options.js";
export {
  rollbackServiceSoftwareOptionsSchema,
  type RollbackServiceSoftwareOptions,
} from "./models/rollback-service-software-options.js";
export {
  rollbackServiceSoftwareUpdateResponseSchema,
  type RollbackServiceSoftwareUpdateResponse,
} from "./models/rollback-service-software-update-response.js";
export { s3GlueDataCatalogSchema, type S3GlueDataCatalog } from "./models/s3-glue-data-catalog.js";
export { s3StatisticsSchema, type S3Statistics } from "./models/s3-statistics.js";
export { s3VectorsEngineSchema, type S3VectorsEngine } from "./models/s3-vectors-engine.js";
export { samlIdpSchema, type SamlIdp } from "./models/saml-idp.js";
export { samlOptionsInputSchema, type SamlOptionsInput } from "./models/saml-options-input.js";
export { samlOptionsOutputSchema, type SamlOptionsOutput } from "./models/saml-options-output.js";
export { samlConfigOptionsSchema, type SamlConfigOptions } from "./models/saml-config-options.js";
export { savedObjectIdentifierSchema, type SavedObjectIdentifier } from "./models/saved-object-identifier.js";
export { ScheduleAt, scheduleAtSchema } from "./models/schedule-at.js";
export {
  ScheduleAtAmazonOpenSearchServiceOperationsApi,
  scheduleAtAmazonOpenSearchServiceOperationsApiSchema,
} from "./models/schedule-at-amazon-open-search-service-operations-api.js";
export { scheduledActionSchema, type ScheduledAction } from "./models/scheduled-action.js";
export {
  scheduledAutoTuneDetailsSchema,
  type ScheduledAutoTuneDetails,
} from "./models/scheduled-auto-tune-details.js";
export { ScheduledBy, scheduledBySchema } from "./models/scheduled-by.js";
export { securityConfigDetailSchema, type SecurityConfigDetail } from "./models/security-config-detail.js";
export { securityConfigStatsSchema, type SecurityConfigStats } from "./models/security-config-stats.js";
export { securityConfigSummarySchema, type SecurityConfigSummary } from "./models/security-config-summary.js";
export {
  securityLakeDirectQueryDataSourceSchema,
  type SecurityLakeDirectQueryDataSource,
} from "./models/security-lake-direct-query-data-source.js";
export { securityPolicyDetailSchema, type SecurityPolicyDetail } from "./models/security-policy-detail.js";
export { securityPolicyStatsSchema, type SecurityPolicyStats } from "./models/security-policy-stats.js";
export { securityPolicySummarySchema, type SecurityPolicySummary } from "./models/security-policy-summary.js";
export {
  serverlessVectorAccelerationSchema,
  type ServerlessVectorAcceleration,
} from "./models/serverless-vector-acceleration.js";
export { Service, serviceSchema } from "./models/service.js";
export { ServiceName, serviceNameSchema } from "./models/service-name.js";
export { serviceOptionsSchema, type ServiceOptions } from "./models/service-options.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export {
  serviceSoftwareOptionsSchema,
  type ServiceSoftwareOptions,
} from "./models/service-software-options.js";
export { serviceVpcEndpointSchema, type ServiceVpcEndpoint } from "./models/service-vpc-endpoint.js";
export {
  ServiceOpensearchDomainRevokeVpcEndpointAccess202111Request,
  serviceOpensearchDomainRevokeVpcEndpointAccess202111RequestSchema,
} from "./models/service-opensearch-domain-revoke-vpc-endpoint-access202111-request.js";
export { Severity, severitySchema } from "./models/severity.js";
export {
  SeverityAmazonOpenSearchServiceEsApi,
  severityAmazonOpenSearchServiceEsApiSchema,
} from "./models/severity-amazon-open-search-service-es-api.js";
export {
  SeverityScheduledAction,
  severityScheduledActionSchema,
} from "./models/severity-scheduled-action.js";
export {
  SeverityValidationFailure,
  severityValidationFailureSchema,
} from "./models/severity-validation-failure.js";
export { SkipUnavailable, skipUnavailableSchema } from "./models/skip-unavailable.js";
export { snapshotOptionsSchema, type SnapshotOptions } from "./models/snapshot-options.js";
export { snapshotOptionsStatusSchema, type SnapshotOptionsStatus } from "./models/snapshot-options-status.js";
export { softwareUpdateOptionsSchema, type SoftwareUpdateOptions } from "./models/software-update-options.js";
export {
  softwareUpdateOptionsStatusSchema,
  type SoftwareUpdateOptionsStatus,
} from "./models/software-update-options-status.js";
export { SortOrder, sortOrderSchema } from "./models/sort-order.js";
export {
  startDomainMaintenanceResponseSchema,
  type StartDomainMaintenanceResponse,
} from "./models/start-domain-maintenance-response.js";
export {
  startElasticsearchServiceSoftwareUpdateResponseSchema,
  type StartElasticsearchServiceSoftwareUpdateResponse,
} from "./models/start-elasticsearch-service-software-update-response.js";
export {
  startMigrationResponseSchema,
  type StartMigrationResponse,
} from "./models/start-migration-response.js";
export { startPipelineResponseSchema, type StartPipelineResponse } from "./models/start-pipeline-response.js";
export {
  startServiceSoftwareUpdateResponseSchema,
  type StartServiceSoftwareUpdateResponse,
} from "./models/start-service-software-update-response.js";
export { State, stateSchema } from "./models/state.js";
export { StateAutoTuneStatus, stateAutoTuneStatusSchema } from "./models/state-auto-tune-status.js";
export {
  StateAutomatedSnapshotPauseOptions,
  stateAutomatedSnapshotPauseOptionsSchema,
} from "./models/state-automated-snapshot-pause-options.js";
export {
  StateEsAutoTuneOptionsOutput,
  stateEsAutoTuneOptionsOutputSchema,
} from "./models/state-es-auto-tune-options-output.js";
export { StateEsOptionStatus, stateEsOptionStatusSchema } from "./models/state-es-option-status.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusCode, statusCodeSchema } from "./models/status-code.js";
export {
  StatusCodeAmazonOpenSearchServiceOpenSearchApi,
  statusCodeAmazonOpenSearchServiceOpenSearchApiSchema,
} from "./models/status-code-amazon-open-search-service-open-search-api.js";
export {
  StatusCodeInboundConnectionStatus,
  statusCodeInboundConnectionStatusSchema,
} from "./models/status-code-inbound-connection-status.js";
export {
  StatusCodeInboundCrossClusterSearchConnectionStatus,
  statusCodeInboundCrossClusterSearchConnectionStatusSchema,
} from "./models/status-code-inbound-cross-cluster-search-connection-status.js";
export {
  StatusCodeOutboundCrossClusterSearchConnectionStatus,
  statusCodeOutboundCrossClusterSearchConnectionStatusSchema,
} from "./models/status-code-outbound-cross-cluster-search-connection-status.js";
export {
  StatusAmazonOpenSearchServiceDataSourceApi,
  statusAmazonOpenSearchServiceDataSourceApiSchema,
} from "./models/status-amazon-open-search-service-data-source-api.js";
export {
  StatusAmazonOpenSearchServiceEsApi,
  statusAmazonOpenSearchServiceEsApiSchema,
} from "./models/status-amazon-open-search-service-es-api.js";
export {
  StatusAmazonOpenSearchServiceIndexApi,
  statusAmazonOpenSearchServiceIndexApiSchema,
} from "./models/status-amazon-open-search-service-index-api.js";
export {
  StatusAmazonOpenSearchServiceOpenSearchApi,
  statusAmazonOpenSearchServiceOpenSearchApiSchema,
} from "./models/status-amazon-open-search-service-open-search-api.js";
export {
  StatusAmazonOpenSearchServiceOperationsApi,
  statusAmazonOpenSearchServiceOperationsApiSchema,
} from "./models/status-amazon-open-search-service-operations-api.js";
export {
  StatusAmazonOpenSearchServiceOsisApi,
  statusAmazonOpenSearchServiceOsisApiSchema,
} from "./models/status-amazon-open-search-service-osis-api.js";
export {
  StatusAmazonOpenSearchServiceReplicationApi,
  statusAmazonOpenSearchServiceReplicationApiSchema,
} from "./models/status-amazon-open-search-service-replication-api.js";
export { StatusCreatefailed, statusCreatefailedSchema } from "./models/status-createfailed.js";
export { StatusCreating, statusCreatingSchema } from "./models/status-creating.js";
export {
  StatusCreatingAmazonOpenSearchServiceOsisApi,
  statusCreatingAmazonOpenSearchServiceOsisApiSchema,
} from "./models/status-creating-amazon-open-search-service-osis-api.js";
export { StatusCreatingUpdating, statusCreatingUpdatingSchema } from "./models/status-creating-updating.js";
export {
  StatusCategoryDiffResult,
  statusCategoryDiffResultSchema,
} from "./models/status-category-diff-result.js";
export { StatusCutoverOptions, statusCutoverOptionsSchema } from "./models/status-cutover-options.js";
export {
  StatusDataSourceAttachmentSummary,
  statusDataSourceAttachmentSummarySchema,
} from "./models/status-data-source-attachment-summary.js";
export {
  StatusDeleteIndexResponse,
  statusDeleteIndexResponseSchema,
} from "./models/status-delete-index-response.js";
export {
  StatusDescribeDataSourceAttachmentResponse,
  statusDescribeDataSourceAttachmentResponseSchema,
} from "./models/status-describe-data-source-attachment-response.js";
export {
  StatusDomainMaintenanceDetails,
  statusDomainMaintenanceDetailsSchema,
} from "./models/status-domain-maintenance-details.js";
export {
  StatusFailoverReplicationResponse,
  statusFailoverReplicationResponseSchema,
} from "./models/status-failover-replication-response.js";
export {
  StatusGetApplicationResponse,
  statusGetApplicationResponseSchema,
} from "./models/status-get-application-response.js";
export {
  StatusGetDomainMaintenanceStatusResponse,
  statusGetDomainMaintenanceStatusResponseSchema,
} from "./models/status-get-domain-maintenance-status-response.js";
export { StatusInsight, statusInsightSchema } from "./models/status-insight.js";
export {
  StatusInsightFeedbackResponse,
  statusInsightFeedbackResponseSchema,
} from "./models/status-insight-feedback-response.js";
export {
  StatusOpensearchDomainDataSource202111Request,
  statusOpensearchDomainDataSource202111RequestSchema,
} from "./models/status-opensearch-domain-data-source202111-request.js";
export {
  StatusOsisChangeProgressStage,
  statusOsisChangeProgressStageSchema,
} from "./models/status-osis-change-progress-stage.js";
export {
  StatusPipelineEndpointConnection,
  statusPipelineEndpointConnectionSchema,
} from "./models/status-pipeline-endpoint-connection.js";
export {
  StatusRemoveReplicationPeerResponse,
  statusRemoveReplicationPeerResponseSchema,
} from "./models/status-remove-replication-peer-response.js";
export { StatusReplicationPeer, statusReplicationPeerSchema } from "./models/status-replication-peer.js";
export { StatusScheduledAction, statusScheduledActionSchema } from "./models/status-scheduled-action.js";
export {
  StatusSwitchoverReplicationResponse,
  statusSwitchoverReplicationResponseSchema,
} from "./models/status-switchover-replication-response.js";
export {
  StatusTrafficSplitOptions,
  statusTrafficSplitOptionsSchema,
} from "./models/status-traffic-split-options.js";
export {
  StatusUpdateIndexResponse,
  statusUpdateIndexResponseSchema,
} from "./models/status-update-index-response.js";
export { StatusVariantTdukch, statusVariantTdukchSchema } from "./models/status-variant-tdukch.js";
export { StepStatus, stepStatusSchema } from "./models/step-status.js";
export {
  StepStatusGetUpgradeStatusResponse,
  stepStatusGetUpgradeStatusResponseSchema,
} from "./models/step-status-get-upgrade-status-response.js";
export { stopPipelineResponseSchema, type StopPipelineResponse } from "./models/stop-pipeline-response.js";
export { storageTypeSchema, type StorageType } from "./models/storage-type.js";
export { storageTypeLimitSchema, type StorageTypeLimit } from "./models/storage-type-limit.js";
export { StorageVolumeType, storageVolumeTypeSchema } from "./models/storage-volume-type.js";
export { streamBucketConfigSchema, type StreamBucketConfig } from "./models/stream-bucket-config.js";
export { SubjectKey, subjectKeySchema } from "./models/subject-key.js";
export {
  switchoverReplicationResponseSchema,
  type SwitchoverReplicationResponse,
} from "./models/switchover-replication-response.js";
export { TlsSecurityPolicy, tlsSecurityPolicySchema } from "./models/tls-security-policy.js";
export {
  TlsSecurityPolicyDomainEndpointOptions,
  tlsSecurityPolicyDomainEndpointOptionsSchema,
} from "./models/tls-security-policy-domain-endpoint-options.js";
export {
  TlsSecurityPolicyEsDomainEndpointOptions,
  tlsSecurityPolicyEsDomainEndpointOptionsSchema,
} from "./models/tls-security-policy-es-domain-endpoint-options.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { tags201511RequestSchema, type Tags201511Request } from "./models/tags201511-request.js";
export { tags202111RequestSchema, type Tags202111Request } from "./models/tags202111-request.js";
export {
  tagsRemoval201511RequestSchema,
  type TagsRemoval201511Request,
} from "./models/tags-removal201511-request.js";
export {
  tagsRemoval202111RequestSchema,
  type TagsRemoval202111Request,
} from "./models/tags-removal202111-request.js";
export { Target, targetSchema } from "./models/target.js";
export {
  TargetCutoverRequestOptions,
  targetCutoverRequestOptionsSchema,
} from "./models/target-cutover-request-options.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { Thumbs, thumbsSchema } from "./models/thumbs.js";
export { trafficPercentsSchema, type TrafficPercents } from "./models/traffic-percents.js";
export { trafficSplitOptionsSchema, type TrafficSplitOptions } from "./models/traffic-split-options.js";
export {
  trafficSplitRequestOptionsSchema,
  type TrafficSplitRequestOptions,
} from "./models/traffic-split-request-options.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeInsight, typeInsightSchema } from "./models/type-insight.js";
export { TypeInsightEntity, typeInsightEntitySchema } from "./models/type-insight-entity.js";
export { TypeInsightField, typeInsightFieldSchema } from "./models/type-insight-field.js";
export { TypeScheduledAction, typeScheduledActionSchema } from "./models/type-scheduled-action.js";
export { Unit, unitSchema } from "./models/unit.js";
export { UnitEsDuration, unitEsDurationSchema } from "./models/unit-es-duration.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export {
  updateAccessPolicyRequestSchema,
  type UpdateAccessPolicyRequest,
} from "./models/update-access-policy-request.js";
export {
  updateAccessPolicyResponseSchema,
  type UpdateAccessPolicyResponse,
} from "./models/update-access-policy-response.js";
export {
  updateAccountSettingsRequestSchema,
  type UpdateAccountSettingsRequest,
} from "./models/update-account-settings-request.js";
export {
  updateAccountSettingsResponseSchema,
  type UpdateAccountSettingsResponse,
} from "./models/update-account-settings-response.js";
export {
  updateApplicationResponseSchema,
  type UpdateApplicationResponse,
} from "./models/update-application-response.js";
export { updateCloneResponseSchema, type UpdateCloneResponse } from "./models/update-clone-response.js";
export {
  updateCollectionDetailSchema,
  type UpdateCollectionDetail,
} from "./models/update-collection-detail.js";
export {
  updateCollectionGroupDetailSchema,
  type UpdateCollectionGroupDetail,
} from "./models/update-collection-group-detail.js";
export {
  updateCollectionGroupRequestSchema,
  type UpdateCollectionGroupRequest,
} from "./models/update-collection-group-request.js";
export {
  updateCollectionGroupResponseSchema,
  type UpdateCollectionGroupResponse,
} from "./models/update-collection-group-response.js";
export {
  updateCollectionRequestSchema,
  type UpdateCollectionRequest,
} from "./models/update-collection-request.js";
export {
  updateCollectionResponseSchema,
  type UpdateCollectionResponse,
} from "./models/update-collection-response.js";
export {
  updateDataSourceResponseSchema,
  type UpdateDataSourceResponse,
} from "./models/update-data-source-response.js";
export {
  updateDirectQueryDataSourceResponseSchema,
  type UpdateDirectQueryDataSourceResponse,
} from "./models/update-direct-query-data-source-response.js";
export {
  updateDomainConfigResponseSchema,
  type UpdateDomainConfigResponse,
} from "./models/update-domain-config-response.js";
export {
  updateElasticsearchDomainConfigResponseSchema,
  type UpdateElasticsearchDomainConfigResponse,
} from "./models/update-elasticsearch-domain-config-response.js";
export {
  updateIamIdentityCenterConfigOptionsSchema,
  type UpdateIamIdentityCenterConfigOptions,
} from "./models/update-iam-identity-center-config-options.js";
export { updateIndexRequestSchema, type UpdateIndexRequest } from "./models/update-index-request.js";
export { updateIndexResponseSchema, type UpdateIndexResponse } from "./models/update-index-response.js";
export {
  updateLifecyclePolicyRequestSchema,
  type UpdateLifecyclePolicyRequest,
} from "./models/update-lifecycle-policy-request.js";
export {
  updateLifecyclePolicyResponseSchema,
  type UpdateLifecyclePolicyResponse,
} from "./models/update-lifecycle-policy-response.js";
export { updatePackageResponseSchema, type UpdatePackageResponse } from "./models/update-package-response.js";
export {
  updatePackageScopeResponseSchema,
  type UpdatePackageScopeResponse,
} from "./models/update-package-scope-response.js";
export {
  updatePipelineResponseSchema,
  type UpdatePipelineResponse,
} from "./models/update-pipeline-response.js";
export {
  updateScheduledActionResponseSchema,
  type UpdateScheduledActionResponse,
} from "./models/update-scheduled-action-response.js";
export {
  updateSecurityConfigRequestSchema,
  type UpdateSecurityConfigRequest,
} from "./models/update-security-config-request.js";
export {
  updateSecurityConfigResponseSchema,
  type UpdateSecurityConfigResponse,
} from "./models/update-security-config-response.js";
export {
  updateSecurityPolicyRequestSchema,
  type UpdateSecurityPolicyRequest,
} from "./models/update-security-policy-request.js";
export {
  updateSecurityPolicyResponseSchema,
  type UpdateSecurityPolicyResponse,
} from "./models/update-security-policy-response.js";
export { UpdateStatus, updateStatusSchema } from "./models/update-status.js";
export {
  UpdateStatusAmazonOpenSearchServiceOpenSearchApi,
  updateStatusAmazonOpenSearchServiceOpenSearchApiSchema,
} from "./models/update-status-amazon-open-search-service-open-search-api.js";
export {
  updateVpcEndpointResponseSchema,
  type UpdateVpcEndpointResponse,
} from "./models/update-vpc-endpoint-response.js";
export { upgradeDomainResponseSchema, type UpgradeDomainResponse } from "./models/upgrade-domain-response.js";
export {
  upgradeElasticsearchDomainResponseSchema,
  type UpgradeElasticsearchDomainResponse,
} from "./models/upgrade-elasticsearch-domain-response.js";
export { upgradeHistorySchema, type UpgradeHistory } from "./models/upgrade-history.js";
export { UpgradeStatus, upgradeStatusSchema } from "./models/upgrade-status.js";
export {
  UpgradeStatusUpgradeHistory,
  upgradeStatusUpgradeHistorySchema,
} from "./models/upgrade-status-upgrade-history.js";
export { UpgradeStep, upgradeStepSchema } from "./models/upgrade-step.js";
export { upgradeStepItemSchema, type UpgradeStepItem } from "./models/upgrade-step-item.js";
export { UpgradeStepStatus, upgradeStepStatusSchema } from "./models/upgrade-step-status.js";
export {
  UpgradeStepStatusUpgradeStepItem,
  upgradeStepStatusUpgradeStepItemSchema,
} from "./models/upgrade-step-status-upgrade-step-item.js";
export {
  UpgradeStepGetUpgradeStatusResponse,
  upgradeStepGetUpgradeStatusResponseSchema,
} from "./models/upgrade-step-get-upgrade-status-response.js";
export {
  UpgradeStepUpgradeStepItem,
  upgradeStepUpgradeStepItemSchema,
} from "./models/upgrade-step-upgrade-step-item.js";
export { UseCase, useCaseSchema } from "./models/use-case.js";
export { useCaseStatusSchema, type UseCaseStatus } from "./models/use-case-status.js";
export {
  UseCaseAmazonOpenSearchServiceEsApi,
  useCaseAmazonOpenSearchServiceEsApiSchema,
} from "./models/use-case-amazon-open-search-service-es-api.js";
export {
  UseCaseOpensearchDomain202111Request,
  useCaseOpensearchDomain202111RequestSchema,
} from "./models/use-case-opensearch-domain202111-request.js";
export { UseCaseVariantHyrigb, useCaseVariantHyrigbSchema } from "./models/use-case-variant-hyrigb.js";
export { vpcDerivedInfoSchema, type VpcDerivedInfo } from "./models/vpc-derived-info.js";
export { vpcDerivedInfoStatusSchema, type VpcDerivedInfoStatus } from "./models/vpc-derived-info-status.js";
export { vpcOptionsSchema, type VpcOptions } from "./models/vpc-options.js";
export {
  validatePipelineResponseSchema,
  type ValidatePipelineResponse,
} from "./models/validate-pipeline-response.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { validationFailureSchema, type ValidationFailure } from "./models/validation-failure.js";
export {
  validationFailureAmazonOpenSearchServiceEsApiSchema,
  type ValidationFailureAmazonOpenSearchServiceEsApi,
} from "./models/validation-failure-amazon-open-search-service-es-api.js";
export { validationMessageSchema, type ValidationMessage } from "./models/validation-message.js";
export { ValueType, valueTypeSchema } from "./models/value-type.js";
export { vectorOptionsSchema, type VectorOptions } from "./models/vector-options.js";
export { versionStatusSchema, type VersionStatus } from "./models/version-status.js";
export { VolumeType, volumeTypeSchema } from "./models/volume-type.js";
export { VolumeTypeEbsOptions, volumeTypeEbsOptionsSchema } from "./models/volume-type-ebs-options.js";
export { VolumeTypeEsEbsOptions, volumeTypeEsEbsOptionsSchema } from "./models/volume-type-es-ebs-options.js";
export { vpcAttachmentOptionsSchema, type VpcAttachmentOptions } from "./models/vpc-attachment-options.js";
export { vpcEndpointSchema, type VpcEndpoint } from "./models/vpc-endpoint.js";
export { vpcEndpointDetailSchema, type VpcEndpointDetail } from "./models/vpc-endpoint-detail.js";
export { vpcEndpointErrorSchema, type VpcEndpointError } from "./models/vpc-endpoint-error.js";
export {
  vpcEndpointErrorDetailSchema,
  type VpcEndpointErrorDetail,
} from "./models/vpc-endpoint-error-detail.js";
export { VpcEndpointManagement, vpcEndpointManagementSchema } from "./models/vpc-endpoint-management.js";
export { vpcEndpointSummarySchema, type VpcEndpointSummary } from "./models/vpc-endpoint-summary.js";
export {
  vpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApiSchema,
  type VpcEndpointSummaryAmazonOpenSearchServiceOpenSearchApi,
} from "./models/vpc-endpoint-summary-amazon-open-search-service-open-search-api.js";
export {
  vpcEndpointAmazonOpenSearchServiceOpenSearchApiSchema,
  type VpcEndpointAmazonOpenSearchServiceOpenSearchApi,
} from "./models/vpc-endpoint-amazon-open-search-service-open-search-api.js";
export {
  vpcOptionsAmazonOpenSearchServiceOsisApiSchema,
  type VpcOptionsAmazonOpenSearchServiceOsisApi,
} from "./models/vpc-options-amazon-open-search-service-osis-api.js";
export { WarmType, warmTypeSchema } from "./models/warm-type.js";
export {
  WarmTypeElasticsearchClusterConfig,
  warmTypeElasticsearchClusterConfigSchema,
} from "./models/warm-type-elasticsearch-cluster-config.js";
export { windowStartTimeSchema, type WindowStartTime } from "./models/window-start-time.js";
export {
  workspaceConfigurationInputSchema,
  type WorkspaceConfigurationInput,
} from "./models/workspace-configuration-input.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonOpenSearchServiceCollectionApi,
  xAmzTargetAmazonOpenSearchServiceCollectionApiSchema,
} from "./models/xamz-target-amazon-open-search-service-collection-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceCollectionGroupApi,
  xAmzTargetAmazonOpenSearchServiceCollectionGroupApiSchema,
} from "./models/xamz-target-amazon-open-search-service-collection-group-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceIndexApi,
  xAmzTargetAmazonOpenSearchServiceIndexApiSchema,
} from "./models/xamz-target-amazon-open-search-service-index-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceIngestionJobApi,
  xAmzTargetAmazonOpenSearchServiceIngestionJobApiSchema,
} from "./models/xamz-target-amazon-open-search-service-ingestion-job-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceIngestionStreamApi,
  xAmzTargetAmazonOpenSearchServiceIngestionStreamApiSchema,
} from "./models/xamz-target-amazon-open-search-service-ingestion-stream-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceLifecyclePolicyApi,
  xAmzTargetAmazonOpenSearchServiceLifecyclePolicyApiSchema,
} from "./models/xamz-target-amazon-open-search-service-lifecycle-policy-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceOperationsApi,
  xAmzTargetAmazonOpenSearchServiceOperationsApiSchema,
} from "./models/xamz-target-amazon-open-search-service-operations-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceSecurityConfigApi,
  xAmzTargetAmazonOpenSearchServiceSecurityConfigApiSchema,
} from "./models/xamz-target-amazon-open-search-service-security-config-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceSecurityPolicyApi,
  xAmzTargetAmazonOpenSearchServiceSecurityPolicyApiSchema,
} from "./models/xamz-target-amazon-open-search-service-security-policy-api.js";
export {
  XAmzTargetAmazonOpenSearchServiceTagsApi,
  xAmzTargetAmazonOpenSearchServiceTagsApiSchema,
} from "./models/xamz-target-amazon-open-search-service-tags-api.js";
export {
  XAmzTargetBatchGetVpcEndpoint,
  xAmzTargetBatchGetVpcEndpointSchema,
} from "./models/xamz-target-batch-get-vpc-endpoint.js";
export {
  XAmzTargetCreateCollection,
  xAmzTargetCreateCollectionSchema,
} from "./models/xamz-target-create-collection.js";
export {
  XAmzTargetCreateCollectionGroup,
  xAmzTargetCreateCollectionGroupSchema,
} from "./models/xamz-target-create-collection-group.js";
export {
  XAmzTargetCreateIngestionJob,
  xAmzTargetCreateIngestionJobSchema,
} from "./models/xamz-target-create-ingestion-job.js";
export {
  XAmzTargetCreateLifecyclePolicy,
  xAmzTargetCreateLifecyclePolicySchema,
} from "./models/xamz-target-create-lifecycle-policy.js";
export {
  XAmzTargetDeleteAccessPolicy,
  xAmzTargetDeleteAccessPolicySchema,
} from "./models/xamz-target-delete-access-policy.js";
export {
  XAmzTargetDeleteCollection,
  xAmzTargetDeleteCollectionSchema,
} from "./models/xamz-target-delete-collection.js";
export {
  XAmzTargetDeleteCollectionGroup,
  xAmzTargetDeleteCollectionGroupSchema,
} from "./models/xamz-target-delete-collection-group.js";
export { XAmzTargetDeleteIndex, xAmzTargetDeleteIndexSchema } from "./models/xamz-target-delete-index.js";
export {
  XAmzTargetDeleteIngestionStream,
  xAmzTargetDeleteIngestionStreamSchema,
} from "./models/xamz-target-delete-ingestion-stream.js";
export {
  XAmzTargetDeleteLifecyclePolicy,
  xAmzTargetDeleteLifecyclePolicySchema,
} from "./models/xamz-target-delete-lifecycle-policy.js";
export {
  XAmzTargetDeleteSecurityConfig,
  xAmzTargetDeleteSecurityConfigSchema,
} from "./models/xamz-target-delete-security-config.js";
export {
  XAmzTargetDeleteSecurityPolicy,
  xAmzTargetDeleteSecurityPolicySchema,
} from "./models/xamz-target-delete-security-policy.js";
export {
  XAmzTargetGetAccessPolicy,
  xAmzTargetGetAccessPolicySchema,
} from "./models/xamz-target-get-access-policy.js";
export {
  XAmzTargetGetAccountSettings,
  xAmzTargetGetAccountSettingsSchema,
} from "./models/xamz-target-get-account-settings.js";
export { XAmzTargetGetIndex, xAmzTargetGetIndexSchema } from "./models/xamz-target-get-index.js";
export {
  XAmzTargetGetIngestionJob,
  xAmzTargetGetIngestionJobSchema,
} from "./models/xamz-target-get-ingestion-job.js";
export {
  XAmzTargetGetIngestionStream,
  xAmzTargetGetIngestionStreamSchema,
} from "./models/xamz-target-get-ingestion-stream.js";
export {
  XAmzTargetGetPoliciesStats,
  xAmzTargetGetPoliciesStatsSchema,
} from "./models/xamz-target-get-policies-stats.js";
export {
  XAmzTargetGetSecurityConfig,
  xAmzTargetGetSecurityConfigSchema,
} from "./models/xamz-target-get-security-config.js";
export {
  XAmzTargetGetSecurityPolicy,
  xAmzTargetGetSecurityPolicySchema,
} from "./models/xamz-target-get-security-policy.js";
export {
  XAmzTargetListAccessPolicies,
  xAmzTargetListAccessPoliciesSchema,
} from "./models/xamz-target-list-access-policies.js";
export {
  XAmzTargetListCollectionGroups,
  xAmzTargetListCollectionGroupsSchema,
} from "./models/xamz-target-list-collection-groups.js";
export {
  XAmzTargetListCollections,
  xAmzTargetListCollectionsSchema,
} from "./models/xamz-target-list-collections.js";
export {
  XAmzTargetListIngestionJobs,
  xAmzTargetListIngestionJobsSchema,
} from "./models/xamz-target-list-ingestion-jobs.js";
export {
  XAmzTargetListIngestionStreams,
  xAmzTargetListIngestionStreamsSchema,
} from "./models/xamz-target-list-ingestion-streams.js";
export {
  XAmzTargetListLifecyclePolicies,
  xAmzTargetListLifecyclePoliciesSchema,
} from "./models/xamz-target-list-lifecycle-policies.js";
export {
  XAmzTargetListSecurityConfigs,
  xAmzTargetListSecurityConfigsSchema,
} from "./models/xamz-target-list-security-configs.js";
export {
  XAmzTargetListSecurityPolicies,
  xAmzTargetListSecurityPoliciesSchema,
} from "./models/xamz-target-list-security-policies.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateAccessPolicy,
  xAmzTargetUpdateAccessPolicySchema,
} from "./models/xamz-target-update-access-policy.js";
export {
  XAmzTargetUpdateAccountSettings,
  xAmzTargetUpdateAccountSettingsSchema,
} from "./models/xamz-target-update-account-settings.js";
export {
  XAmzTargetUpdateCollection,
  xAmzTargetUpdateCollectionSchema,
} from "./models/xamz-target-update-collection.js";
export {
  XAmzTargetUpdateCollectionGroup,
  xAmzTargetUpdateCollectionGroupSchema,
} from "./models/xamz-target-update-collection-group.js";
export { XAmzTargetUpdateIndex, xAmzTargetUpdateIndexSchema } from "./models/xamz-target-update-index.js";
export {
  XAmzTargetUpdateLifecyclePolicy,
  xAmzTargetUpdateLifecyclePolicySchema,
} from "./models/xamz-target-update-lifecycle-policy.js";
export {
  XAmzTargetUpdateSecurityConfig,
  xAmzTargetUpdateSecurityConfigSchema,
} from "./models/xamz-target-update-security-config.js";
export {
  XAmzTargetUpdateSecurityPolicy,
  xAmzTargetUpdateSecurityPolicySchema,
} from "./models/xamz-target-update-security-policy.js";
export { zoneAwarenessConfigSchema, type ZoneAwarenessConfig } from "./models/zone-awareness-config.js";
export { ZoneStatus, zoneStatusSchema } from "./models/zone-status.js";
export {
  ActionListDomainMaintenances,
  actionListDomainMaintenancesSchema,
} from "./models/action-list-domain-maintenances.js";
export {
  EngineTypeListDomainNames,
  engineTypeListDomainNamesSchema,
} from "./models/engine-type-list-domain-names.js";
export { StatusListApplications, statusListApplicationsSchema } from "./models/status-list-applications.js";
export {
  StatusListDomainMaintenances,
  statusListDomainMaintenancesSchema,
} from "./models/status-list-domain-maintenances.js";

export {
  CoreError as AmazonOpensearchError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";

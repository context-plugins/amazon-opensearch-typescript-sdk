import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeProgressStageSchema, type ChangeProgressStage } from "./change-progress-stage.js";
import {
  clonedBlueGreenUpgradeDetailsSchema,
  type ClonedBlueGreenUpgradeDetails,
} from "./cloned-blue-green-upgrade-details.js";
import { configChangeStatusSchema, type ConfigChangeStatus } from "./config-change-status.js";
import { initiatedBySchema, type InitiatedBy } from "./initiated-by.js";
import {
  statusAmazonOpenSearchServiceEsApiSchema,
  type StatusAmazonOpenSearchServiceEsApi,
} from "./status-amazon-open-search-service-es-api.js";
import {
  validationFailureAmazonOpenSearchServiceEsApiSchema,
  type ValidationFailureAmazonOpenSearchServiceEsApi,
} from "./validation-failure-amazon-open-search-service-es-api.js";

export type ChangeProgressStatusDetails = {
  /** The unique change identifier associated with a specific domain configuration change. */
  changeId?: string;
  /** The time at which the configuration change is made on the domain. */
  startTime?: Date;
  /** The overall status of the domain configuration change. */
  status?: StatusAmazonOpenSearchServiceEsApi;
  /** The list of properties in the domain configuration change that are still pending. */
  pendingProperties?: string[];
  /** The list of properties in the domain configuration change that have completed. */
  completedProperties?: string[];
  /** The total number of stages required for the configuration change. */
  totalNumberOfStages?: number;
  /** The specific stages that the domain is going through to perform the configuration change. */
  changeProgressStages?: ChangeProgressStage[];
  /** The last time that the status of the configuration change was updated. */
  lastUpdatedTime?: Date;
  /** The current status of the configuration change. */
  configChangeStatus?: ConfigChangeStatus;
  /** The IAM principal who initiated the configuration change. */
  initiatedBy?: InitiatedBy;
  clonedBlueGreenUpgradeDetails?: ClonedBlueGreenUpgradeDetails;
  /** The validation failures that occurred as a result of the configuration change. */
  validationFailures?: ValidationFailureAmazonOpenSearchServiceEsApi[];
  /** The list of advisory warning codes that were accepted for the configuration change. */
  acceptedWarnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeProgressStatusDetailsSchema: Schema<ChangeProgressStatusDetails> =
  s.object<ChangeProgressStatusDetails>(
    {
      changeId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusAmazonOpenSearchServiceEsApiSchema)),
      pendingProperties: s.optional(s.array(s.string())),
      completedProperties: s.optional(s.array(s.string())),
      totalNumberOfStages: s.optional(s.int()),
      changeProgressStages: s.optional(s.array(s.lazy(() => changeProgressStageSchema))),
      lastUpdatedTime: s.optional(s.dateTime()),
      configChangeStatus: s.optional(s.lazy(() => configChangeStatusSchema)),
      initiatedBy: s.optional(s.lazy(() => initiatedBySchema)),
      clonedBlueGreenUpgradeDetails: s.optional(s.lazy(() => clonedBlueGreenUpgradeDetailsSchema)),
      validationFailures: s.optional(
        s.array(s.lazy(() => validationFailureAmazonOpenSearchServiceEsApiSchema)),
      ),
      acceptedWarnings: s.optional(s.array(s.string())),
      _keysMap: {
        changeId: "ChangeId",
        startTime: "StartTime",
        status: "Status",
        pendingProperties: "PendingProperties",
        completedProperties: "CompletedProperties",
        totalNumberOfStages: "TotalNumberOfStages",
        changeProgressStages: "ChangeProgressStages",
        lastUpdatedTime: "LastUpdatedTime",
        configChangeStatus: "ConfigChangeStatus",
        initiatedBy: "InitiatedBy",
        clonedBlueGreenUpgradeDetails: "ClonedBlueGreenUpgradeDetails",
        validationFailures: "ValidationFailures",
        acceptedWarnings: "AcceptedWarnings",
      },
    },
    { additionalProperties: s.json() },
  );

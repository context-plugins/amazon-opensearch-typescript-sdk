import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { osisChangeProgressStageSchema, type OsisChangeProgressStage } from "./osis-change-progress-stage.js";
import {
  statusAmazonOpenSearchServiceOsisApiSchema,
  type StatusAmazonOpenSearchServiceOsisApi,
} from "./status-amazon-open-search-service-osis-api.js";

export type ChangeProgressStatus = {
  /** The time at which the configuration change is made on the pipeline. */
  startTime?: Date;
  /** The overall status of the pipeline configuration change. */
  status?: StatusAmazonOpenSearchServiceOsisApi;
  /** The total number of stages required for the pipeline configuration change. */
  totalNumberOfStages?: number;
  /**
   * Information about the stages that the pipeline is going through to perform the configuration
   * change.
   */
  changeProgressStages?: OsisChangeProgressStage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeProgressStatusSchema: Schema<ChangeProgressStatus> = s.object<ChangeProgressStatus>(
  {
    startTime: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusAmazonOpenSearchServiceOsisApiSchema)),
    totalNumberOfStages: s.optional(s.int()),
    changeProgressStages: s.optional(s.array(s.lazy(() => osisChangeProgressStageSchema))),
    _keysMap: {
      startTime: "StartTime",
      status: "Status",
      totalNumberOfStages: "TotalNumberOfStages",
      changeProgressStages: "ChangeProgressStages",
    },
  },
  { additionalProperties: s.json() },
);

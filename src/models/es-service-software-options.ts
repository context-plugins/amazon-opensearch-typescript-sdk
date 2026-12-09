import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateStatusSchema, type UpdateStatus } from "./update-status.js";

export type EsServiceSoftwareOptions = {
  /** The current service software version that is present on the domain. */
  currentVersion?: string;
  /** The new service software version if one is available. */
  newVersion?: string;
  /**
   * True if you are able to update you service software version. False if you are not able to
   * update your service software version.
   */
  updateAvailable?: boolean;
  /**
   * True if you are able to cancel your service software version update. False if you are not able
   * to cancel your service software version.
   */
  cancellable?: boolean;
  /**
   * The status of your service software update. This field can take the following values: ELIGIBLE,
   * PENDING_UPDATE, IN_PROGRESS, COMPLETED, and NOT_ELIGIBLE.
   */
  updateStatus?: UpdateStatus;
  /** The description of the UpdateStatus. */
  description?: string;
  /**
   * Timestamp, in Epoch time, until which you can manually request a service software update. After
   * this date, we automatically update your service software.
   */
  automatedUpdateDate?: Date;
  /**
   * True if a service software is never automatically updated. False if a service software is
   * automatically updated after AutomatedUpdateDate.
   */
  optionalDeployment?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esServiceSoftwareOptionsSchema: Schema<EsServiceSoftwareOptions> =
  s.object<EsServiceSoftwareOptions>(
    {
      currentVersion: s.optional(s.string()),
      newVersion: s.optional(s.string()),
      updateAvailable: s.optional(s.boolean()),
      cancellable: s.optional(s.boolean()),
      updateStatus: s.optional(s.lazy(() => updateStatusSchema)),
      description: s.optional(s.string()),
      automatedUpdateDate: s.optional(s.dateTime()),
      optionalDeployment: s.optional(s.boolean()),
      _keysMap: {
        currentVersion: "CurrentVersion",
        newVersion: "NewVersion",
        updateAvailable: "UpdateAvailable",
        cancellable: "Cancellable",
        updateStatus: "UpdateStatus",
        description: "Description",
        automatedUpdateDate: "AutomatedUpdateDate",
        optionalDeployment: "OptionalDeployment",
      },
    },
    { additionalProperties: s.json() },
  );

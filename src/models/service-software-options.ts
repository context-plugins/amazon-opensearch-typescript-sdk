import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateStatusAmazonOpenSearchServiceOpenSearchApiSchema,
  type UpdateStatusAmazonOpenSearchServiceOpenSearchApi,
} from "./update-status-amazon-open-search-service-open-search-api.js";

export type ServiceSoftwareOptions = {
  /** The current service software version present on the domain. */
  currentVersion?: string;
  /** The new service software version, if one is available. */
  newVersion?: string;
  /**
   * True if you're able to update your service software version. False if you can't update your
   * service software version.
   */
  updateAvailable?: boolean;
  /**
   * True if you're able to cancel your service software version update. False if you can't cancel
   * your service software update.
   */
  cancellable?: boolean;
  /** The status of your service software update. */
  updateStatus?: UpdateStatusAmazonOpenSearchServiceOpenSearchApi;
  /** A description of the service software update status. */
  description?: string;
  /**
   * The timestamp, in Epoch time, until which you can manually request a service software update.
   * After this date, we automatically update your service software.
   */
  automatedUpdateDate?: Date;
  /**
   * True if a service software is never automatically updated. False if a service software is
   * automatically updated after the automated update date.
   */
  optionalDeployment?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSoftwareOptionsSchema: Schema<ServiceSoftwareOptions> = s.object<ServiceSoftwareOptions>(
  {
    currentVersion: s.optional(s.string()),
    newVersion: s.optional(s.string()),
    updateAvailable: s.optional(s.boolean()),
    cancellable: s.optional(s.boolean()),
    updateStatus: s.optional(s.lazy(() => updateStatusAmazonOpenSearchServiceOpenSearchApiSchema)),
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

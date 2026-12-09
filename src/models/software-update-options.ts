import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SoftwareUpdateOptions = {
  /** Whether automatic service software updates are enabled for the domain. */
  autoSoftwareUpdateEnabled?: boolean;
  /**
   * Whether the domain should use the latest service software version during a blue/green
   * deployment. If enabled, the domain will automatically use the latest available service software
   * when a blue/green deployment is triggered.
   */
  useLatestServiceSoftwareForBlueGreen?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const softwareUpdateOptionsSchema: Schema<SoftwareUpdateOptions> = s.object<SoftwareUpdateOptions>(
  {
    autoSoftwareUpdateEnabled: s.optional(s.boolean()),
    useLatestServiceSoftwareForBlueGreen: s.optional(s.boolean()),
    _keysMap: {
      autoSoftwareUpdateEnabled: "AutoSoftwareUpdateEnabled",
      useLatestServiceSoftwareForBlueGreen: "UseLatestServiceSoftwareForBlueGreen",
    },
  },
  { additionalProperties: s.json() },
);

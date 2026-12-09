import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneInfoSchema, type AvailabilityZoneInfo } from "./availability-zone-info.js";

export type EnvironmentInfo = {
  /** A list of AvailabilityZoneInfo for the domain. */
  availabilityZoneInformation?: AvailabilityZoneInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentInfoSchema: Schema<EnvironmentInfo> = s.object<EnvironmentInfo>(
  {
    availabilityZoneInformation: s.optional(s.array(s.lazy(() => availabilityZoneInfoSchema))),
    _keysMap: {
      availabilityZoneInformation: "AvailabilityZoneInformation",
    },
  },
  { additionalProperties: s.json() },
);

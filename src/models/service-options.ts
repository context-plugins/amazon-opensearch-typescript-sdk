import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceOptions = {
  /** The list of supported Regions for the service. */
  supportedRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceOptionsSchema: Schema<ServiceOptions> = s.object<ServiceOptions>(
  {
    supportedRegions: s.optional(s.array(s.string())),
    _keysMap: {
      supportedRegions: "SupportedRegions",
    },
  },
  { additionalProperties: s.json() },
);

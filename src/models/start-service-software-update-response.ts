import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSoftwareOptionsSchema, type ServiceSoftwareOptions } from "./service-software-options.js";

export type StartServiceSoftwareUpdateResponse = {
  serviceSoftwareOptions?: ServiceSoftwareOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startServiceSoftwareUpdateResponseSchema: Schema<StartServiceSoftwareUpdateResponse> =
  s.object<StartServiceSoftwareUpdateResponse>(
    {
      serviceSoftwareOptions: s.optional(s.lazy(() => serviceSoftwareOptionsSchema)),
      _keysMap: {
        serviceSoftwareOptions: "ServiceSoftwareOptions",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  esServiceSoftwareOptionsSchema,
  type EsServiceSoftwareOptions,
} from "./es-service-software-options.js";

export type StartElasticsearchServiceSoftwareUpdateResponse = {
  serviceSoftwareOptions?: EsServiceSoftwareOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startElasticsearchServiceSoftwareUpdateResponseSchema: Schema<StartElasticsearchServiceSoftwareUpdateResponse> =
  s.object<StartElasticsearchServiceSoftwareUpdateResponse>(
    {
      serviceSoftwareOptions: s.optional(s.lazy(() => esServiceSoftwareOptionsSchema)),
      _keysMap: {
        serviceSoftwareOptions: "ServiceSoftwareOptions",
      },
    },
    { additionalProperties: s.json() },
  );

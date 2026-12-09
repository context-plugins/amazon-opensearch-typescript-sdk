import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  esServiceSoftwareOptionsSchema,
  type EsServiceSoftwareOptions,
} from "./es-service-software-options.js";

export type CancelElasticsearchServiceSoftwareUpdateResponse = {
  serviceSoftwareOptions?: EsServiceSoftwareOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelElasticsearchServiceSoftwareUpdateResponseSchema: Schema<CancelElasticsearchServiceSoftwareUpdateResponse> =
  s.object<CancelElasticsearchServiceSoftwareUpdateResponse>(
    {
      serviceSoftwareOptions: s.optional(s.lazy(() => esServiceSoftwareOptionsSchema)),
      _keysMap: {
        serviceSoftwareOptions: "ServiceSoftwareOptions",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsServiceSoftwareUpdateStart201511Request = {
  /** The name of the domain that you want to update to the latest service software. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esServiceSoftwareUpdateStart201511RequestSchema: Schema<EsServiceSoftwareUpdateStart201511Request> =
  s.object<EsServiceSoftwareUpdateStart201511Request>(
    {
      domainName: s.string(),
      _keysMap: {
        domainName: "DomainName",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsServiceSoftwareUpdateCancel201511Request = {
  /** The name of the domain that you want to stop the latest service software update on. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esServiceSoftwareUpdateCancel201511RequestSchema: Schema<EsServiceSoftwareUpdateCancel201511Request> =
  s.object<EsServiceSoftwareUpdateCancel201511Request>(
    {
      domainName: s.string(),
      _keysMap: {
        domainName: "DomainName",
      },
    },
    { additionalProperties: s.json() },
  );

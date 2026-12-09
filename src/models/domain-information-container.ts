import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsDomainInformationSchema, type AwsDomainInformation } from "./aws-domain-information.js";

export type DomainInformationContainer = {
  awsDomainInformation?: AwsDomainInformation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainInformationContainerSchema: Schema<DomainInformationContainer> =
  s.object<DomainInformationContainer>(
    {
      awsDomainInformation: s.optional(s.lazy(() => awsDomainInformationSchema)),
      _keysMap: {
        awsDomainInformation: "AWSDomainInformation",
      },
    },
    { additionalProperties: s.json() },
  );

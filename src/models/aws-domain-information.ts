import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsDomainInformation = {
  /** The Amazon Web Services account ID of the domain owner. */
  ownerId?: string;
  /** Name of the domain. */
  domainName: string;
  /** The Amazon Web Services Region in which the domain is located. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsDomainInformationSchema: Schema<AwsDomainInformation> = s.object<AwsDomainInformation>(
  {
    ownerId: s.optional(s.string()),
    domainName: s.string(),
    region: s.optional(s.string()),
    _keysMap: {
      ownerId: "OwnerId",
      domainName: "DomainName",
      region: "Region",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainInformation = {
  ownerId?: string;
  domainName: string;
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainInformationSchema: Schema<DomainInformation> = s.object<DomainInformation>(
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

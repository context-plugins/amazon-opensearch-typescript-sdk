import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsDomainInfo201511Request = {
  /** The Elasticsearch domains for which you want information. */
  domainNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDomainInfo201511RequestSchema: Schema<EsDomainInfo201511Request> =
  s.object<EsDomainInfo201511Request>(
    {
      domainNames: s.array(s.string()),
      _keysMap: {
        domainNames: "DomainNames",
      },
    },
    { additionalProperties: s.json() },
  );

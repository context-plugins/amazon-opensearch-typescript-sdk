import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esDomainInfoSchema, type EsDomainInfo } from "./es-domain-info.js";

export type EsListDomainNamesResponse = {
  /** List of domain names and respective engine types. */
  domainNames?: EsDomainInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esListDomainNamesResponseSchema: Schema<EsListDomainNamesResponse> =
  s.object<EsListDomainNamesResponse>(
    {
      domainNames: s.optional(s.array(s.lazy(() => esDomainInfoSchema))),
      _keysMap: {
        domainNames: "DomainNames",
      },
    },
    { additionalProperties: s.json() },
  );

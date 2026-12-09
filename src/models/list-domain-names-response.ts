import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainInfoSchema, type DomainInfo } from "./domain-info.js";

export type ListDomainNamesResponse = {
  /**
   * The names of all OpenSearch Service domains owned by the current user and their respective
   * engine types.
   */
  domainNames?: DomainInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainNamesResponseSchema: Schema<ListDomainNamesResponse> =
  s.object<ListDomainNamesResponse>(
    {
      domainNames: s.optional(s.array(s.lazy(() => domainInfoSchema))),
      _keysMap: {
        domainNames: "DomainNames",
      },
    },
    { additionalProperties: s.json() },
  );

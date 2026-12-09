import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDomainInfo202111Request = {
  /**
   * Array of OpenSearch Service domain names that you want information about. You must specify at
   * least one domain name.
   */
  domainNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainInfo202111RequestSchema: Schema<OpensearchDomainInfo202111Request> =
  s.object<OpensearchDomainInfo202111Request>(
    {
      domainNames: s.array(s.string()),
      _keysMap: {
        domainNames: "DomainNames",
      },
    },
    { additionalProperties: s.json() },
  );

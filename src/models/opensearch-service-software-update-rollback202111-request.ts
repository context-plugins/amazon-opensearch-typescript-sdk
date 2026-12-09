import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchServiceSoftwareUpdateRollback202111Request = {
  /** The name of the domain to roll back the service software update on. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchServiceSoftwareUpdateRollback202111RequestSchema: Schema<OpensearchServiceSoftwareUpdateRollback202111Request> =
  s.object<OpensearchServiceSoftwareUpdateRollback202111Request>(
    {
      domainName: s.string(),
      _keysMap: {
        domainName: "DomainName",
      },
    },
    { additionalProperties: s.json() },
  );

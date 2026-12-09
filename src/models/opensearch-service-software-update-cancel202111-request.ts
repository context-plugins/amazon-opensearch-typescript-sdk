import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchServiceSoftwareUpdateCancel202111Request = {
  /**
   * Name of the OpenSearch Service domain that you want to cancel the service software update on.
   */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchServiceSoftwareUpdateCancel202111RequestSchema: Schema<OpensearchServiceSoftwareUpdateCancel202111Request> =
  s.object<OpensearchServiceSoftwareUpdateCancel202111Request>(
    {
      domainName: s.string(),
      _keysMap: {
        domainName: "DomainName",
      },
    },
    { additionalProperties: s.json() },
  );

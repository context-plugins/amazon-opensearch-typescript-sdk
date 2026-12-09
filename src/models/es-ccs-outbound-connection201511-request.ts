import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainInformationSchema, type DomainInformation } from "./domain-information.js";

export type EsCcsOutboundConnection201511Request = {
  sourceDomainInfo: DomainInformation;
  destinationDomainInfo: DomainInformation;
  /** Specifies the connection alias that will be used by the customer for this connection. */
  connectionAlias: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esCcsOutboundConnection201511RequestSchema: Schema<EsCcsOutboundConnection201511Request> =
  s.object<EsCcsOutboundConnection201511Request>(
    {
      sourceDomainInfo: domainInformationSchema,
      destinationDomainInfo: domainInformationSchema,
      connectionAlias: s.string(),
      _keysMap: {
        sourceDomainInfo: "SourceDomainInfo",
        destinationDomainInfo: "DestinationDomainInfo",
        connectionAlias: "ConnectionAlias",
      },
    },
    { additionalProperties: s.json() },
  );

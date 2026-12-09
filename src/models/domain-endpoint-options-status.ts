import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainEndpointOptionsSchema, type DomainEndpointOptions } from "./domain-endpoint-options.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type DomainEndpointOptionsStatus = {
  options: DomainEndpointOptions;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainEndpointOptionsStatusSchema: Schema<DomainEndpointOptionsStatus> =
  s.object<DomainEndpointOptionsStatus>(
    {
      options: domainEndpointOptionsSchema,
      status: optionStatusSchema,
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

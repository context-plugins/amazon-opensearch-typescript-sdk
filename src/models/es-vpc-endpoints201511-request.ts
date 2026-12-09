import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esVpcOptionsSchema, type EsVpcOptions } from "./es-vpc-options.js";

export type EsVpcEndpoints201511Request = {
  /** The Amazon Resource Name (ARN) of the domain to grant access to. */
  domainArn: string;
  vpcOptions: EsVpcOptions;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esVpcEndpoints201511RequestSchema: Schema<EsVpcEndpoints201511Request> =
  s.object<EsVpcEndpoints201511Request>(
    {
      domainArn: s.string(),
      vpcOptions: esVpcOptionsSchema,
      clientToken: s.optional(s.string()),
      _keysMap: {
        domainArn: "DomainArn",
        vpcOptions: "VpcOptions",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );

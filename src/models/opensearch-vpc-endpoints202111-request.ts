import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcOptionsSchema, type VpcOptions } from "./vpc-options.js";

export type OpensearchVpcEndpoints202111Request = {
  /** The Amazon Resource Name (ARN) of the domain to create the endpoint for. */
  domainArn: string;
  vpcOptions: VpcOptions;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchVpcEndpoints202111RequestSchema: Schema<OpensearchVpcEndpoints202111Request> =
  s.object<OpensearchVpcEndpoints202111Request>(
    {
      domainArn: s.string(),
      vpcOptions: vpcOptionsSchema,
      clientToken: s.optional(s.string()),
      _keysMap: {
        domainArn: "DomainArn",
        vpcOptions: "VpcOptions",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );

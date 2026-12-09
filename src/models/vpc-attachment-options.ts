import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcAttachmentOptions = {
  /** Whether a VPC is attached to the pipeline. */
  attachToVpc: boolean;
  /**
   * The CIDR block to be reserved for OpenSearch Ingestion to create elastic network interfaces
   * (ENIs).
   */
  cidrBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcAttachmentOptionsSchema: Schema<VpcAttachmentOptions> = s.object<VpcAttachmentOptions>(
  {
    attachToVpc: s.boolean(),
    cidrBlock: s.optional(s.string()),
    _keysMap: {
      attachToVpc: "AttachToVpc",
      cidrBlock: "CidrBlock",
    },
  },
  { additionalProperties: s.json() },
);

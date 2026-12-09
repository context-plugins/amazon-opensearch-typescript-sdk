import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";
import { vpcDerivedInfoSchema, type VpcDerivedInfo } from "./vpc-derived-info.js";

export type VpcDerivedInfoStatus = {
  options: VpcDerivedInfo;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcDerivedInfoStatusSchema: Schema<VpcDerivedInfoStatus> = s.object<VpcDerivedInfoStatus>(
  {
    options: vpcDerivedInfoSchema,
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

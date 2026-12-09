import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The connection mode. */
export const ConnectionMode = {
  Direct: "DIRECT",
  VpcEndpoint: "VPC_ENDPOINT",
} as const;
export type ConnectionMode = (typeof ConnectionMode)[keyof typeof ConnectionMode] | (string & {});

export const connectionModeSchema: EnumSchema<ConnectionMode> = s.enumOf<ConnectionMode>(ConnectionMode);

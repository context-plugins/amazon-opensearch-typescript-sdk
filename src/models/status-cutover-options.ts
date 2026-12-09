import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the cutover. */
export const StatusCutoverOptions = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusCutoverOptions =
  | (typeof StatusCutoverOptions)[keyof typeof StatusCutoverOptions]
  | (string & {});

export const statusCutoverOptionsSchema: EnumSchema<StatusCutoverOptions> =
  s.enumOf<StatusCutoverOptions>(StatusCutoverOptions);

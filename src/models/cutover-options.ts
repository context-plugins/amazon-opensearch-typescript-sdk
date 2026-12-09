import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCutoverOptionsSchema, type StatusCutoverOptions } from "./status-cutover-options.js";
import { targetSchema, type Target } from "./target.js";

export type CutoverOptions = {
  /** The cluster that the domain is cutting over to. */
  target: Target;
  /** The status of the cutover. */
  status: StatusCutoverOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cutoverOptionsSchema: Schema<CutoverOptions> = s.object<CutoverOptions>(
  {
    target: targetSchema,
    status: statusCutoverOptionsSchema,
    _keysMap: {
      target: "Target",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

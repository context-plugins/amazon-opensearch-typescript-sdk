import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";
import { softwareUpdateOptionsSchema, type SoftwareUpdateOptions } from "./software-update-options.js";

export type SoftwareUpdateOptionsStatus = {
  options?: SoftwareUpdateOptions;
  status?: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const softwareUpdateOptionsStatusSchema: Schema<SoftwareUpdateOptionsStatus> =
  s.object<SoftwareUpdateOptionsStatus>(
    {
      options: s.optional(s.lazy(() => softwareUpdateOptionsSchema)),
      status: s.optional(s.lazy(() => optionStatusSchema)),
      _keysMap: {
        options: "Options",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

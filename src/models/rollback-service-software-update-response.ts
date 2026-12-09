import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rollbackServiceSoftwareOptionsSchema,
  type RollbackServiceSoftwareOptions,
} from "./rollback-service-software-options.js";

export type RollbackServiceSoftwareUpdateResponse = {
  rollbackServiceSoftwareOptions?: RollbackServiceSoftwareOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackServiceSoftwareUpdateResponseSchema: Schema<RollbackServiceSoftwareUpdateResponse> =
  s.object<RollbackServiceSoftwareUpdateResponse>(
    {
      rollbackServiceSoftwareOptions: s.optional(s.lazy(() => rollbackServiceSoftwareOptionsSchema)),
      _keysMap: {
        rollbackServiceSoftwareOptions: "RollbackServiceSoftwareOptions",
      },
    },
    { additionalProperties: s.json() },
  );

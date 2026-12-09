import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityDetailsSchema, type CapacityDetails } from "./capacity-details.js";

export type CurrentCapacity = {
  search?: CapacityDetails;
  indexing?: CapacityDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentCapacitySchema: Schema<CurrentCapacity> = s.object<CurrentCapacity>(
  {
    search: s.optional(s.lazy(() => capacityDetailsSchema)),
    indexing: s.optional(s.lazy(() => capacityDetailsSchema)),
  },
  { additionalProperties: s.json() },
);

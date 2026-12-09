import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type DescribePackagesFilter = {
  /** Any field from PackageDetails. */
  name?: Name;
  /** A non-empty list of values for the specified filter field. */
  value?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePackagesFilterSchema: Schema<DescribePackagesFilter> = s.object<DescribePackagesFilter>(
  {
    name: s.optional(s.lazy(() => nameSchema)),
    value: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);

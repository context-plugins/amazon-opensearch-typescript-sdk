import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionStatusSchema, type OptionStatus } from "./option-status.js";

export type VersionStatus = {
  /** The OpenSearch or Elasticsearch version for the specified domain. */
  options: string;
  status: OptionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionStatusSchema: Schema<VersionStatus> = s.object<VersionStatus>(
  {
    options: s.string(),
    status: optionStatusSchema,
    _keysMap: {
      options: "Options",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);

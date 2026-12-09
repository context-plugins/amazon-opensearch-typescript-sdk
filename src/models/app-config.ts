import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchema, type Key } from "./key.js";

export type AppConfig = {
  /** The configuration item to set, such as the admin role for the OpenSearch application. */
  key?: Key;
  /** The value assigned to the configuration key, such as an IAM user ARN. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appConfigSchema: Schema<AppConfig> = s.object<AppConfig>(
  {
    key: s.optional(s.lazy(() => keySchema)),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

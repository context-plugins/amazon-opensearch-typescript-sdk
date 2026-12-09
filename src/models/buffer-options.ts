import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BufferOptions = {
  /** Whether persistent buffering should be enabled. */
  persistentBufferEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bufferOptionsSchema: Schema<BufferOptions> = s.object<BufferOptions>(
  {
    persistentBufferEnabled: s.boolean(),
    _keysMap: {
      persistentBufferEnabled: "PersistentBufferEnabled",
    },
  },
  { additionalProperties: s.json() },
);

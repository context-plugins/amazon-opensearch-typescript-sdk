import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PluginProperties = {
  /** The name of the plugin. */
  name?: string;
  /** The description of the plugin. */
  description?: string;
  /** The version of the plugin. */
  version?: string;
  /** The name of the class to load. */
  className?: string;
  /** The uncompressed size of the plugin. */
  uncompressedSizeInBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pluginPropertiesSchema: Schema<PluginProperties> = s.object<PluginProperties>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    version: s.optional(s.string()),
    className: s.optional(s.string()),
    uncompressedSizeInBytes: s.optional(s.int()),
    _keysMap: {
      name: "Name",
      description: "Description",
      version: "Version",
      className: "ClassName",
      uncompressedSizeInBytes: "UncompressedSizeInBytes",
    },
  },
  { additionalProperties: s.json() },
);

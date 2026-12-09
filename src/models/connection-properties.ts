import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  crossClusterSearchConnectionPropertiesSchema,
  type CrossClusterSearchConnectionProperties,
} from "./cross-cluster-search-connection-properties.js";

export type ConnectionProperties = {
  /**
   * The Endpoint attribute cannot be modified. The endpoint of the remote domain. Applicable for
   * VPC_ENDPOINT connection mode.
   */
  endpoint?: string;
  crossClusterSearch?: CrossClusterSearchConnectionProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionPropertiesSchema: Schema<ConnectionProperties> = s.object<ConnectionProperties>(
  {
    endpoint: s.optional(s.string()),
    crossClusterSearch: s.optional(s.lazy(() => crossClusterSearchConnectionPropertiesSchema)),
    _keysMap: {
      endpoint: "Endpoint",
      crossClusterSearch: "CrossClusterSearch",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { skipUnavailableSchema, type SkipUnavailable } from "./skip-unavailable.js";

export type CrossClusterSearchConnectionProperties = {
  /**
   * The status of the SkipUnavailable setting for the outbound connection. This feature allows you
   * to specify some clusters as optional and ensure that your cross-cluster queries return partial
   * results despite failures on one or more remote clusters.
   */
  skipUnavailable?: SkipUnavailable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossClusterSearchConnectionPropertiesSchema: Schema<CrossClusterSearchConnectionProperties> =
  s.object<CrossClusterSearchConnectionProperties>(
    {
      skipUnavailable: s.optional(s.lazy(() => skipUnavailableSchema)),
      _keysMap: {
        skipUnavailable: "SkipUnavailable",
      },
    },
    { additionalProperties: s.json() },
  );

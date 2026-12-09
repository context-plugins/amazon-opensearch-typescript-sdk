import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { desiredStateSchema, type DesiredState } from "./desired-state.js";

export type NaturalLanguageQueryGenerationOptionsInput = {
  /**
   * The desired state of the natural language query generation feature. Valid values are ENABLED
   * and DISABLED.
   */
  desiredState?: DesiredState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const naturalLanguageQueryGenerationOptionsInputSchema: Schema<NaturalLanguageQueryGenerationOptionsInput> =
  s.object<NaturalLanguageQueryGenerationOptionsInput>(
    {
      desiredState: s.optional(s.lazy(() => desiredStateSchema)),
      _keysMap: {
        desiredState: "DesiredState",
      },
    },
    { additionalProperties: s.json() },
  );

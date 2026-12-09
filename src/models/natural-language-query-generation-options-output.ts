import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentStateSchema, type CurrentState } from "./current-state.js";
import { desiredStateSchema, type DesiredState } from "./desired-state.js";

export type NaturalLanguageQueryGenerationOptionsOutput = {
  /**
   * The desired state of the natural language query generation feature. Valid values are ENABLED
   * and DISABLED.
   */
  desiredState?: DesiredState;
  /**
   * The current state of the natural language query generation feature, indicating completion, in
   * progress, or failure.
   */
  currentState?: CurrentState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const naturalLanguageQueryGenerationOptionsOutputSchema: Schema<NaturalLanguageQueryGenerationOptionsOutput> =
  s.object<NaturalLanguageQueryGenerationOptionsOutput>(
    {
      desiredState: s.optional(s.lazy(() => desiredStateSchema)),
      currentState: s.optional(s.lazy(() => currentStateSchema)),
      _keysMap: {
        desiredState: "DesiredState",
        currentState: "CurrentState",
      },
    },
    { additionalProperties: s.json() },
  );

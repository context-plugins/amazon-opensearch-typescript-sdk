import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationMessageSchema, type ValidationMessage } from "./validation-message.js";

export type ValidatePipelineResponse = {
  /** A boolean indicating whether or not the pipeline configuration is valid. */
  isValid?: boolean;
  /** A list of errors if the configuration is invalid. */
  errors?: ValidationMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePipelineResponseSchema: Schema<ValidatePipelineResponse> =
  s.object<ValidatePipelineResponse>(
    {
      isValid: s.optional(s.boolean()),
      errors: s.optional(s.array(s.lazy(() => validationMessageSchema))),
      _keysMap: {
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );

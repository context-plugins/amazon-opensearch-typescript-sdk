import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineBlueprint = {
  /** The name of the blueprint. */
  blueprintName?: string;
  /** The YAML configuration of the blueprint. */
  pipelineConfigurationBody?: string;
  /** The display name of the blueprint. */
  displayName?: string;
  /** A description of the blueprint. */
  displayDescription?: string;
  /** The name of the service that the blueprint is associated with. */
  service?: string;
  /** The use case that the blueprint relates to. */
  useCase?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineBlueprintSchema: Schema<PipelineBlueprint> = s.object<PipelineBlueprint>(
  {
    blueprintName: s.optional(s.string()),
    pipelineConfigurationBody: s.optional(s.string()),
    displayName: s.optional(s.string()),
    displayDescription: s.optional(s.string()),
    service: s.optional(s.string()),
    useCase: s.optional(s.string()),
    _keysMap: {
      blueprintName: "BlueprintName",
      pipelineConfigurationBody: "PipelineConfigurationBody",
      displayName: "DisplayName",
      displayDescription: "DisplayDescription",
      service: "Service",
      useCase: "UseCase",
    },
  },
  { additionalProperties: s.json() },
);

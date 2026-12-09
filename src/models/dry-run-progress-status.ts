import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationFailureSchema, type ValidationFailure } from "./validation-failure.js";

export type DryRunProgressStatus = {
  /** The unique identifier of the dry run. */
  dryRunId: string;
  /** The current status of the dry run. */
  dryRunStatus: string;
  /** The timestamp when the dry run was initiated. */
  creationDate: string;
  /** The timestamp when the dry run was last updated. */
  updateDate: string;
  /** The validation failures that occurred as a result of the dry run. */
  validationFailures?: ValidationFailure[];
  /** The list of advisory warning codes that were accepted for the configuration change. */
  acceptedWarnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dryRunProgressStatusSchema: Schema<DryRunProgressStatus> = s.object<DryRunProgressStatus>(
  {
    dryRunId: s.string(),
    dryRunStatus: s.string(),
    creationDate: s.string(),
    updateDate: s.string(),
    validationFailures: s.optional(s.array(s.lazy(() => validationFailureSchema))),
    acceptedWarnings: s.optional(s.array(s.string())),
    _keysMap: {
      dryRunId: "DryRunId",
      dryRunStatus: "DryRunStatus",
      creationDate: "CreationDate",
      updateDate: "UpdateDate",
      validationFailures: "ValidationFailures",
      acceptedWarnings: "AcceptedWarnings",
    },
  },
  { additionalProperties: s.json() },
);

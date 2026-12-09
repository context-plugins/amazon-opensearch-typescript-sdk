import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChangeProgressStage = {
  /** The name of the stage. */
  name?: string;
  /** The status of the stage. */
  status?: string;
  /** The description of the stage. */
  description?: string;
  /** The most recent updated timestamp of the stage. */
  lastUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeProgressStageSchema: Schema<ChangeProgressStage> = s.object<ChangeProgressStage>(
  {
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    description: s.optional(s.string()),
    lastUpdated: s.optional(s.dateTime()),
    _keysMap: {
      name: "Name",
      status: "Status",
      description: "Description",
      lastUpdated: "LastUpdated",
    },
  },
  { additionalProperties: s.json() },
);

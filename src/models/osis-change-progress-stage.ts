import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusOsisChangeProgressStageSchema,
  type StatusOsisChangeProgressStage,
} from "./status-osis-change-progress-stage.js";

export type OsisChangeProgressStage = {
  /** The name of the stage. */
  name?: string;
  /** The current status of the stage that the change is in. */
  status?: StatusOsisChangeProgressStage;
  /** A description of the stage. */
  description?: string;
  /** The most recent updated timestamp of the stage. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osisChangeProgressStageSchema: Schema<OsisChangeProgressStage> =
  s.object<OsisChangeProgressStage>(
    {
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusOsisChangeProgressStageSchema)),
      description: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.dateTime()),
      _keysMap: {
        name: "Name",
        status: "Status",
        description: "Description",
        lastUpdatedAt: "LastUpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );

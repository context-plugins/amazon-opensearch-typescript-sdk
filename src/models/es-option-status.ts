import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateEsOptionStatusSchema, type StateEsOptionStatus } from "./state-es-option-status.js";

export type EsOptionStatus = {
  /** Timestamp which tells the creation date for the entity. */
  creationDate: Date;
  /** Timestamp which tells the last updated time for the entity. */
  updateDate: Date;
  /** Specifies the latest version for the entity. */
  updateVersion?: number;
  /** Provides the OptionState for the Elasticsearch domain. */
  state: StateEsOptionStatus;
  /** Indicates whether the Elasticsearch domain is being deleted. */
  pendingDeletion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esOptionStatusSchema: Schema<EsOptionStatus> = s.object<EsOptionStatus>(
  {
    creationDate: s.dateTime(),
    updateDate: s.dateTime(),
    updateVersion: s.optional(s.int()),
    state: stateEsOptionStatusSchema,
    pendingDeletion: s.optional(s.boolean()),
    _keysMap: {
      creationDate: "CreationDate",
      updateDate: "UpdateDate",
      updateVersion: "UpdateVersion",
      state: "State",
      pendingDeletion: "PendingDeletion",
    },
  },
  { additionalProperties: s.json() },
);

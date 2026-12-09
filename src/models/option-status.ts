import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type OptionStatus = {
  /** The timestamp when the entity was created. */
  creationDate: Date;
  /** The timestamp of the last time the entity was updated. */
  updateDate: Date;
  /** The latest version of the entity. */
  updateVersion?: number;
  /** The state of the entity. */
  state: State;
  /** Indicates whether the entity is being deleted. */
  pendingDeletion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optionStatusSchema: Schema<OptionStatus> = s.object<OptionStatus>(
  {
    creationDate: s.dateTime(),
    updateDate: s.dateTime(),
    updateVersion: s.optional(s.int()),
    state: stateSchema,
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

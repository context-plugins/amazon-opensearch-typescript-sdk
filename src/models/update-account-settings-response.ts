import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSettingsDetailSchema, type AccountSettingsDetail } from "./account-settings-detail.js";

export type UpdateAccountSettingsResponse = {
  accountSettingsDetail?: AccountSettingsDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccountSettingsResponseSchema: Schema<UpdateAccountSettingsResponse> =
  s.object<UpdateAccountSettingsResponse>(
    {
      accountSettingsDetail: s.optional(s.lazy(() => accountSettingsDetailSchema)),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchDefaultApplicationSetting202111Request = {
  applicationArn: string;
  /**
   * Set to true to set the specified ARN as the default application. Set to false to clear the
   * default application.
   */
  setAsDefault: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDefaultApplicationSetting202111RequestSchema: Schema<OpensearchDefaultApplicationSetting202111Request> =
  s.object<OpensearchDefaultApplicationSetting202111Request>(
    {
      applicationArn: s.string(),
      setAsDefault: s.boolean(),
    },
    { additionalProperties: s.json() },
  );

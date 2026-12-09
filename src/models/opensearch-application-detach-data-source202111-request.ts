import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchApplicationDetachDataSource202111Request = {
  dataSourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchApplicationDetachDataSource202111RequestSchema: Schema<OpensearchApplicationDetachDataSource202111Request> =
  s.object<OpensearchApplicationDetachDataSource202111Request>(
    {
      dataSourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );

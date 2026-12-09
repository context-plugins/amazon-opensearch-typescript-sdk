import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchApplicationDescribeDataSourceAttachment202111Request = {
  dataSourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchApplicationDescribeDataSourceAttachment202111RequestSchema: Schema<OpensearchApplicationDescribeDataSourceAttachment202111Request> =
  s.object<OpensearchApplicationDescribeDataSourceAttachment202111Request>(
    {
      dataSourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );

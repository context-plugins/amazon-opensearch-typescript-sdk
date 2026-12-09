import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpensearchApplicationListDataSourceAttachments202111Request = {
  /** The pagination token from a previous call to retrieve the next set of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. The default is 50. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchApplicationListDataSourceAttachments202111RequestSchema: Schema<OpensearchApplicationListDataSourceAttachments202111Request> =
  s.object<OpensearchApplicationListDataSourceAttachments202111Request>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

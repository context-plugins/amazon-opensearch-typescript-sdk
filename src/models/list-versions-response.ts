import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListVersionsResponse = {
  /**
   * A list of all versions of OpenSearch and Elasticsearch that Amazon OpenSearch Service supports.
   */
  versions?: string[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVersionsResponseSchema: Schema<ListVersionsResponse> = s.object<ListVersionsResponse>(
  {
    versions: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    _keysMap: {
      versions: "Versions",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);

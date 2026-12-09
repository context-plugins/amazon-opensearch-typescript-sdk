import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoTuneSchema, type AutoTune } from "./auto-tune.js";

export type DescribeDomainAutoTunesResponse = {
  /** The list of setting adjustments that Auto-Tune has made to the domain. */
  autoTunes?: AutoTune[];
  /**
   * When nextToken is returned, there are more results available. The value of nextToken is a
   * unique pagination token for each page. Send the request again using the returned token to
   * retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainAutoTunesResponseSchema: Schema<DescribeDomainAutoTunesResponse> =
  s.object<DescribeDomainAutoTunesResponse>(
    {
      autoTunes: s.optional(s.array(s.lazy(() => autoTuneSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        autoTunes: "AutoTunes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

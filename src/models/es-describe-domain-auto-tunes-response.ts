import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esAutoTuneSchema, type EsAutoTune } from "./es-auto-tune.js";

export type EsDescribeDomainAutoTunesResponse = {
  /**
   * Specifies the list of setting adjustments that Auto-Tune has made to the domain. See the
   * Developer Guide for more information.
   */
  autoTunes?: EsAutoTune[];
  /** Specifies an identifier to allow retrieval of paginated results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esDescribeDomainAutoTunesResponseSchema: Schema<EsDescribeDomainAutoTunesResponse> =
  s.object<EsDescribeDomainAutoTunesResponse>(
    {
      autoTunes: s.optional(s.array(s.lazy(() => esAutoTuneSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        autoTunes: "AutoTunes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );

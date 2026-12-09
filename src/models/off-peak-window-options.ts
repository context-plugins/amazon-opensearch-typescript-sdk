import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offPeakWindowSchema, type OffPeakWindow } from "./off-peak-window.js";

export type OffPeakWindowOptions = {
  /**
   * Whether to enable an off-peak window. This option is only available when modifying a domain
   * created prior to February 16, 2023, not when creating a new domain. All domains created after
   * this date have the off-peak window enabled by default. You can't disable the off-peak window
   * after it's enabled for a domain.
   */
  enabled?: boolean;
  offPeakWindow?: OffPeakWindow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offPeakWindowOptionsSchema: Schema<OffPeakWindowOptions> = s.object<OffPeakWindowOptions>(
  {
    enabled: s.optional(s.boolean()),
    offPeakWindow: s.optional(s.lazy(() => offPeakWindowSchema)),
    _keysMap: {
      enabled: "Enabled",
      offPeakWindow: "OffPeakWindow",
    },
  },
  { additionalProperties: s.json() },
);

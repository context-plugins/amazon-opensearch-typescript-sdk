import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackageVendingOptions = {
  /**
   * Indicates whether the package vending feature is enabled, allowing the package to be used by
   * other users.
   */
  vendingEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageVendingOptionsSchema: Schema<PackageVendingOptions> = s.object<PackageVendingOptions>(
  {
    vendingEnabled: s.boolean(),
    _keysMap: {
      vendingEnabled: "VendingEnabled",
    },
  },
  { additionalProperties: s.json() },
);

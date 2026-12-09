import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceTypeSchema, type DataSourceType } from "./data-source-type.js";

export type OpensearchDomainDataSource202111Request = {
  /** A name for the data source. */
  name: string;
  /** Exactly one member is set. */
  dataSourceType: DataSourceType;
  /** A description of the data source. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainDataSource202111RequestSchema: Schema<OpensearchDomainDataSource202111Request> =
  s.object<OpensearchDomainDataSource202111Request>(
    {
      name: s.string(),
      dataSourceType: dataSourceTypeSchema,
      description: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        dataSourceType: "DataSourceType",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );

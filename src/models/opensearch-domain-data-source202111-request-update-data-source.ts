import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceTypeSchema, type DataSourceType } from "./data-source-type.js";
import {
  statusOpensearchDomainDataSource202111RequestSchema,
  type StatusOpensearchDomainDataSource202111Request,
} from "./status-opensearch-domain-data-source202111-request.js";

export type OpensearchDomainDataSource202111RequestUpdateDataSource = {
  /** Exactly one member is set. */
  dataSourceType: DataSourceType;
  /** A new description of the data source. */
  description?: string;
  /** The status of the data source update. */
  status?: StatusOpensearchDomainDataSource202111Request;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opensearchDomainDataSource202111RequestUpdateDataSourceSchema: Schema<OpensearchDomainDataSource202111RequestUpdateDataSource> =
  s.object<OpensearchDomainDataSource202111RequestUpdateDataSource>(
    {
      dataSourceType: dataSourceTypeSchema,
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusOpensearchDomainDataSource202111RequestSchema)),
      _keysMap: {
        dataSourceType: "DataSourceType",
        description: "Description",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );

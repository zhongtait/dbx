import type { ColumnInfo } from "@/types/database";

export type DataGridColumnNullability = "nullable" | "required";

export function resolveDataGridColumnNullability(context: "results" | "table-data" | undefined, column: Pick<ColumnInfo, "is_nullable"> | undefined): DataGridColumnNullability | undefined {
  if (context !== "results" || !column) return undefined;
  return column.is_nullable ? "nullable" : "required";
}

export function resolveDataGridColumnsByResultIndex(options: { resultColumns: readonly string[]; sourceColumns?: readonly (string | undefined)[]; tableColumns: readonly ColumnInfo[] }): Array<ColumnInfo | undefined> {
  const columnsByName = new Map<string, ColumnInfo>();
  const columnsByLowercaseName = new Map<string, ColumnInfo | undefined>();
  for (const column of options.tableColumns) {
    columnsByName.set(column.name, column);
    const key = column.name.toLowerCase();
    // Only fall back to a case-insensitive match when it identifies one column.
    columnsByLowercaseName.set(key, columnsByLowercaseName.has(key) ? undefined : column);
  }
  return options.resultColumns.map((resultColumn, index) => {
    const columnName = options.sourceColumns ? options.sourceColumns[index] : resultColumn;
    return columnName ? (columnsByName.get(columnName) ?? columnsByLowercaseName.get(columnName.toLowerCase())) : undefined;
  });
}

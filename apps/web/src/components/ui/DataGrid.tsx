"use client";

import {
  ArrowsInIcon,
  ArrowsOutIcon,
  CaretDoubleLeftIcon,
  CaretDoubleRightIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CaretUpDownIcon,
  CaretUpIcon,
  DownloadSimpleIcon,
  MagnifyingGlassIcon,
  XIcon,
} from "@/components/ui/icons";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type FilterFn,
  type SortingState,
} from "@tanstack/react-table";
import { useTranslations } from "next-intl";
import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/shadcn/button";
import { Input } from "@/components/shadcn/input";
import { Hint } from "./Hint";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shadcn/select";
import { cn } from "@/lib/utils";

/** What a column needs beyond TanStack's definition. */
export interface GridColumnMeta {
  /** Right aligned, tabular figures; filtered as a min to max range. */
  numeric?: boolean;
  /** Filter control: free text (default), a choice of the column's values, a number range, or none. */
  filter?: "text" | "select" | "range" | false;
  /** Plain text for the CSV export and the select filter (defaults to the raw value). */
  text?: (value: unknown) => string;
}

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    numeric?: boolean;
    filter?: "text" | "select" | "range" | false;
    text?: (value: unknown) => string;
  }
}

export type GridColumn<Row> = ColumnDef<Row, unknown> & { meta?: GridColumnMeta; header: string };

const PAGE_SIZES = [10, 25, 50, 100] as const;

/** Text of a cell for search and the CSV export (a column's `text`, else the raw value). */
const cellText = (meta: GridColumnMeta | undefined, value: unknown) => (meta?.text ? meta.text(value) : String(value ?? ""));

/** The search box: a row matches when every word appears in one of its cells. */
const matchesSearch: FilterFn<unknown> = (row, _id, query: string) => {
  const haystack = row
    .getAllCells()
    .map((c) => cellText(c.column.columnDef.meta, c.getValue()))
    .join(" ")
    .toLowerCase();
  return String(query)
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
};

/**
 * Every data table in the app: sorting, one search box across all columns, pages with a choice of rows per page,
 * a fixed header and a pinned first column inside a scroll area, full screen, and a CSV download
 * of the filtered rows. Built on TanStack Table and the shadcn/ui parts. The first column should
 * identify the row (a bond number, a draw), since it stays visible while scrolling sideways.
 */
export function DataGrid<Row>({
  columns,
  data,
  caption,
  fileName = "bondcheck.csv",
  initialPageSize = 25,
  initialSorting = [],
  toolbar,
  empty,
}: {
  columns: GridColumn<Row>[];
  data: Row[];
  /** Names the table for screen readers and the full screen view. */
  caption: string;
  fileName?: string;
  initialPageSize?: (typeof PAGE_SIZES)[number];
  initialSorting?: SortingState;
  /** Extra controls shown before the grid's own (a summary, a button). */
  toolbar?: ReactNode;
  /** Shown in the body when there are no rows at all (before any filter). */
  empty?: ReactNode;
}) {
  const t = useTranslations("common.grid");
  const id = useId();
  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: initialPageSize as number,
  });
  const [full, setFull] = useState(false);
  // A table that fits on one page stays a plain table: no buttons, no pages.
  const small = data.length <= PAGE_SIZES[0];
  // Full screen fills the window below the site header, so the navigation stays in reach.
  const [top, setTop] = useState(0);
  const toggleFull = () => {
    if (!full)
      setTop(
        Math.max(0, document.querySelector("body header")?.getBoundingClientRect().bottom ?? 0),
      );
    setFull((f) => !f);
  };

  const cols = useMemo(() => columns.map((c) => ({ ...c, enableColumnFilter: false })), [columns]);

  const table = useReactTable({
    data,
    columns: cols,
    state: { sorting, globalFilter: search, pagination },
    globalFilterFn: matchesSearch as FilterFn<Row>,
    onSortingChange: setSorting,
    onGlobalFilterChange: (v: string) => {
      setSearch(v);
      setPagination((p) => ({ ...p, pageIndex: 0 }));
    },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // Escape leaves full screen; the page behind does not scroll while it is open.
  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [full]);

  const filtered = table.getFilteredRowModel().rows;
  const total = filtered.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const from = total === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min(total, (pageIndex + 1) * pageSize);
  const pages = Math.max(1, table.getPageCount());

  const exportCsv = () => {
    const leaves = table.getVisibleLeafColumns();
    const esc = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
    const lines = [leaves.map((c) => esc(String(c.columnDef.header))).join(",")];
    for (const row of filtered) {
      lines.push(
        leaves
          .map((c) => {
            const v = row.getValue(c.id);
            return esc(cellText(c.columnDef.meta, v));
          })
          .join(","),
      );
    }
    const url = URL.createObjectURL(
      new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" }),
    );
    const a = Object.assign(document.createElement("a"), { href: url, download: fileName });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role={full ? "dialog" : undefined}
      aria-modal={full || undefined}
      aria-label={full ? caption : undefined}
      style={full ? { top } : undefined}
      className={cn(
        "flex flex-col gap-3",
        full && "fixed inset-x-0 bottom-0 z-30 bg-paper p-3 sm:p-6",
      )}
    >
      <div className={cn("flex flex-wrap items-center gap-2", small && !toolbar && "hidden")}>
        {toolbar ? <div className="me-auto">{toolbar}</div> : <span className="me-auto" />}
        {small ? null : (
          <>
            <div className="relative w-full sm:w-64">
              <MagnifyingGlassIcon aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
              <Input
                type="search"
                inputMode="search"
                value={search}
                onChange={(e) => table.setGlobalFilter(e.target.value)}
                placeholder={t("searchTable")}
                aria-label={t("searchIn", { table: caption })}
                className="h-10 bg-surface ps-9 pe-9 text-base [&::-webkit-search-cancel-button]:hidden"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => table.setGlobalFilter("")}
                  aria-label={t("clearSearch")}
                  className="absolute end-1 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-ink-2 hover:text-ink"
                >
                  <XIcon aria-hidden="true" className="size-4" />
                </button>
              ) : null}
            </div>
            <Hint label={t("exportCsv")}>
              <Button type="button" variant="outline" size="sm" onClick={exportCsv} disabled={total === 0}>
                <DownloadSimpleIcon aria-hidden="true" />
                <span className="max-sm:sr-only">{t("exportCsv")}</span>
              </Button>
            </Hint>
            <Hint label={full ? t("restore") : t("maximize")}>
              <Button type="button" variant="outline" size="sm" onClick={toggleFull} aria-pressed={full}>
                {full ? <ArrowsInIcon aria-hidden="true" /> : <ArrowsOutIcon aria-hidden="true" />}
                <span className="max-sm:sr-only">{full ? t("restore") : t("maximize")}</span>
              </Button>
            </Hint>
          </>
        )}
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label={caption}
        className={cn(
          "overflow-auto rounded-xl border border-line bg-surface focus-visible:outline-2 focus-visible:outline-focus",
          full ? "min-h-0 flex-1" : "max-h-[70vh]",
        )}
      >
        <table className="w-full border-separate border-spacing-0 text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="sticky top-0 z-20">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((h, i) => {
                  const meta = h.column.columnDef.meta;
                  const sorted = h.column.getIsSorted();
                  return (
                    <th
                      key={h.id}
                      scope="col"
                      aria-sort={
                        sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : undefined
                      }
                      className={cn(
                        "border-b border-line bg-surface-2 px-3 py-2 align-top font-semibold whitespace-nowrap text-ink-2",
                        meta?.numeric ? "text-end" : "text-start",
                        i === 0 && "sticky start-0 z-10",
                      )}
                    >
                      {h.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={h.column.getToggleSortingHandler()}
                          aria-label={t("sortBy", { column: String(h.column.columnDef.header) })}
                          className={cn(
                            "inline-flex min-h-8 items-center gap-1 hover:text-ink",
                            meta?.numeric && "flex-row-reverse",
                          )}
                        >
                          {String(h.column.columnDef.header)}
                          {sorted === "asc" ? (
                            <CaretUpIcon aria-hidden="true" className="size-3.5" />
                          ) : sorted === "desc" ? (
                            <CaretDownIcon aria-hidden="true" className="size-3.5" />
                          ) : (
                            <CaretUpDownIcon aria-hidden="true" className="size-3.5 opacity-50" />
                          )}
                        </button>
                      ) : (
                        String(h.column.columnDef.header)
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={table.getVisibleLeafColumns().length}
                  className="px-3 py-8 text-center text-ink-2"
                >
                  {data.length === 0 && empty ? empty : t("noMatches")}
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="group">
                  {row.getVisibleCells().map((cell, i) => {
                    const meta = cell.column.columnDef.meta;
                    const Cell = i === 0 ? "th" : "td";
                    return (
                      <Cell
                        key={cell.id}
                        scope={i === 0 ? "row" : undefined}
                        className={cn(
                          "border-b border-line bg-surface px-3 py-2 align-middle font-normal text-ink group-hover:bg-surface-2",
                          meta?.numeric ? "text-end tabular-nums whitespace-nowrap" : "text-start",
                          i === 0 && "sticky start-0 z-10 border-e",
                        )}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </Cell>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 text-sm text-ink-2",
          small && "hidden",
        )}
      >
        <div className="flex items-center gap-2">
          <label htmlFor={`${id}-size`}>{t("rowsPerPage")}</label>
          <Select value={String(pageSize)} onValueChange={(v) => table.setPageSize(Number(v))}>
            <SelectTrigger id={`${id}-size`} size="sm" className="w-20 bg-surface">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZES.map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <p aria-live="polite" className="tabular-nums">
          {t("showing", { from, to, total })}
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          {t("page", { page: pageIndex + 1, pages })}
        </p>
        <div className="flex items-center gap-1">
          {(
            [
              ["first", CaretDoubleLeftIcon, () => table.firstPage(), !table.getCanPreviousPage()],
              ["previous", CaretLeftIcon, () => table.previousPage(), !table.getCanPreviousPage()],
              ["next", CaretRightIcon, () => table.nextPage(), !table.getCanNextPage()],
              ["last", CaretDoubleRightIcon, () => table.lastPage(), !table.getCanNextPage()],
            ] as const
          ).map(([key, Icon, go, disabled]) => (
            <Hint key={key} label={t(key)}>
              <Button type="button" variant="outline" size="icon" className="size-9" onClick={go} disabled={disabled} aria-label={t(key)}>
                <Icon aria-hidden="true" className="rtl:-scale-x-100" />
              </Button>
            </Hint>
          ))}
        </div>
      </div>
    </div>
  );
}


/** A column of a {@link StaticGrid}: plain data, so a server component can describe it. */
export interface StaticColumn {
  key: string;
  header: string;
  numeric?: boolean;
  filter?: GridColumnMeta["filter"];
}

/** A row of a {@link StaticGrid}: rendered cells, plus a plain value per cell to sort, filter and export by. */
export interface StaticRow {
  id: string;
  cells: ReactNode[];
  values: (string | number | null)[];
}

/**
 * {@link DataGrid} for rows that were rendered elsewhere (usually on the server by `DataTable`).
 * Columns with only a handful of distinct values get a choice filter instead of a text box.
 */
export function StaticGrid({
  columns,
  rows,
  caption,
  empty,
  fileName,
}: {
  columns: StaticColumn[];
  rows: StaticRow[];
  caption: string;
  empty?: ReactNode;
  fileName?: string;
}) {
  const grid = useMemo<GridColumn<StaticRow>[]>(
    () =>
      columns.map((c, i) => {
        const distinct = new Set(rows.map((r) => r.values[i])).size;
        const filter =
          c.filter ??
          (c.numeric ? "range" : rows.length > 10 && distinct <= 12 ? "select" : "text");
        return {
          id: c.key,
          header: c.header,
          accessorFn: (r: StaticRow) => r.values[i] ?? undefined,
          sortUndefined: "last",
          meta: { numeric: c.numeric, filter },
          cell: ({ row }: { row: { original: StaticRow } }) => row.original.cells[i],
        } as GridColumn<StaticRow>;
      }),
    [columns, rows],
  );
  return (
    <DataGrid
      columns={grid}
      data={rows}
      caption={caption}
      empty={empty}
      fileName={fileName}
      toolbar={<p className="text-sm font-semibold text-ink">{caption}</p>}
    />
  );
}

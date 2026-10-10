"use client"

import { useTable, type ColumnDef, type RowData ,   type ColumnFiltersState, type SortingState,} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { features } from "./data-table-features"
import { Button } from "@/components/ui/button"
import * as React from "react"
import { Input } from "@/components/ui/input"
import { useDataTable } from "./use-data-table"
interface DataTableProps<TData extends RowData > {
  columns: ColumnDef<typeof features, TData,any >[],
    data: TData[]
  searchColumn?:string
    actions?: React.ReactNode,
    totalPages:number,
 platform?: {
 name: string; 
 id: string; 
 description: string | null; 
 defaultCurrency: string; 
 logoURL: string; 
 timezone: string | null; 
 defaultLanguage: string; 
 contactEmail: string;  } | null
}


export function DataTable<TData extends RowData >({
  columns,
  data,
  platform,
searchColumn,
totalPages,
  actions,
}: DataTableProps<TData >) {







  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )

const { searchParams, updateParams } = useDataTable()
 const page=searchParams.get("page") ?? 1


const table = useTable ({
    features,
    data,
    columns,
    meta: {
    platform,
  },
    onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
    state: {
    sorting,
    columnFilters,
    },
  })

  return (
    <div>
        <div className="overflow-hidden rounded-md  border">
               <div className="flex items-center justify-between p-4">
                    <Input
                    placeholder={`Filter ${searchColumn ?? "results"}...`}   
                    defaultValue={searchParams.get("search") ?? ""}
                      onChange={(e) =>updateParams("search", e.target.value)}
                    className="max-w-sm"
                    />

                      {actions}

                </div>
        <Table>
            <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                    return (
                    <TableHead key={header.id}>
                        {header.isPlaceholder ? null : (
                        <table.FlexRender header={header} />
                        )}
                    </TableHead>
                    )
                })}
                </TableRow>
            ))}
            </TableHeader>
            <TableBody>
            {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                >
                    {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                        <table.FlexRender cell={cell} />
                    </TableCell>
                    ))}
                </TableRow>
                ))
            ) : (
                <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                </TableCell>
                </TableRow>
            )}
            </TableBody>
        </Table>
        </div>

     <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
            onClick={() => updateParams("page", String(Number(page) - 1))} 
            disabled={Number(page) <= 1} 
                   >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
            onClick={() => updateParams("page", String(Number(page) + 1))} 
        disabled={Number(page) >= totalPages}
          >
          Next
        </Button>
      </div>

    </div>  
  )
}
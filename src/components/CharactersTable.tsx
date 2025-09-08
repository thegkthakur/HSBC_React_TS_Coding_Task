import React from 'react';
import { type ColumnDef, getCoreRowModel, useReactTable, flexRender } from '@tanstack/react-table';
import { Link } from '@tanstack/react-router';
import type { Character } from '../api';

type Props = { data: Character[] }

export default function CharactersTable({ data }: Props) {
  const columns = React.useMemo<ColumnDef<Character>[]>(() => [
    {
      header: 'Avatar',
      accessorKey: 'image',
      cell: ({ getValue, row }) => (
        <Link to="/character/$id" params={{ id: String(row.original.id) }}>
          <img src={String(getValue())} alt={row.original.name} width={48} height={48} style={{ borderRadius: 8 }} />
        </Link>
      ),
      size: 64
    },
    {
      header: 'Name',
      accessorKey: 'name',
      cell: ({ getValue, row }) => (
        <Link to="/character/$id" params={{ id: String(row.original.id) }}>
          {String(getValue())}
        </Link>
      )
    },
    { header: 'Status', accessorKey: 'status' },
    { header: 'Species', accessorKey: 'species' },
    { header: 'Gender', accessorKey: 'gender' },
    { header: 'Origin', accessorFn: r => r.origin.name },
    { header: 'Location', accessorFn: r => r.location.name },
    { header: 'Episodes', accessorFn: r => r.episode.length }
  ], [])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map(hg => (
          <tr key={hg.id}>
            {hg.headers.map(h => (
              <th key={h.id}>
                {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map(row => (
          <tr key={row.id}>
            {row.getVisibleCells().map(cell => (
              <td key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
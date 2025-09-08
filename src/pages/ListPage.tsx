import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useSearch } from '@tanstack/react-router';
import { fetchCharacters } from '../api'
import CharactersTable from '../components/CharactersTable'
import Pagination from '../components/Pagination'

export default function ListPage() {
  const search = useSearch({ from: '/' }) as { page?: number }
  const page = search.page ?? 1
  const navigate = useNavigate()

  const {
    data,
    isFetching,
    isError,
    error,
    refetch
  } = useQuery({
    queryKey: ['characters', page],
    queryFn: () => fetchCharacters(page),
    keepPreviousData: true,
    staleTime: 1000 * 30
  })

  const total = data?.info.pages ?? 1
  const goto = (p: number) => navigate({ to: '/', search: { page: Math.max(1, Math.min(p, total)) } })

  return (
    <section>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <h2 style={{ margin: 0, flex: 1 }}>Characters</h2>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => refetch()} title="Refresh current page">Refresh</button>
          <span className="small">{isFetching ? 'Fetching…' : ''}</span>
        </div>
      </div>

      {isError && <div style={{ color: 'crimson' }}>{(error as Error)?.message}</div>}

      {data ? <div>
        <div className="table-wrapper">
          <CharactersTable data={data.results} />
        </div>

        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Pagination page={page} pages={data.info.pages} onPrev={() => goto(page - 1)} onNext={() => goto(page + 1)} onJump={goto} />
          <div className="small">Total characters: {data.info.count}</div>
        </div>
      </div> : <div>Loading page {page}…</div>}
    </section>
  )
}
import React from 'react'
import { useParams, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchCharacterById } from '../api'

export default function CharacterPage() {
  const params = useParams({ from: '/character/$id' }) as { id: string }
  const id = params.id

  const { data, isFetching, isError, error } = useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacterById(id),
    enabled: !!id
  })

  if (isFetching) return <div>Loading character…</div>
  if (isError) return <div style={{ color: 'crimson' }}>{(error as Error)?.message}</div>
  if (!data) return <div>Not found</div>

  const c = data

  return (
    <article>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ margin: 0 }}>{c.name}</h2>
        <Link to="/" search={{ page: 1 }}>← Back to list</Link>
      </div>

      <div className="detail-grid">
        <img src={c.image} alt={c.name} width={200} height={200} style={{ borderRadius: 10 }} />
        <div>
          <dl style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 6 }}>
            <dt>Status</dt><dd>{c.status}</dd>
            <dt>Species</dt><dd>{c.species}</dd>
            {c.type && (<><dt>Type</dt><dd>{c.type}</dd></>)}
            <dt>Gender</dt><dd>{c.gender}</dd>
            <dt>Origin</dt><dd>{c.origin.name}</dd>
            <dt>Location</dt><dd>{c.location.name}</dd>
            <dt>Episodes</dt><dd>{c.episode.length}</dd>
            <dt>Created</dt><dd>{new Date(c.created).toLocaleString()}</dd>
          </dl>
        </div>
      </div>
    </article>
  )
}
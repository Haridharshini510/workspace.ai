import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Compass, Search } from 'lucide-react'
import { useWorkspaceItems } from '@/hooks/use-workspace-items'
import { InboxReader, sourceLabel } from '@/components/workspace-items/InboxReader'
import { OpportunityList, groupOpportunities } from '@/components/opportunities/OpportunityList'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { itemStatusLabels } from '@/lib/constants'
import '@/components/opportunities/opportunities.css'

const compact = '(max-width: 899px)'

export default function OpportunitiesPage() {
  const list = useWorkspaceItems({ type: 'opportunity' })
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [small, setSmall] = useState(() => matchMedia(compact).matches)
  const [now, setNow] = useState(Date.now)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [bySource, setBySource] = useState(false)

  useEffect(() => {
    const media = matchMedia(compact)
    const resize = () => setSmall(media.matches)
    media.addEventListener('change', resize)
    const timer = window.setInterval(() => setNow(Date.now()), 60000)
    return () => {
      media.removeEventListener('change', resize)
      window.clearInterval(timer)
    }
  }, [])

  const term = search.trim().toLowerCase()
  const items = (list.data ?? []).filter(item =>
    (!status || status === item.status) &&
    (!term || [item.title, item.description, sourceLabel(item), item.source]
      .some(text => text?.toLowerCase().includes(term)))
  )
  const groups = groupOpportunities(items, bySource, now)
  const selected = items.find(item => item._id === params.get('item')) ?? (small ? undefined : groups[0]?.[1][0])
  const clear = () => { if (params.has('item')) setParams({}, { replace: true }) }
  const back = () => location.state?.fromOpportunities ? navigate(-1) : clear()
  const filtered = !!(term || status)

  return (
    <div className="ib-layout op">
      <section className="ib-list" aria-label="Opportunities" hidden={small && !!selected}>
        <div className="ib-top">
          <div className="ib-title"><h1>Opportunities</h1></div>
          <div className="ib-search">
            <label><Search size={16} />
              <input type="search" aria-label="Search opportunities" placeholder="Search opportunities"
                value={search} onChange={e => { setSearch(e.target.value); clear() }} />
            </label>
          </div>
          <div className="op-controls">
            <select aria-label="Filter by status" value={status} onChange={e => { setStatus(e.target.value); clear() }}>
              <option value="">All statuses</option>
              {Object.entries(itemStatusLabels).map(([value, label]) =>
                <option key={value} value={value}>{label}</option>)}
            </select>
            <select aria-label="Group opportunities" value={bySource ? 'source' : 'deadline'}
              onChange={e => { setBySource(e.target.value === 'source'); clear() }}>
              <option value="deadline">By deadline</option>
              <option value="source">By source</option>
            </select>
          </div>
          <div className="ib-summary">
            <span aria-live="polite">{filtered ? 'Results' : 'All opportunities'} {list.isSuccess && items.length}</span>
            {filtered && <button onClick={() => { setSearch(''); setStatus(''); clear() }}>Clear filters</button>}
          </div>
        </div>
        <div className="ib-rows">
          {list.isPending ? <LoadingSpinner /> : list.isError ? (
            <ErrorMessage message="Failed to load opportunities." onRetry={() => list.refetch()} />
          ) : !items.length ? (
            <p className="ib-empty">{filtered ? 'No matches. Try a different search or status.' :
              'Opportunities from your Inbox will appear here.'}</p>
          ) : <OpportunityList key={JSON.stringify([bySource, term, status])} groups={groups}
            selectedId={selected?._id} onSelect={item => setParams({ item }, {
              replace: !small, state: { fromOpportunities: small }
            })} />}
        </div>
      </section>
      {selected ? <InboxReader key={selected._id} item={selected} backLabel="Opportunities"
        onBack={small ? back : undefined} onDeleted={clear} /> : !small && (
        <div className="ib-placeholder"><Compass size={28} />
          {list.isPending ? 'Loading opportunities...' : 'No opportunity selected'}
        </div>
      )}
    </div>
  )
}

import { Link, useNavigate, useParams } from 'react-router-dom'
import { useWorkspaceItem } from '@/hooks/use-workspace-items'
import { InboxReader } from '@/components/workspace-items/InboxReader'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { routes } from '@/lib/constants'

export default function ItemDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const item = useWorkspaceItem(id!)
  if (item.isPending) return <LoadingSpinner />
  if (item.isError || !item.data) return <>
    <Link to={routes.info}>Back to Inbox</Link>
    <ErrorMessage message="Failed to load item." onRetry={() => item.refetch()} />
  </>
  return <div className="ib-standalone">
    <InboxReader key={id} item={item.data} onBack={() => navigate(routes.info)}
      onDeleted={() => navigate(routes.info, { replace: true })} />
  </div>
}

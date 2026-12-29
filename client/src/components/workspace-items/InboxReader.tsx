import { useState } from 'react'
import { ArrowLeft, Pencil, Sparkles, Trash2, Zap } from 'lucide-react'
import { useActionability, useItemCommitments, useGenerateCommitment, useUpdateWorkspaceItem, useDeleteWorkspaceItem } from '@/hooks/use-workspace-items'
import { WorkspaceItemForm } from './WorkspaceItemForm'
import { DeleteItemDialog } from './DeleteItemDialog'
import { Dialog } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import { itemStatusLabels, itemTypeLabels, priorityLabels } from '@/lib/constants'
import { formatDate, statusLabel } from '@/lib/utils'
import type { WorkspaceItem } from '@/types/workspace-item'
import './inbox.css'

export function sourceLabel(item: WorkspaceItem) {
  return /^gmail(:|$)/i.test(item.source) ? 'Gmail' : item.source?.trim() || itemTypeLabels[item.type]
}

export function SourceMark({ item }: { item: WorkspaceItem }) {
  const source = sourceLabel(item)
  return <span className="ib-mark" aria-hidden="true">
    {source === 'Gmail' ? <img src="/verseo/app1.svg" width="17" alt="" /> : source.charAt(0).toUpperCase()}
  </span>
}

interface Props {
  item: WorkspaceItem
  inline?: { pending: boolean; onType: (type: WorkspaceItem['type']) => void }
  backLabel?: string
  onBack?: () => void
  onDeleted: () => void
}

export function InboxReader({ item, inline, backLabel = "Inbox", onBack, onDeleted }: Props) {
  const assessment = useActionability(item._id)
  const linked = useItemCommitments(item._id)
  const generate = useGenerateCommitment()
  const update = useUpdateWorkspaceItem()
  const remove = useDeleteWorkspaceItem()
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null)
  const close = () => setDialog(null)
  const result = generate.data

  const tools = <>
    <button className="ib-icon" title="Edit item" aria-label="Edit item" onClick={() => setDialog('edit')}><Pencil size={16} /></button>
    <button className="ib-icon" title="Delete item" aria-label="Delete item" onClick={() => setDialog('delete')}><Trash2 size={16} /></button>
  </>
  const generation = (
    <Button size="sm" disabled={generate.isPending} onClick={() => generate.mutate(item._id)}>
      <Zap size={14} />{generate.isPending ? 'Generating...' : 'Generate commitment'}
    </Button>
  )
  const feedback = <>
    {result && <p role="status">{result.outcome === 'created' ? 'Commitment created.' :
      result.outcome === 'already_exists' ? 'A commitment already exists for this item.' :
      result.reason || statusLabel(result.outcome)}</p>}
    {generate.isError && <p role="alert">Could not generate a commitment. Please try again.</p>}
  </>
  const details = <>
      <section className="ib-assessment">
        <h3><Sparkles size={16} />Action assessment</h3>
        {assessment.isPending ? <p>Checking for actions...</p> : assessment.isError ? (
          <p>Assessment unavailable. <button onClick={() => assessment.refetch()}>Retry</button></p>
        ) : <p><strong>{statusLabel(assessment.data.decision)}</strong> &middot; {assessment.data.reason}</p>}
        {!inline && <>{generation}{feedback}</>}
      </section>
      <dl className="ib-meta">
        <div><dt>Deadline</dt><dd>{formatDate(item.deadline)}</dd></div>
        {item.eventDate && <div><dt>Event date</dt><dd>{formatDate(item.eventDate)}</dd></div>}
        <div><dt>Priority</dt><dd>{priorityLabels[item.priority]}</dd></div>
        <div><dt>Status</dt><dd>{itemStatusLabels[item.status]}</dd></div>
      </dl>
      {!inline && <p className="ib-copy">{item.description}</p>}
      <section className="ib-linked">
        <h3>Linked commitments</h3>
        {linked.isPending ? <p>Loading commitments...</p> : linked.isError ? (
          <p>Could not load commitments. <button onClick={() => linked.refetch()}>Retry</button></p>
        ) : !linked.data.length ? <p>No commitments linked yet.</p> : linked.data.map(task => (
          <div className="ib-task" key={task._id}>
            <strong>{task.title}</strong>
            <p>{statusLabel(task.status)} &middot; {priorityLabels[task.priority]} priority
              {task.deadline && <> &middot; Due {formatDate(task.deadline)}</>}
            </p>
          </div>
        ))}
      </section>
  </>
  return (
    <article className="ib-reader" aria-label="Item details" tabIndex={inline ? undefined : 0}>
      {inline ? <>
        <p className="ib-copy">{item.description}</p>
        <div className="feed-controls">
          {generation}
          <label>Type<select value={item.type} disabled={inline.pending || update.isPending}
            onChange={e => inline.onType(e.target.value as WorkspaceItem["type"])}>
            {(["information", "announcement", "event"] as const).map(type =>
              <option key={type} value={type}>{itemTypeLabels[type]}</option>)}
          </select></label>
          {tools}
        </div>
        {feedback}
        <details><summary>More details{linked.data?.length ? " (" + linked.data.length + " linked)" : ""}</summary>{details}</details>
      </> : <>
      <div className="ib-tools">
        {onBack && <button className="ib-back" onClick={onBack}><ArrowLeft size={16} />{backLabel}</button>}
        <span>{itemTypeLabels[item.type]}</span>
        {tools}
      </div>
      <h2>{item.title}</h2>
      <div className="ib-byline">
        <SourceMark item={item} />
        <span>{sourceLabel(item)}</span>
        <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
      </div>
      {details}
      </>}
      <Dialog open={dialog === 'edit'} onClose={close} title="Edit Item">
        {dialog === 'edit' && <WorkspaceItemForm initial={item} onCancel={close} isPending={update.isPending}
          onSubmit={payload => update.mutate({ id: item._id, payload }, { onSuccess: close })} />}
      </Dialog>
      <DeleteItemDialog open={dialog === 'delete'} onClose={close} isPending={remove.isPending} title={item.title}
        onConfirm={() => remove.mutate(item._id, { onSuccess: () => { close(); onDeleted() } })} />
    </article>
  )
}

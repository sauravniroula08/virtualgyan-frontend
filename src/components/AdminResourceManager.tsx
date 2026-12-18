import { useEffect, useState, type FormEvent } from 'react'
import { createAdminResource, listAdminResource } from '../services/adminService'
import { getErrorMessage } from '../services/api'
import type { AdminRecord, AdminResourceColumn, AdminResourceField, AdminResourceName } from '../types'

export function AdminResourceManager({ resource, title, description, fields, columns }: {
  resource: AdminResourceName
  title: string
  description: string
  fields: AdminResourceField[]
  columns: AdminResourceColumn[]
}) {
  const [records, setRecords] = useState<AdminRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let active = true
    listAdminResource(resource)
      .then((loadedRecords) => {
        if (active) setRecords(loadedRecords)
      })
      .catch((reason) => {
        if (active) setError(getErrorMessage(reason, `Unable to load ${title.toLowerCase()}.`))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [resource, title])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setSaving(true)
    setError('')
    setMessage('')
    const formData = new FormData(event.currentTarget)
    const record = Object.fromEntries(fields.map((field) => [field.name, String(formData.get(field.name) ?? '').trim()]))
    try {
      await createAdminResource(resource, record)
      form.reset()
      setMessage(`${title} record saved.`)
      try {
        setRecords(await listAdminResource(resource))
      } catch (reason) {
        setError(getErrorMessage(reason, `Record saved, but unable to refresh ${title.toLowerCase()}.`))
      }
    } catch (reason) {
      setError(getErrorMessage(reason, `Unable to save ${title.toLowerCase()}.`))
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="page-content resource-page">
      <header className="page-heading"><div><h1>{title}</h1><p>{description}</p></div></header>
      {error && <div className="alert-error" role="alert">{error}</div>}
      {message && <p className="success-message" role="status">{message}</p>}
      <section className="panel resource-form-panel">
        <h2>Add record</h2>
        <form className="resource-form" onSubmit={submit}>
          {fields.map((field) => (
            <label className="form-field" key={field.name}>
              <span>{field.label}</span>
              {field.type === 'textarea'
                ? <textarea name={field.name} required={field.required} rows={3} />
                : field.type === 'select'
                  ? <select name={field.name} required={field.required}><option value="">Select…</option>{field.options?.map((option) => <option key={option}>{option}</option>)}</select>
                  : <input name={field.name} type={field.type ?? 'text'} placeholder={field.placeholder} required={field.required} min={field.type === 'number' ? '0' : undefined} />}
            </label>
          ))}
          <div className="resource-form-actions"><button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save record'}</button></div>
        </form>
      </section>
      <section className="panel table-panel">
        <div className="table-scroll"><table><thead><tr>{columns.map((column) => <th key={column.name}>{column.label}</th>)}</tr></thead>
          <tbody>{loading
            ? <tr><td className="empty-row" colSpan={columns.length}>Loading…</td></tr>
            : records.length === 0
              ? <tr><td className="empty-row" colSpan={columns.length}>No records yet.</td></tr>
              : records.map((record, index) => <tr key={String(record.id ?? record.user_id ?? record.class_id ?? record.subject_id ?? record.exam_id ?? record.notice_id ?? record.log_id ?? index)}>
                {columns.map((column) => <td key={column.name}>{formatValue(record[column.name])}</td>)}
              </tr>)}
          </tbody>
        </table></div>
      </section>
    </main>
  )
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return String(value)
}

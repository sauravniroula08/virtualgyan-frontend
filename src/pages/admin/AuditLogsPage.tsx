import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function AuditLogsPage() {
  return <AdminResourceManager
    resource="audit-logs"
    title="Audit Logs"
    description="Record an administrative action and review stored audit entries."
    fields={[
      { name: 'action', label: 'Action', required: true },
      { name: 'target_table', label: 'Target table', required: true },
      { name: 'target_id', label: 'Target ID' },
      { name: 'details', label: 'Details', type: 'textarea' },
    ]}
    columns={[
      { name: 'action', label: 'Action' },
      { name: 'target_table', label: 'Target table' },
      { name: 'target_id', label: 'Target ID' },
      { name: 'details', label: 'Details' },
      { name: 'created_at', label: 'Created' },
    ]}
  />
}

import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function NoticesPage() {
  return <AdminResourceManager
    resource="notices"
    title="Notices & Events"
    description="Publish notices and event information to the selected audience."
    fields={[
      { name: 'title', label: 'Title', required: true },
      { name: 'content', label: 'Notice or event details', type: 'textarea', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['announcement', 'event', 'exam', 'deadline'], required: true },
      { name: 'target_role', label: 'Audience', type: 'select', options: ['all', 'admin', 'teacher', 'student'], required: true },
      { name: 'event_date', label: 'Event date', type: 'date' },
    ]}
    columns={[
      { name: 'title', label: 'Title' },
      { name: 'category', label: 'Category' },
      { name: 'target_role', label: 'Audience' },
      { name: 'event_date', label: 'Event date' },
      { name: 'created_at', label: 'Created' },
    ]}
  />
}

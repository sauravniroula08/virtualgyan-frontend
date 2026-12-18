import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function AcademicYearsPage() {
  return <AdminResourceManager
    resource="academic-years"
    title="Academic Years"
    description="Add academic year records used by classes and examinations."
    fields={[
      { name: 'academic_year', label: 'Academic year', placeholder: '2084 BS', required: true },
      { name: 'start_date', label: 'Start date', type: 'date', required: true },
      { name: 'end_date', label: 'End date', type: 'date', required: true },
    ]}
    columns={[
      { name: 'academic_year', label: 'Academic year' },
      { name: 'start_date', label: 'Start date' },
      { name: 'end_date', label: 'End date' },
      { name: 'created_at', label: 'Created' },
    ]}
  />
}

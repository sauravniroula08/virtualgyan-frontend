import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function ExaminationsPage() {
  return <AdminResourceManager
    resource="examinations"
    title="Examinations"
    description="Create exams and set their academic year and schedule window."
    fields={[
      { name: 'exam_name', label: 'Exam name', required: true },
      { name: 'academic_year', label: 'Academic year', placeholder: '2084 BS', required: true },
      { name: 'start_date', label: 'Start date', type: 'date', required: true },
      { name: 'end_date', label: 'End date', type: 'date', required: true },
      { name: 'is_published', label: 'Status', type: 'select', options: ['Draft', 'Published'], required: true },
    ]}
    columns={[
      { name: 'exam_name', label: 'Examination' },
      { name: 'academic_year', label: 'Academic year' },
      { name: 'start_date', label: 'Starts' },
      { name: 'end_date', label: 'Ends' },
      { name: 'is_published', label: 'Published' },
    ]}
  />
}

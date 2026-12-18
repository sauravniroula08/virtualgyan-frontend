import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function SubjectsPage() {
  return <AdminResourceManager
    resource="subjects"
    title="Subjects"
    description="Add subjects with their assessment marks."
    fields={[
      { name: 'subject_code', label: 'Subject code', required: true },
      { name: 'subject_name', label: 'Subject name', required: true },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'full_marks', label: 'Full marks', type: 'number', required: true },
      { name: 'pass_marks', label: 'Pass marks', type: 'number', required: true },
    ]}
    columns={[
      { name: 'subject_code', label: 'Code' },
      { name: 'subject_name', label: 'Subject' },
      { name: 'full_marks', label: 'Full marks' },
      { name: 'pass_marks', label: 'Pass marks' },
    ]}
  />
}

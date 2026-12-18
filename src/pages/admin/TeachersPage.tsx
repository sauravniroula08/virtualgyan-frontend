import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function TeachersPage() {
  return <AdminResourceManager
    resource="teachers"
    title="Teachers"
    description="Create teacher accounts and manage staff records."
    fields={[
      { name: 'full_name', label: 'Full name', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Temporary password (12+ characters)', type: 'password', required: true },
      { name: 'phone', label: 'Phone' },
      { name: 'employee_code', label: 'Employee code', required: true },
      { name: 'department', label: 'Department' },
      { name: 'qualification', label: 'Qualification' },
      { name: 'hire_date', label: 'Hire date', type: 'date' },
    ]}
    columns={[
      { name: 'full_name', label: 'Teacher' },
      { name: 'email', label: 'Email' },
      { name: 'employee_code', label: 'Employee code' },
      { name: 'department', label: 'Department' },
      { name: 'qualification', label: 'Qualification' },
    ]}
  />
}

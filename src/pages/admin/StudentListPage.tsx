import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, StatusBadge } from '../../components/AdminPrimitives'
import { getErrorMessage } from '../../services/api'
import { getStudents, listAdminResource, setStudentStatus } from '../../services/adminService'
import type { AdminRecord, Student } from '../../types'

export default function StudentListPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [classFilter, setClassFilter] = useState('')
  const [classes, setClasses] = useState<AdminRecord[]>([])
  const [statusFilter, setStatusFilter] = useState('')
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  useEffect(() => {
    listAdminResource('classes')
      .then(setClasses)
      .catch((reason) => setError(getErrorMessage(reason, 'Unable to load class filters.')))
  }, [])

  useEffect(() => {
    getStudents({
      search: query || undefined,
      class_id: classFilter || undefined,
      status: statusFilter ? statusFilter as Student['status'] : undefined,
      page,
      limit: pageSize,
    }).then((result) => {
      setStudents(result.students)
      setTotal(result.total)
    })
      .catch((reason) => setError(getErrorMessage(reason, 'Unable to load students.')))
      .finally(() => setLoading(false))
  }, [query, classFilter, statusFilter, page])

  const pages = Math.max(1, Math.ceil(total / pageSize))
  const visible = students

  async function toggleStatus(student: Student) {
    const status = student.status === 'Active' ? 'Inactive' : 'Active'
    if (!window.confirm(`Are you sure you want to ${status === 'Inactive' ? 'deactivate' : 'activate'} ${student.name}?`)) return
    try {
      await setStudentStatus(student.id, status)
      setStudents((current) => current.map((item) => item.id === student.id ? { ...item, status } : item))
    } catch (reason) {
      setError(getErrorMessage(reason, 'Unable to update student status.'))
    }
  }

  function exportList() {
    const csv = ['Student ID,Name,Email,Class,Guardian,Status', ...students.map((student) =>
      [student.id, student.name, student.email, student.className, student.guardian, student.status].map((value) => `"${value.replaceAll('"', '""')}"`).join(','))].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'virtual-gyan-students.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="page-content">
      <header className="page-heading"><div><h1>Student Directory</h1><p>Manage enrolled students, academic placements, and account activation status.</p></div>
        <div className="button-row"><button className="button button-secondary" onClick={exportList}><Icon name="download" />Export List</button><Link className="button button-primary" to="/admin/students/new"><Icon name="add" />Add Student</Link></div>
      </header>
      {error && <div className="alert-error" role="alert">{error}</div>}
      <section className="panel table-panel">
        <div className="filter-bar">
          <label className="search-field"><Icon name="search" /><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Search by student name, ID, or guardian..." /></label>
          <div className="filter-selects">
            <select aria-label="Filter by Class" value={classFilter} onChange={(event) => { setClassFilter(event.target.value); setPage(1) }}><option value="">All Classes</option>{classes.map((classRecord) => <option key={String(classRecord.class_id)} value={String(classRecord.class_id)}>{`${String(classRecord.class_name)} - ${String(classRecord.section)} (${String(classRecord.academic_year)})`}</option>)}</select>
            <select aria-label="Filter by Status" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }}><option value="">All Statuses</option><option>Active</option><option>Inactive</option></select>
          </div>
        </div>
        <div className="table-scroll"><table className="student-table"><thead><tr><th>Student ID</th><th>Student Name</th><th>Class &amp; Roll</th><th>Guardian Contact</th><th>Status</th><th className="align-right">Actions</th></tr></thead>
          <tbody>{loading ? <tr><td className="empty-row" colSpan={6}>Loading students…</td></tr> : visible.map((student, index) => <tr key={student.id}>
            <td className="mono">{student.id}</td>
            <td><div className="student-name-cell"><span className={`student-avatar avatar-${index % 4}`}>{student.name.split(' ').map((part) => part[0]).join('')}</span><span><Link className="student-name" to={`/admin/students/${encodeURIComponent(student.id)}`}>{student.name}</Link><small>{student.email}</small></span></div></td>
            <td>{student.className} · Roll {student.roll}</td><td>{student.guardian} · {student.guardianPhone}</td><td><StatusBadge status={student.status} /></td>
            <td className="align-right"><div className="row-actions"><Link to={`/admin/students/${encodeURIComponent(student.id)}`}>View</Link><span>|</span><button className={student.status === 'Active' ? 'danger-text' : 'success-text'} onClick={() => toggleStatus(student)}>{student.status === 'Active' ? 'Deactivate' : 'Activate'}</button></div></td>
          </tr>)}
            {!loading && visible.length === 0 && <tr><td className="empty-row" colSpan={6}>{query || classFilter || statusFilter ? 'No students match the selected filters.' : 'No students yet.'}</td></tr>}
          </tbody>
        </table></div>
        <footer className="pagination"><span>Showing {total ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, total)} of {total.toLocaleString()} students</span>
          <div><button disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</button><span className="current-page">{page}</span><button disabled={page >= pages} onClick={() => setPage((current) => Math.min(pages, current + 1))}>Next</button></div>
        </footer>
      </section>
    </main>
  )
}

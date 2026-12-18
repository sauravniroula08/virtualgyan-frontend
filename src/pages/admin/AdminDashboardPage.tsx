import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Exam, Icon, StatCard, StatusBadge } from '../../components/AdminPrimitives'
import { useAuth } from '../../context/auth-context'
import { getErrorMessage } from '../../services/api'
import { getDashboard } from '../../services/adminService'
import type { AdminDashboardData } from '../../types'

export default function AdminDashboardPage() {
  const { user } = useAuth()
  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getDashboard()
      .then(setDashboard)
      .catch((reason) => setError(getErrorMessage(reason, 'Unable to load dashboard data.')))
  }, [])

  if (!dashboard && !error) return <div className="app-loading">Loading dashboard…</div>
  if (!dashboard) return <main className="page-content"><div className="alert-error" role="alert">{error}</div></main>
  const maxEnrollment = Math.max(1, ...dashboard.enrolment.map((grade) => grade.enrolled))

  return (
    <main className="page-content dashboard-content">
      <section className="welcome-row">
        <div><h1>Welcome back, {user?.username ?? 'Administrator'}</h1><p>Overview of current enrolment, examinations, and campus notices.</p></div>
        <div className="button-row">
          <Link className="button button-primary" to="/admin/students/new"><Icon name="person_add" />Add Student</Link>
          <Link className="button button-secondary" to="/admin/examinations"><Icon name="post_add" />Create Exam</Link>
          <Link className="button button-accent" to="/admin/notices"><Icon name="campaign" />Publish Notice</Link>
        </div>
      </section>
      <section className="stats-grid">
        <StatCard title="Total Students" value={dashboard.kpis.students.toLocaleString()} iconName="school" tone="blue" />
        <StatCard title="Total Teachers" value={String(dashboard.kpis.teachers)} iconName="person_apron" tone="indigo" />
        <StatCard title="Total Classes" value={String(dashboard.kpis.classes)} iconName="meeting_room" tone="amber" />
        <StatCard title="Total Subjects" value={String(dashboard.kpis.subjects)} iconName="menu_book" tone="green" />
      </section>
      <section className="dashboard-grid">
        <article className="panel chart-panel">
          <header className="panel-heading"><div><h2>Student Enrolment Statistics</h2>          <p>Current students by class and section</p></div><div className="chart-legend"><span><i />Enrolled</span></div></header>
          {dashboard.enrolment.length === 0 && <p className="empty-state">No enrolment records yet.</p>}
          {dashboard.enrolment.length > 0 && <div className="chart-scroll">
            <svg viewBox="0 0 680 240" role="img" aria-label="Student enrolment bar chart by class and section">
              {[0, 1, 2, 3, 4].map((tick) => {
                const y = 20 + tick * 45
                const label = Math.round(maxEnrollment * (1 - tick / 4))
                return <g key={tick}><line x1="40" y1={y} x2="660" y2={y} stroke="#E4E7EC" strokeDasharray={tick === 4 ? undefined : '4 4'} /><text x="32" y={y + 4} textAnchor="end" fill="#667085" fontSize="11">{label}</text></g>
              })}
              {dashboard.enrolment.map((grade, index) => {
                const x = 52 + index * (600 / Math.max(1, dashboard.enrolment.length))
                const barHeight = (grade.enrolled / maxEnrollment) * 175
                return <g key={grade.grade}><rect x={x} y={200 - barHeight} width="24" height={barHeight} rx="4" fill="#172554" /><text x={x + 12} y="222" textAnchor="middle" fill="#667085" fontSize="10">{grade.grade}</text></g>
              })}
            </svg>
          </div>}
        </article>
        <article className="panel examinations-panel">
          <header className="panel-heading"><h2>Upcoming Examinations</h2><Link to="/admin/examinations">View all</Link></header>
          <div className="exam-list">{dashboard.upcomingExams.length === 0 ? <p className="empty-state">No upcoming examinations.</p> : dashboard.upcomingExams.map((exam) => <Exam key={exam.name} {...exam} tone={exam.status.toLowerCase() === 'draft' ? 'blue' : 'amber'} />)}</div>
        </article>
      </section>
      <section className="dashboard-grid bottom-grid">
        <article className="panel table-panel">
          <header className="panel-heading table-panel-heading"><div><h2>Recent Student Registrations</h2><p>Latest student records</p></div><Link to="/admin/students">Manage students</Link></header>
          <div className="table-scroll"><table><thead><tr><th>Student ID</th><th>Name</th><th>Class</th><th>Enrolled Date</th><th>Status</th></tr></thead>
            <tbody>{dashboard.recentStudents.length === 0 ? <tr><td className="empty-row" colSpan={5}>No students yet.</td></tr> : dashboard.recentStudents.slice(0, 4).map((student) => <tr key={student.id}><td className="mono"><Link to={`/admin/students/${encodeURIComponent(student.id)}`}>{student.id}</Link></td><td className="medium">{student.name}</td><td>{student.className}</td><td>{student.enrolledDate}</td><td><StatusBadge status={student.status} /></td></tr>)}</tbody>
          </table></div>
        </article>
        <article className="panel notices-panel"><header className="panel-heading"><h2>Recent Notices</h2><Link to="/admin/notices">View all</Link></header>
          {dashboard.recentNotices.length === 0 ? <p className="empty-state">No notices yet.</p> : dashboard.recentNotices.map((notice) => <div className="notice-item" key={notice.title}><span className="notice-icon"><Icon name="campaign" /></span><div><strong>{notice.title}</strong><p>{notice.detail}</p></div></div>)}
        </article>
      </section>
    </main>
  )
}

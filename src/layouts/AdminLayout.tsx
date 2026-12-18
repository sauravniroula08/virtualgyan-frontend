import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth-context'

const groups = [
  { title: 'User Management', items: [{ label: 'Students', to: '/admin/students', icon: 'groups' }, { label: 'Teachers', to: '/admin/teachers', icon: 'person_apron' }] },
  { title: 'Academics', items: [{ label: 'Academic Years', to: '/admin/academic-years', icon: 'calendar_month' }, { label: 'Classes & Sections', to: '/admin/classes', icon: 'meeting_room' }, { label: 'Subjects', to: '/admin/subjects', icon: 'menu_book' }] },
]
const operations = [
  { label: 'Examinations', to: '/admin/examinations', icon: 'assignment' },
  { label: 'Notices & Events', to: '/admin/notices', icon: 'campaign' },
  { label: 'Audit Logs', to: '/admin/audit-logs', icon: 'history' },
]

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const pageName = location.pathname === '/admin' ? 'Dashboard'
    : location.pathname.includes('/students/new') ? 'Add Student'
      : location.pathname.includes('/students/') ? 'Student Details'
        : location.pathname.split('/').pop()?.replaceAll('-', ' ') ?? 'Dashboard'
  const name = user?.username || 'Administrator'
  const initials = name.split(/[ ._-]/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('') || 'AD'

  async function handleSignOut() {
    await signOut().catch(() => undefined)
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-shell">
      {mobileOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`admin-sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <NavLink to="/admin" className="brand">
          <span className="brand-icon"><span className="material-symbols-outlined">school</span></span>
          <span><strong>Virtual Gyan Nepal</strong><small>Admin Portal</small></span>
        </NavLink>
        <nav className="side-nav" aria-label="Administrator navigation">
          <NavLink to="/admin" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
            <span className="material-symbols-outlined">dashboard</span>Dashboard
          </NavLink>
          {groups.map((group) => (
            <section className="nav-group" key={group.title}>
              <button className="nav-group-toggle" aria-expanded={!collapsed[group.title]} onClick={() => setCollapsed((state) => ({ ...state, [group.title]: !state[group.title] }))}>
                {group.title}<span className="material-symbols-outlined">{collapsed[group.title] ? 'chevron_right' : 'expand_more'}</span>
              </button>
              {!collapsed[group.title] && group.items.map((item) => (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                  <span className="material-symbols-outlined">{item.icon}</span>{item.label}
                </NavLink>
              ))}
            </section>
          ))}
          <div className="nav-group">
            <span className="nav-section-label">Operations</span>
            {operations.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                <span className="material-symbols-outlined">{item.icon}</span>{item.label}
              </NavLink>
            ))}
          </div>
        </nav>
        <button className="nav-link sign-out-link" onClick={handleSignOut}><span className="material-symbols-outlined">logout</span>Sign Out</button>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="breadcrumb">
            <button className="mobile-menu-button" aria-label="Toggle navigation menu" onClick={() => setMobileOpen(!mobileOpen)}>
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="breadcrumb-muted">Administrator Portal</span><span className="material-symbols-outlined breadcrumb-chevron">chevron_right</span><strong>{pageName}</strong>
          </div>
          <div className="topbar-actions">
            <label className="global-search"><span className="material-symbols-outlined">search</span><input type="search" placeholder="Search students, teachers, exams..." /></label>
            <button className="icon-button notification-button" aria-label="Notifications"><span className="material-symbols-outlined">notifications</span></button>
            <div className="profile-wrap">
              <button className="profile-button" onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen}>
                <span className="avatar">{initials}</span><span className="profile-copy"><strong>{name}</strong><small>Administrator</small></span>
                <span className="material-symbols-outlined">expand_more</span>
              </button>
              {profileOpen && <div className="profile-menu"><button onClick={() => setProfileOpen(false)}>Account Settings</button><button className="danger-text" onClick={handleSignOut}>Sign Out</button></div>}
            </div>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}

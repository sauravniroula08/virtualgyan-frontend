export type UserRole = 'admin' | 'teacher' | 'student'

export interface AuthenticatedUser {
  id: string
  username: string
  email: string | null
  role: UserRole
}

export interface Student {
  id: string
  name: string
  email: string
  className: string
  academicYear: string
  roll: string
  guardian: string
  guardianPhone: string
  status: 'Active' | 'Inactive'
  enrolledDate: string
  dob: string
  gender: string
  address: string
  attendance: string
}

export type StudentInput = Omit<Student, 'id' | 'status' | 'enrolledDate' | 'attendance'> & {
  academicYear?: string
  registration_no?: string
  password?: string
}

export interface AdminDashboardData {
  kpis: { students: number; teachers: number; classes: number; subjects: number }
  enrolment: Array<{ grade: string; enrolled: number }>
  upcomingExams: Array<{ name: string; detail: string; status: string }>
  recentStudents: Student[]
  recentNotices: Array<{ title: string; detail: string }>
}

export type AdminResourceName =
  | 'teachers'
  | 'academic-years'
  | 'classes'
  | 'subjects'
  | 'examinations'
  | 'notices'
  | 'audit-logs'

export type AdminRecord = Record<string, string | number | boolean | null>

export interface AdminResourceField {
  name: string
  label: string
  type?: 'text' | 'email' | 'password' | 'date' | 'number' | 'textarea' | 'select'
  required?: boolean
  placeholder?: string
  options?: string[]
}

export interface AdminResourceColumn {
  name: string
  label: string
}

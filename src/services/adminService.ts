import { api } from './api'
import type { AdminDashboardData, AdminRecord, AdminResourceName, Student, StudentInput } from '../types'

export type { AdminDashboardData, Student, StudentInput } from '../types'

export const USE_MOCK = false

export async function getDashboard(): Promise<AdminDashboardData> {
  const { data } = await api.get<AdminDashboardData>('/admin/dashboard')
  return data
}

export async function getStudents(query: {
  search?: string
  class_id?: string
  status?: Student['status']
  page?: number
  limit?: number
} = {}): Promise<{ students: Student[]; total: number }> {
  const { data } = await api.get<{ students: Student[]; total: number }>('/admin/students', { params: query })
  return data
}

export async function getStudent(id: string): Promise<Student | null> {
  const { data } = await api.get<{ student: Student }>(`/admin/students/${encodeURIComponent(id)}`)
  return data.student ?? null
}

export async function createStudent(input: StudentInput): Promise<Student> {
  const { data } = await api.post<{ student: Student }>('/admin/students', input)
  return data.student
}

export async function updateStudent(id: string, input: StudentInput): Promise<Student> {
  const { data } = await api.put<{ student: Student }>(`/admin/students/${encodeURIComponent(id)}`, input)
  return data.student
}

export async function setStudentStatus(id: string, status: Student['status']): Promise<void> {
  await api.patch(`/admin/students/${encodeURIComponent(id)}/status`, { status: status.toLowerCase() })
}

export async function listAdminResource(resource: AdminResourceName): Promise<AdminRecord[]> {
  const { data } = await api.get<{ records: AdminRecord[] }>(`/admin/${resource}`)
  return data.records
}

export async function createAdminResource(resource: AdminResourceName, record: Record<string, string>): Promise<void> {
  await api.post(`/admin/${resource}`, record)
}

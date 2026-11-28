
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStudentStore = defineStore('students', () => {
  const students = ref([])

  async function request(url, options = {}) {
    const response = await fetch(url, options)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Request failed')
    }

    return data
  }

  async function fetchStudents(name = '') {
    const url = name
      ? `/api/students?name=${encodeURIComponent(name)}`
      : '/api/students'

    students.value = await request(url)
  }

  async function addStudent(student) {
    return await request('/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(student)
    })
  }

  async function deleteStudent(studentId) {
    return await request(
      `/api/students/${encodeURIComponent(studentId)}`,
      { method: 'DELETE' }
    )
  }

  return {
    students,
    fetchStudents,
    addStudent,
    deleteStudent
  }
})

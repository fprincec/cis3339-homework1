
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useEnrollmentStore = defineStore(
  'enrollments', () => {

    const enrolledStudents = ref([])

    async function request(url, options = {}) {
      const response = await fetch(url, options)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Request failed')
      }

      return data
    }

    async function enrollStudent(enrollment) {
      return await request('/api/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(enrollment)
      })
    }

    async function fetchEnrolledStudents(courseId) {
      enrolledStudents.value = await request(
        `/api/enrollments/${encodeURIComponent(courseId)}`
      )
    }

    return {
      enrolledStudents,
      enrollStudent,
      fetchEnrolledStudents
    }
  }
)

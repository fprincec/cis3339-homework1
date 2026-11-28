
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([])

  async function request(url, options = {}) {
    const response = await fetch(url, options)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Request failed')
    }

    return data
  }

  async function fetchCourses() {
    courses.value = await request('/api/courses')
  }

  async function addCourse(course) {
    return await request('/api/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(course)
    })
  }

  async function deleteCourse(courseId) {
    return await request(
      `/api/courses/${encodeURIComponent(courseId)}`,
      { method: 'DELETE' }
    )
  }

  return {
    courses,
    fetchCourses,
    addCourse,
    deleteCourse
  }
})

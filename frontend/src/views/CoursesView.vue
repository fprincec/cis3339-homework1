
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useCourseStore } from '../stores/courses'
import StatusMessage from '../components/StatusMessage.vue'

const courseStore = useCourseStore()

const successMessage = ref('')
const errorMessage = ref('')
const loading = ref(false)

const newCourse = reactive({
  courseId: '',
  courseName: ''
})

async function runAction(action) {
  loading.value = true
  successMessage.value = ''
  errorMessage.value = ''

  try {
    await action()
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    loading.value = false
  }
}

async function showAllCourses() {
  await runAction(async () => {
    await courseStore.fetchCourses()
  })
}

async function addCourse() {
  await runAction(async () => {
    const result = await courseStore.addCourse(newCourse)

    successMessage.value = result.message

    Object.assign(newCourse, {
      courseId: '',
      courseName: ''
    })

    await courseStore.fetchCourses()
  })
}

async function deleteCourse(course) {
  if (!window.confirm(`Delete ${course.courseId}?`)) {
    return
  }

  await runAction(async () => {
    const result = await courseStore.deleteCourse(
      course.courseId
    )

    successMessage.value = result.message

    await courseStore.fetchCourses()
  })
}

onMounted(showAllCourses)
</script>

<template>
  <section>
    <h1>Course Management</h1>

    <StatusMessage
  :success="successMessage"
  :error="errorMessage"
  :loading="loading"
/>

    <h2>Add a Course</h2>

    <form @submit.prevent="addCourse">
      <div>
        <label for="courseId">Course ID:</label>
        <input
          id="courseId"
          v-model.trim="newCourse.courseId"
          type="text"
          placeholder="CIS 3339"
          required
        />
      </div>

      <div>
        <label for="courseName">Course Name:</label>
        <input
          id="courseName"
          v-model.trim="newCourse.courseName"
          type="text"
          required
        />
      </div>

      <button type="submit" :disabled="loading">
        Add Course
      </button>
    </form>

    <h2>Course List</h2>

    <button
      @click="showAllCourses"
      :disabled="loading"
    >
      Show All Courses
    </button>

    <p v-if="!loading && !courseStore.courses.length">
      No courses found.
    </p>

    <div v-if="courseStore.courses.length" class="table-container">
  <table>
      <thead>
        <tr>
          <th>Course ID</th>
          <th>Course Name</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="course in courseStore.courses"
          :key="course.courseId"
        >
          <td>{{ course.courseId }}</td>
          <td>{{ course.courseName }}</td>
          <td>
            <button
              @click="deleteCourse(course)"
              :disabled="loading"
            >
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    </div>
  </section>
</template>


<script setup>
import { ref, reactive, onMounted } from 'vue'
import StatusMessage from '../components/StatusMessage.vue'
import { useStudentStore } from '../stores/students'
import { useCourseStore } from '../stores/courses'
import { useEnrollmentStore } from '../stores/enrollments'
import StudentTable from '../components/StudentTable.vue'

const studentStore = useStudentStore()
const courseStore = useCourseStore()
const enrollmentStore = useEnrollmentStore()

const successMessage = ref('')
const errorMessage = ref('')
const loading = ref(false)

const selectedCourse = ref('')
const displayedCourse = ref('')

const newEnrollment = reactive({
  studentId: '',
  courseId: ''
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

async function loadData() {
  await runAction(async () => {
    enrollmentStore.enrolledStudents = []

    await Promise.all([
      studentStore.fetchStudents(),
      courseStore.fetchCourses()
    ])
  })
}

async function enrollStudent() {
  await runAction(async () => {
    const result = await enrollmentStore.enrollStudent(
      newEnrollment
    )

    successMessage.value = result.message

    selectedCourse.value = newEnrollment.courseId

    newEnrollment.studentId = ''
    newEnrollment.courseId = ''

    displayedCourse.value = ''

    await enrollmentStore.fetchEnrolledStudents(
      selectedCourse.value
    )

    displayedCourse.value = selectedCourse.value
  })
}

async function showEnrolledStudents() {
  await runAction(async () => {
    displayedCourse.value = ''

    await enrollmentStore.fetchEnrolledStudents(
      selectedCourse.value
    )

    displayedCourse.value = selectedCourse.value
  })
}

onMounted(loadData)
</script>

<template>
  <section>
    <h1>Enrollment Management</h1>

    <StatusMessage
  :success="successMessage"
  :error="errorMessage"
  :loading="loading"
/>

    <h2>Enroll a Student</h2>

    <p v-if="!loading &&
      (!studentStore.students.length ||
       !courseStore.courses.length)">
      Add at least one student and one course before
      creating an enrollment.
    </p>

    <form @submit.prevent="enrollStudent">
      <div>
        <label for="enrollStudent">Select Student:</label>

        <select
          id="enrollStudent"
          v-model="newEnrollment.studentId"
          :disabled="loading"
          required
        >
          <option value="" disabled>
            Select a student
          </option>

          <option
            v-for="student in studentStore.students"
            :key="student.studentId"
            :value="student.studentId"
          >
            {{ student.name }} ({{ student.studentId }})
          </option>
        </select>
      </div>

      <div>
        <label for="enrollCourse">Select Course:</label>

        <select
          id="enrollCourse"
          v-model="newEnrollment.courseId"
          :disabled="loading"
          required
        >
          <option value="" disabled>
            Select a course
          </option>

          <option
            v-for="course in courseStore.courses"
            :key="course.courseId"
            :value="course.courseId"
          >
            {{ course.courseId }} - {{ course.courseName }}
          </option>
        </select>
      </div>

      <button
        type="submit"
        :disabled="loading ||
          !studentStore.students.length ||
          !courseStore.courses.length"
      >
        Enroll Student
      </button>
    </form>

    <h2>View Enrolled Students</h2>

    <form @submit.prevent="showEnrolledStudents">
      <label for="rosterCourse">Select Course:</label>

      <select
        id="rosterCourse"
        v-model="selectedCourse"
        :disabled="loading"
        required
      >
        <option value="" disabled>
          Select a course
        </option>

        <option
          v-for="course in courseStore.courses"
          :key="course.courseId"
          :value="course.courseId"
        >
          {{ course.courseId }} - {{ course.courseName }}
        </option>
      </select>

      <button type="submit" :disabled="loading">
        Show Enrolled Students
      </button>
    </form>

    <div v-if="displayedCourse">
      <h3>Course Roster: {{ displayedCourse }}</h3>

      <p>
        Total Students:
        {{ enrollmentStore.enrolledStudents.length }}
      </p>

      <p v-if="!enrollmentStore.enrolledStudents.length">
        No students enrolled in this course.
      </p>

      <StudentTable
  v-if="enrollmentStore.enrolledStudents.length"
  :students="enrollmentStore.enrolledStudents"
/>
    </div>
  </section>
</template>
